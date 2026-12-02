# Architecture rules

- Keep the tariff administration prototype under `src/admin` and at `/admin`; isolate its styles and state from the public site and mobile application.
- Tariff administration uses session-only sample state until a real authenticated service is connected; never represent its approval or partner synchronization as production operations.
- Normalize supplier costs to the sale currency before calculating margin and comparisons; keep percentage margin distinct from markup.
- Approval price warnings are advisory; validate finite positive prices at the application boundary so malformed values cannot enter the demo catalog.
- Landing supports EN/RU/HY via a header dropdown and opens in English unless the visitor chose a language before; Armenian strings live in `src/i18n/hy.ts` and fall back to English (legal pages included). Plan prices stay in EUR with an indicative AMD amount from a fixed rate constant in Hero.tsx — why: checkout is in EUR, drams are only a guide.
