# Additional Tools

The **Additional tools** submenu contains commands for SMS, data backup, and service diagnostics.

![Additional tools menu in the BeeApiary app](../../assets/en/app/additional-tools/additional-tools-menu.png){ .doc-screenshot }

| Command | Purpose |
|---|---|
| **SMS reception** | Requests Android permission to receive SMS, or reports that it is already granted. GSM scales need this permission so the app can process device messages. |
| **SMS history** | Imports SMS history from registered GSM scales and requests SMS permission if needed. This can add messages already received by the phone to the app. |
| **SMS recovery / Disable SMS recovery** | Enables or disables automatic recovery of missed measurements from SMS sent by registered GSM scales. The menu label depends on the current state. |
| **Save data (backup copy)** | Creates a backup copy of the app database. |
| **Restore data** | Restores app data from a previously created backup copy. Check that you selected the intended file first. |
| **Save log file** | Saves a service log that you can send to support for diagnostics. |

!!! warning "Keep an up-to-date backup copy"
    Before restoring, make sure you have selected the required copy of the data. Save the current backup separately if you may need to restore it later.
