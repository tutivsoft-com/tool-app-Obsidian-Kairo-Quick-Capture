# Kairo Quick Capture 3.4.89 offline checks

Tested the [public bundle](../../../main.js) and [stylesheet](../../../styles.css) in headless Chromium on Windows. A test host supplied Obsidian controls, a memory vault, settings storage, a clipboard and simulated account replies. All input, offers and identifiers are synthetic. Screens show the plugin with test host styling. The [manifest](../../../manifest.json) targets desktop Obsidian only.

## Results

| Screen | Observation |
| --- | --- |
| [Quick capture](01-capture.jpg) | Blank input was rejected. Two saves in one window left one diagnostic button. |
| [Guest queue](02-queue.jpg) | Both ideas remained available after retry. Copy returned the original text. |
| [Storage failure](03-storage.jpg) | A failed settings write left the draft editable. Save and close succeeded after storage recovered. |
| [Help](04-help.jpg) | Expanded the help topics and opened settings and capture from Help. |
| [Account](05-account.jpg) | Tried Connect, recovery, resend and balance refresh with simulated failures. Failed sign-in left the account disconnected and the password out of saved settings. |
| [Simple settings](06-simple.jpg) | Changed automatic delivery, automatic windows, debug logging and save behavior. With Enter saves off, Ctrl+Enter saved the draft. |
| [Inbox](07-inbox.jpg) | Checked missing destinations with creation disabled, a file in the parent path and a folder at the target. |
| [Daily notes](08-daily.jpg) | Selected each date and time format, changed the template and validated a nested destination. |
| [Payment check](09-status.jpg) | A failed status lookup produced misleading feedback. The pending purchase remained available. |
| [Retry after reconnecting](10-offline.jpg) | Simulated reconnect and manual retry left the text queued with a diagnostic after account confirmation failed. |

Also exercised the ribbon, status control, command callbacks, editor selection, single note, overlapping multiple selections and folder links. Direct vault tests created inbox and daily files and appended the same marker concurrently without duplicating the entry.

## Open regression cases

1. Give a connected fixture account an existing pending checkout. Select **Check payment** with a simulated HTTP 503, then repeat with HTTP 200 and an empty object. Both showed "Purchase status checked". A rejected request correctly showed "Could not check payment yet". All three retained the original checkout ID. Each unsuccessful lookup should show the retry message and retain the pending purchase. The [checkout handler](../../../src/billing-checkout.ts) returns early for an invalid reply without distinguishing that result from a successful pending check.
2. Open plugin settings and count version labels at the bottom. The fixture showed two copies of Version 3.4.89. Expect one. Both [settings layout](../../../src/settings-layout.ts) and [plugin support](../../../src/plugin-support.ts) add a footer.

## Scope

Run `node --test tests/core.test.mjs` from the repository root with Node 26 for the [core checks](../../../tests/core.test.mjs). These cover formatting, template fallback, paths, append behavior and diagnostics. The UI observations above came from a separate local fixture.

The Git blobs for all three install files matched the GitHub release digests. No native Obsidian installation, operating system shortcut registration, login startup, real clipboard, live authentication, email, analytics, payment, automatic polling through expiry or service-authorized note delivery was tested.
