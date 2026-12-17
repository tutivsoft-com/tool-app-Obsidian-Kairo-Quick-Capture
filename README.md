# Kairo Quick Capture

Capture text locally and deliver it to the configured inbox or daily note.

## Release 3.4.89

Improves capture recovery during account-service outages and avoids repeated error reports. Local build and tests passed. [Published on GitHub](https://github.com/tutivsoft-com/tool-app-Obsidian-Kairo-Quick-Capture/releases/tag/3.4.89) and confirmed in Obsidian Community on 4 December 2026.

## Use

Install or update the plugin through Obsidian Community plugins, enable it, and open its settings. Choose **Open quick capture** or press Ctrl+Shift+K (Cmd+Shift+K on macOS) inside Obsidian. Enter saves by default. Shift+Enter adds a line. You can also capture selected text from the editor menu or links from the file menu.

Kairo saves captures in this vault's plugin data before delivery. Connect your account to deliver to `Inbox.md` or choose a daily note in settings. Use **Show queued captures** to read or copy waiting text. Use **Deliver queued captures** to retry. Copy or deliver waiting captures before removing the plugin.

## Account and billing

Connect your Constance account in plugin settings. If you create an account, confirm the email link and then connect again. Authentication, current offers, free allowance, purchased balance and payment confirmation use the Constance v2 service at https://app.tutivsoft.com.

Current paid names, descriptions, prices, currencies and included units come from the payment provider through Constance. Refresh the displayed offers before buying. If current pricing cannot be verified, buying is unavailable. Only canonical payment fulfillment grants credits. A completed purchase stays saved until the refreshed balance is saved and acknowledged. Pending requests retain their original identity after a retry or restart. Account and Buy credits use separate theme-aware sections with standard Obsidian controls. Balance summaries stay with Account. Purchase progress and elapsed time appear directly below the offers. Automatic checks begin after three seconds, then every five seconds for up to five minutes. Check payment and Cancel current purchase are the only purchase-status actions. Completion requires canonical fulfillment, a saved refreshed balance and acknowledgement of the original purchase. A browser return or timer does not grant credits.

New purchases use Paddle and USD. Existing historical purchases retain their original provider. No payment credentials are bundled in the plugin.

In 3.4.89, **Check payment** can say "Purchase status checked" even when the service returns an error or an incomplete reply. This message does not confirm payment. Keep the original purchase and refresh your balance before trying to buy again. See the [offline checks](docs/acceptance/2026-12-17/README.md).

## Privacy and recovery

Account requests send authentication and billing information to Constance. Passwords are not saved. Session credentials and recovery state are kept in local plugin settings. Billing requests do not contain note or image contents. The main processing workflow stays local. Basic app usage events use the existing analytics service without note contents. The local diagnostic buffer is separate from automatic startup and plugin error reports sent to Datadog. Reports include the plugin version, platform, error details and recent action names. Credentials are redacted; details from a failed operation can include file paths or content.

Uncertain older billing records are retained and are never replayed as new v2 charges. Connect the original account and contact support if an earlier operation needs recovery.

## Earlier release 3.4.86

Improves duplicate-capture diagnostics and saves captures before starting delivery. [Release on GitHub](https://github.com/tutivsoft-com/tool-app-Obsidian-Kairo-Quick-Capture/releases/tag/3.4.86).

## Version 3.4.84

Fix capture saves, manual delivery, templates, and destination checks.

Requires Obsidian 1.5.0 or later. [GitHub releases](https://github.com/tutivsoft-com/tool-app-Obsidian-Kairo-Quick-Capture/releases).

## Support

Choose **Open documentation** or **Open Help** in plugin settings. Use **Copy diagnostic log** if needed and review it for private details before sharing. For a billing problem, retain the original purchase or operation identity and use the account portal. Do not share passwords or session tokens.
