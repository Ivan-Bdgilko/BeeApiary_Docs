"""Verify the price updater without network access."""

from contextlib import redirect_stdout
from datetime import date
from io import StringIO
import json
import unittest

from scripts.update_kit_prices import LISTING_SKUS, SEED, parse_listing_price, refresh


def listing(sku, price, currency="UAH", availability="InStock"):
    product = {
        "@type": "Product",
        "sku": sku,
        "offers": {
            "price": price,
            "priceCurrency": currency,
            "availability": f"https://schema.org/{availability}",
        },
    }
    return f'<script type="application/ld+json">{json.dumps(product)}</script>'


class KitPriceUpdaterTests(unittest.TestCase):
    def setUp(self):
        self.seed = json.loads(SEED.read_text(encoding="utf-8"))
        self.today = date(2027, 1, 2)

    def test_ignores_other_products_and_requires_valid_ua_currency(self):
        ad = listing("other", 200) + listing("expected", 5800)
        self.assertEqual(parse_listing_price(ad, "expected"), 5800)
        for invalid in (
            listing("other", 5800),
            listing("expected", 5800, currency="USD"),
            listing("expected", 0),
            listing("expected", 5800, availability="OutOfStock"),
            "<p>5 800 грн</p>",
        ):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                parse_listing_price(invalid, "expected")

    def test_updates_each_model_and_uses_the_rate_for_the_requested_day(self):
        updates = {
            self.seed["models"]["basic"]["url"]: listing(LISTING_SKUS["basic"], 5900),
            self.seed["models"]["improved"]["url"]: listing(LISTING_SKUS["improved"], 8900),
        }

        def download(url):
            if url in updates:
                return updates[url]
            self.assertTrue(url.endswith("&date=20270102"))
            currency = "EUR" if "valcode=EUR" in url else "USD"
            return json.dumps([{"rate": 49.5 if currency == "EUR" else 45.5,
                                "cc": currency, "exchangedate": "02.01.2027"}])

        with redirect_stdout(StringIO()):
            prices = refresh(self.seed, {}, self.today, download)
        self.assertEqual(prices["models"]["basic"]["uah"], 5900)
        self.assertEqual(prices["models"]["improved"]["uah"], 8900)
        self.assertEqual(prices["models"]["improved"]["checkedOn"], "2027-01-02")
        self.assertEqual(prices["usdRate"], {"uahPerUsd": 45.5, "date": "2027-01-02"})
        self.assertEqual(prices["eurRate"], {"uahPerEur": 49.5, "date": "2027-01-02"})

    def test_keeps_last_successful_values_independently(self):
        basic = self.seed["models"]["basic"]
        cached = {
            "models": {"basic": {**basic, "uah": 5900, "checkedOn": "2027-01-01"}},
            "usdRate": {"uahPerUsd": 45.5, "date": "2027-01-01"},
        }

        def download(url):
            if url == basic["url"]:
                raise OSError("temporary failure")
            if "olx.ua" in url:
                return listing(LISTING_SKUS["improved"], 8900)
            return '[{"rate": 99, "cc": "USD", "exchangedate": "03.01.2027"}]'

        log = StringIO()
        with redirect_stdout(log):
            prices = refresh(self.seed, cached, self.today, download)
        self.assertEqual(prices["models"]["basic"], cached["models"]["basic"])
        self.assertEqual(prices["models"]["improved"]["uah"], 8900)
        self.assertEqual(prices["usdRate"], cached["usdRate"])
        self.assertEqual(log.getvalue().count("WARNING:"), 3)

    def test_falls_back_to_seed_for_a_missing_or_different_listing(self):
        cached = {
            "models": {
                "improved": {"uah": 99, "checkedOn": "2027-01-01", "url": "https://example.com"}
            }
        }

        def download(_url):
            raise OSError("offline")

        with redirect_stdout(StringIO()):
            prices = refresh(self.seed, cached, self.today, download)
        self.assertEqual(prices, self.seed)

    def test_old_cache_and_eur_failure_preserve_other_rates(self):
        cached = {
            "models": {},
            "usdRate": {"uahPerUsd": 46.0, "date": "2027-01-01"},
        }

        def download(url):
            if "valcode=EUR" in url:
                raise OSError("EUR unavailable")
            if "valcode=USD" in url:
                return '[{"rate": 46.5, "cc": "USD", "exchangedate": "02.01.2027"}]'
            raise OSError("listing unavailable")

        with redirect_stdout(StringIO()):
            prices = refresh(self.seed, cached, self.today, download)
        self.assertEqual(prices["usdRate"], {"uahPerUsd": 46.5, "date": "2027-01-02"})
        self.assertEqual(prices["eurRate"], self.seed["eurRate"])


if __name__ == "__main__":
    unittest.main()
