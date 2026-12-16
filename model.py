"""Unit economics and 24-month cash model. Change the inputs, run: python3 model.py
Every input below is a planning assumption, not a measured result."""

FX = 90                      # rupees per US dollar
CASES = {                    # hospital bill (USD), commission, variable cost per patient (Rs)
    "Weak":   (4500, 0.10, 40000),
    "Base":   (6000, 0.15, 30000),
    "Strong": (7500, 0.20, 22000),
}
FIXED_FULL_TIME = {"Founder pay": 100000, "Coordinator": 40000,
                   "Marketing and travel": 35000, "Legal, accounts, tools": 15000}
FIXED_PART_TIME = 30000      # per month while the founder is still employed
SETUP = 75000                # one-off: registration, legal review, website
SPEND_FROM = 7               # month 1 = Jan 2027; no spending before Jul 2027
PAY_LAG = 2                  # months from treatment to commission received
MARKET = 3000                # Mauritian patients to India per year (rough)
# patients treated per month, base case, Jan 2027 to Jun 2029
PATIENTS = [0,0,0, 0,0,0, 0,0,1, 1,1,2,      # 2027
            2,2,3, 3,3,3, 4,4,4, 4,5,5,      # 2028
            6,6,6, 7,7,8]                    # Jan-Jun 2029
FULL_TIME_FROM = 22          # Oct 2028, after three months of 4+ patients


def unit(case):
    bill, rate, var = CASES[case]
    gross = bill * FX * rate
    return gross, gross - var


def cash(case="Base", patients=PATIENTS, full_time_from=FULL_TIME_FROM):
    bill, rate, var = CASES[case]
    bal, low, low_month, rows = 0, 0, 0, []
    for m in range(1, len(patients) + 1):
        income = patients[m - 1 - PAY_LAG] * bill * FX * rate if m > PAY_LAG else 0
        cost = patients[m - 1] * var
        if full_time_from and m >= full_time_from:
            cost += sum(FIXED_FULL_TIME.values())
        elif m >= SPEND_FROM:
            cost += FIXED_PART_TIME + (SETUP if m == SPEND_FROM else 0)
        bal += income - cost
        rows.append((m, patients[m - 1], income, cost, bal))
        if bal < low:
            low, low_month = bal, m
    return rows, low, low_month


if __name__ == "__main__":
    fixed = sum(FIXED_FULL_TIME.values())
    print(f"Full-time fixed cost per month: Rs {fixed:,.0f}")
    for c in CASES:
        g, n = unit(c)
        be = fixed / n
        print(f"{c:7} gross Rs {g:,.0f} | contribution Rs {n:,.0f} | break-even {be:,.1f}/month, "
              f"{be*12:,.0f}/year = {be*12/MARKET:.1%} of market")
    g, n = unit("Base")
    for share in (0.02, 0.05, 0.10):
        print(f"share {share:.0%}: {MARKET*share:.0f} patients, gross Rs {MARKET*share*g/1e7:.2f} cr/yr")
    print(f"Patients needed for Rs 10 cr gross: {1e8/g:,.0f} = {1e8/g/MARKET:.0%} of market")
    print("\nBreak-even patients per month (variable cost Rs 30,000)")
    for bill in (4500, 6000, 7500):
        out = []
        for rate in (0.10, 0.15, 0.20):
            n = bill * FX * rate - 30000
            out.append(f"{fixed/n:.1f}" if n > 0 else "never")
        print(f"  bill ${bill}: 10/15/20% -> {out}")
    for c in CASES:
        rows, low, lm = cash(c)
        print(f"\n{c}: lowest cash Rs {low:,.0f} (month {lm}); balance Dec 2027 Rs {rows[11][4]:,.0f}; Dec 2028 Rs {rows[23][4]:,.0f}; Jun 2029 Rs {rows[29][4]:,.0f}")
    half = [p / 2 for p in PATIENTS]
    rows, low, lm = cash("Base", half, full_time_from=None)  # full-time trigger never met
    print(f"\nHalf pace, founder stays employed: lowest cash Rs {low:,.0f} (month {lm}); "
          f"Jun 2029 Rs {rows[-1][4]:,.0f}; patients {sum(half):.0f}")
    raise_ask = (fixed * 18 + 1200000) * 1.2
    print(f"\nSuggested raise: Rs {raise_ask:,.0f}")
    print("Patients 2027:", sum(PATIENTS[:12]), "| 2028:", sum(PATIENTS[12:24]), "| Jan-Jun 2029:", sum(PATIENTS[24:]))
