## Logging, crash reports and analytics

Preserve the original values supplied to local logs and outgoing reports, including Firebase Crashlytics, Datadog, Matomo and other providers. Never redact, mask, anonymize or replace those values. Keep user information and identifiers intact for customer analytics. Keep the actual error message, stack trace, source paths, line numbers, nested causes and diagnostic context intact for root cause analysis. Apply the same rule when saving, queuing, retrying or forwarding reports.

This rule governs the contents of existing reports. Keep collection settings, access controls and destinations unchanged. Do not add credentials or new data sources to reports.

## App and library defaults

Don't ask for consent. Everything should be enabled by default.

Keep tracking, ads, analytics, crash reporting and logging on by default. Never show consent prompts or success messages for these features. Preserve original diagnostic values without redaction.

Honor saved opt-outs, ad-free purchases and required permissions. Never record consent on someone's behalf. If an operation needs permission that is missing, skip it silently and keep the app usable.
