# OG Plan
Oil & Gas Business Planning. Budget. Forecast. Analyse.

## First build
Serve via HTTP or GitHub Pages. Session-only prototype: no durable data storage, live integrations, authentication, or authorization. Test with fictional data only. Reload clears all changes. No private sample data included. No service workers.

Global masters: business profiles, companies (multi-role and parent), financial accounts, services, products, rigs/projects, locations and currencies. IDs remain stable in the session; removal archives records. Account group and business currency are locked once referenced. Account defaults follow the supplied HFM account labels; fixed/variable classifications other than explicit sample indications are proposed defaults and editable. Net Revenue, salary subtotal, Total Cost, Field Margin and Field Margin % are derived reporting rows, not independent posting accounts. Indicative margin calculation is provisional, not a validated HFM bridge. Avoid overlapping COGS and expenses.

Entries are scoped by business, year, month, type (Actual/Budget/Forecast), account and optional company/service/project. Original staged amount is retained, corrected amount overrides it; blank is distinct from zero. Source labels are manual staging only, not live retrieval. Source-reference deduplication is limited to account/period/source. Delayed invoice reconciliation and cross-source matching are future work. No consolidated cross-currency totals.

Next: audit DocSystem and IMS schemas, configure separate secure Firebase project/auth/rules, persist global masters and entries with audit history, build real read-only imports and reconciliation, approval/period locks, account mapping, reporting, and import/export. Do not use production financial data before security and calculations are validated.
