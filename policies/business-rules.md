# Business Rules & Logic Policy

> **Purpose**: Defines pricing tiers, promotional logic, network rules, and all transactional business logic.
> **Apply with BOB**: Paste this file + say _"Apply these business rules to the app"_

---

## Product Catalogue

### Data Bundle Tiers

| Tier | Size | Price | Validity | Network |
|------|------|-------|----------|---------|
| Starter | 100 MB | R 5.00 | 1 day | All |
| Daily | 500 MB | R 15.00 | 1 day | All |
| Weekly Lite | 1 GB | R 29.00 | 7 days | All |
| Weekly Plus | 3 GB | R 49.00 | 7 days | All |
| Monthly Lite | 5 GB | R 79.00 | 30 days | All |
| Monthly Standard | 10 GB | R 129.00 | 30 days | All |
| Monthly Plus | 20 GB | R 199.00 | 30 days | All |
| Monthly Max | 50 GB | R 399.00 | 30 days | MTN, Vodacom only |
| Unlimited Night | Unlimited | R 49.00 | 30 days | Midnight–5am only |
| 5G Turbo | 30 GB | R 349.00 | 30 days | 5G areas only |

### Airtime Denominations

| Amount | Bonus | Networks |
|--------|-------|----------|
| R 5.00 | None | All |
| R 10.00 | None | All |
| R 29.00 | + R 5 bonus | All |
| R 49.00 | + R 10 bonus | All |
| R 99.00 | + R 20 bonus | All |
| R 149.00 | + R 35 bonus | All |

---

## Promotional Rules

### Active Promotions
> These can be toggled on/off by BOB policy changes

```
PROMO_001: "Double Data Weekends"
  - Trigger: Purchases made Saturday or Sunday
  - Benefit: 2x data on Weekly Plus and above
  - Badge: "2x DATA" in warning (amber) colour
  - Max redemptions: 1 per user per weekend

PROMO_002: "First Purchase Bonus"
  - Trigger: User's first ever purchase
  - Benefit: Free 100MB added to any bundle
  - Badge: "NEW USER BONUS"
  - Auto-applied at checkout, no code needed

PROMO_003: "Loyalty Reward"
  - Trigger: 5th purchase in a calendar month
  - Benefit: 10% discount on next purchase
  - Badge: "LOYALTY DEAL"
  - Must be used within 7 days
```

> **BOB Prompt Example**: _"Activate PROMO_001 and show the Double Data banner on all weekly bundles"_

---

## Pricing Logic

### VAT Rules
- All displayed prices are **VAT-inclusive** (15% VAT)
- VAT breakdown available on receipt/confirmation screen only
- Formula: `VAT Amount = Price × (15/115)`

### Currency
- All prices in **South African Rand (ZAR)**
- Always display `R` prefix, never `ZAR` in UI
- No decimal display for round amounts: `R 50` not `R 50.00`
- Always show cents for non-round: `R 49.99`

---

## Purchase Flow Rules

### Payment Methods (in order of display)
1. Airtime (deduct from balance) — show only if balance sufficient
2. Card (Visa / Mastercard)
3. Instant EFT (Ozow)
4. SnapScan / Zapper
5. Capitec Pay

### Purchase Validation
- Minimum purchase: `R 5.00`
- Maximum single transaction: `R 999.00`
- Daily limit: `R 2,000.00`
- If user has insufficient airtime → grey out "Pay with Airtime", show tooltip

### Confirmation Flow
1. Summary screen (bundle details + price)
2. Payment method selection
3. Confirm button (biometric / PIN if enabled)
4. Processing animation (max 8 seconds)
5. Success screen with confetti
6. Send SMS confirmation to registered number

### Failure Handling
| Code | Reason | User Message | Action |
|------|--------|--------------|--------|
| E001 | Insufficient funds | "Not enough balance" | Redirect to top-up |
| E002 | Network timeout | "Connection issue" | Auto-retry once |
| E003 | Bundle unavailable | "Bundle sold out" | Show alternatives |
| E004 | Fraud flag | "Verification needed" | Route to support |

---

## Network Rules

### Supported Networks
- **MTN** — Full catalogue
- **Vodacom** — Full catalogue
- **Cell C** — Tiers Starter to Monthly Plus only
- **Telkom** — Data bundles only, no airtime
- **Rain** — 5G bundles only

### SIM Detection
- Auto-detect network on app open using MSISDN lookup
- If detection fails → show network selector dropdown
- Remember last selected network in localStorage

### Roaming Policy
- Bundles marked `[SA Only]` — disable if user is roaming
- Show roaming warning banner if roaming detected
- Redirect to international bundle section

---

## Expiry & Rollover Rules

| Bundle Type | Expiry Behaviour | Rollover? |
|-------------|-----------------|-----------|
| Daily bundles | Expire midnight same day | No |
| Weekly bundles | Expire at purchase time + 7 days | No |
| Monthly bundles | Expire at purchase time + 30 days | Yes — 10% rolls over |
| Airtime | Never expires | N/A |
| Night data | Expires end of month | No |

> **BOB Prompt Example**: _"Update the Monthly Plus bundle to allow 100% rollover and show a 'Full Rollover' badge"_

---

## Notifications & Alerts

| Trigger | Message | Channel |
|---------|---------|---------|
| 20% data remaining | "Running low — top up now" | Push + in-app |
| Bundle expired | "Your bundle has expired" | Push + SMS |
| Purchase success | "R X bundle activated" | SMS |
| Promo available | "Weekend double data is live!" | Push only |
| Balance below R10 | "Low airtime balance" | In-app banner |
