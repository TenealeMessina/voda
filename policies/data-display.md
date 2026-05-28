# Data Display & Privacy Policy

> **Purpose**: Governs how mobile data bundles, airtime, and usage information are displayed, and ensures POPIA compliance.
> **Apply with BOB**: Paste this file + say _"Apply these data display and privacy policies"_

---

## Bundle Display Rules

### Data Bundles — Required Fields
Every bundle card **must** display:

| Field | Format | Example |
|-------|--------|---------|
| Bundle Size | GB with 1 decimal if < 10GB | `1.5 GB`, `20 GB` |
| Price | Rands with cents | `R 49.00` |
| Validity | Days, plain English | `30 days` |
| Network | Badge top-right of card | `MTN`, `Vodacom`, `Cell C` |
| Speed | If applicable | `4G LTE`, `5G` |

### Data Bundles — Optional Fields
Display only if available from the data source:

- **Rollover**: Show green badge `Rolls over` if true
- **Night data**: Show moon icon 🌙 + `Night only` label
- **Throttle speed**: Show after data cap e.g. `1 Mbps after limit`
- **Sharing**: Show share icon if bundle supports family sharing

---

## Airtime Display Rules

| Field | Format |
|-------|--------|
| Airtime Amount | `R [amount]` — always show rand symbol |
| Bonus Airtime | Show separately with `+ R[x] bonus` in accent colour |
| Validity | Show expiry in days, or `Never expires` |
| Network Lock | Show if SIM-locked to specific network |

---

## Price Display Policy

- **Always** show VAT-inclusive pricing
- **Always** show `Incl. VAT` label below price in small text (11px)
- **Never** show pricing without currency symbol
- **Promotional prices**: Show original price with strikethrough, then sale price in accent colour
- **Price change**: If price changes during session, animate the number change

> **BOB Prompt Example**: _"Add a 'Best Value' badge to the R149 bundle and show the original price as R199"_

---

## Usage & Balance Display

### Current Balance Widget (Home Screen)
```
Layout: Circular progress ring
- Outer ring: Data remaining (% of bundle)
- Inner ring: Airtime balance
- Centre: Primary balance in large DM Mono font
- Below ring: Expiry countdown "Expires in X days"
```

### Usage Breakdown
- Show bar charts for: Calls, SMS, Data (split by app if available)
- Refresh interval: Every 60 seconds
- Last updated timestamp: Always visible, format `Updated 2 min ago`

---

## Privacy & POPIA Compliance

> South Africa's Protection of Personal Information Act (POPIA) applies to all user data handling.

### Required Disclosures
1. **On first launch**: Display POPIA consent modal — user must actively accept
2. **On account creation**: Link to full Privacy Policy
3. **On purchase confirmation**: Show data retention notice

### Data We Collect (must be disclosed in-app)
| Data Type | Purpose | Retention |
|-----------|---------|-----------|
| Phone number | Account identity | Duration of account |
| Purchase history | Transaction records | 5 years (POPIA requirement) |
| Usage data | Service delivery | 90 days |
| Device info | Fraud prevention | 30 days |

### User Rights (show in Settings > Privacy)
- ✅ Right to access their data
- ✅ Right to correct inaccurate data
- ✅ Right to delete account
- ✅ Right to opt out of marketing

### Marketing Communications
- **Default**: Opted OUT of marketing on registration
- **Opt-in**: Explicit checkbox, not pre-ticked
- **Unsubscribe**: One-tap from any notification

---

## Error & Empty States

| State | Message |
|-------|---------|
| No bundles available | "No bundles available for your network right now. Try again later." |
| Purchase failed | "Payment unsuccessful. Please check your details and try again." |
| No data coverage | "This bundle isn't available in your area." |
| Session expired | "Your session has ended for your security. Please log in again." |

> **BOB Prompt Example**: _"Show a POPIA consent banner on the home screen"_
