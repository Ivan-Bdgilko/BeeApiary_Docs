"""Refresh the price snapshot used by the static kit calculator."""

import argparse
from datetime import date, datetime
from html.parser import HTMLParser
import json
import math
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.request import urlopen
from zoneinfo import ZoneInfo


ROOT = Path(__file__).resolve().parents[1]
SEED = ROOT / "docs/data/kit-prices.json"
CACHE = ROOT / ".cache/kit-prices/snapshot.json"
LISTING_SKUS = {"basic": "840775159", "improved": "903102633"}
NBU_URL = "https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json"


class ListingData(HTMLParser):
    def __init__(self):
        super().__init__()
        self.chunks = None
        self.products = []

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("type") == "application/ld+json":
            self.chunks = []

    def handle_data(self, data):
        if self.chunks is not None:
            self.chunks.append(data)

    def handle_endtag(self, tag):
        if tag != "script" or self.chunks is None:
            return
        raw = "".join(self.chunks)
        self.chunks = None
        try:
            payload = json.loads(raw)
        except ValueError:
            return
        if isinstance(payload, dict) and payload.get("@type") == "Product":
            self.products.append(payload)


def positive_number(value):
    return type(value) in (int, float) and math.isfinite(value) and value > 0


def parse_listing_price(html, sku):
    parser = ListingData()
    parser.feed(html)
    products = [item for item in parser.products if str(item.get("sku")) == sku]
    if len(products) != 1 or not isinstance(products[0].get("offers"), dict):
        raise ValueError(f"expected one OLX product with offers for SKU {sku}")
    offer = products[0]["offers"]
    if offer.get("availability") not in (None, "https://schema.org/InStock"):
        raise ValueError(f"OLX listing {sku} is unavailable")
    if offer.get("priceCurrency") != "UAH" or not positive_number(offer.get("price")):
        raise ValueError(f"OLX listing {sku} has no valid price in UAH")
    return offer["price"]


def read_text(url):
    with urlopen(url, timeout=12) as response:
        return response.read().decode("utf-8")


def read_nbu_rate(today, download, currency="USD"):
    data = json.loads(download(f"{NBU_URL}&valcode={currency}&date={today:%Y%m%d}"))
    if not isinstance(data, list) or len(data) != 1 or not isinstance(data[0], dict):
        raise ValueError("expected one NBU exchange rate")
    row = data[0]
    if (
        row.get("cc") != currency
        or row.get("exchangedate") != today.strftime("%d.%m.%Y")
        or not positive_number(row.get("rate"))
    ):
        raise ValueError(f"NBU has no valid {currency} rate for {today}")
    return {f"uahPer{currency.title()}": row["rate"], "date": today.isoformat()}


def latest_valid(seed, cached, *, amount_key, date_key):
    """Use cached data only if it matches the source and is at least as recent."""
    if isinstance(cached, dict) and positive_number(cached.get(amount_key)):
        try:
            cached_date = date.fromisoformat(cached.get(date_key, ""))
        except (ValueError, TypeError):
            return seed
        if cached.get("url") == seed.get("url") and cached_date >= date.fromisoformat(seed[date_key]):
            return cached
    return seed


def refresh(seed, cached, today, download=read_text):
    models = {}
    for model, sku in LISTING_SKUS.items():
        fallback = latest_valid(
            seed["models"][model], cached.get("models", {}).get(model),
            amount_key="uah", date_key="checkedOn",
        )
        models[model] = fallback
        try:
            price = parse_listing_price(download(fallback["url"]), sku)
            models[model] = {**fallback, "uah": price, "checkedOn": today.isoformat()}
            print(f"OLX {model}: {price} UAH")
        except (OSError, ValueError) as error:
            print(f"WARNING: OLX {model}: {error}; using price from {fallback['checkedOn']}")

    rates = {}
    for currency in ("USD", "EUR"):
        key = currency.lower() + "Rate"
        amount = "uahPer" + currency.title()
        rate = latest_valid(seed[key], cached.get(key), amount_key=amount, date_key="date")
        try:
            rate = read_nbu_rate(today, download, currency)
            print(f"NBU: {rate[amount]} UAH/{currency} ({rate['date']})")
        except (OSError, ValueError) as error:
            print(f"WARNING: NBU {currency}: {error}; using rate from {rate['date']}")
        rates[key] = rate
    return {"models": models, **rates}


def write_snapshot(path, snapshot):
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(
        dir=path.parent, mode="w", encoding="utf-8", delete=False,
    ) as output:
        temporary = Path(output.name)
        json.dump(snapshot, output, ensure_ascii=False, indent=2)
        output.write("\n")
    try:
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-file", type=Path, default=CACHE)
    args = parser.parse_args()
    seed = json.loads(SEED.read_text(encoding="utf-8"))
    try:
        cached = json.loads(args.cache_file.read_text(encoding="utf-8"))
        if not isinstance(cached, dict) or not isinstance(cached.get("models"), dict):
            raise ValueError("invalid snapshot")
    except FileNotFoundError:
        cached = {}
    except (OSError, ValueError) as error:
        print(f"WARNING: {error}; using the repository snapshot as fallback")
        cached = {}
    today = datetime.now(ZoneInfo("Europe/Kyiv")).date()
    write_snapshot(args.cache_file, refresh(seed, cached, today))


if __name__ == "__main__":
    main()
