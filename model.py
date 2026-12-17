"""36-month cash model, Jan 2027 to Dec 2029. Change the inputs, run: python3 model.py
Every input is a planning assumption, not a measured result."""
FX = 90
CASES = {  # bill USD, commission, direct cost per patient Rs, monthly patients
 "Weak":   (4500,.10,40000,[0]*10+[1,1] + [1]*6+[2]*6 + [2]*6+[3]*6),
 "Base":   (6000,.15,30000,[0]*8+[1,1,1,2] + [2,2,3,3,3,3,4,4,4,4,5,5] + [6,6,6,7,7,8,8,8,9,9,10,10]),
 "Strong": (7500,.20,22000,[0]*6+[1,1,2,2,2,3] + [3,4,4,5,5,6,6,7,7,8,9,10] + [10,11,12,12,13,14,15,16,17,18,19,20]),
}
def run(name):
    bill,rate,direct,p = CASES[name]; gross=bill*FX*rate
    bal=low=0; ft=None; be=None; years=[[0,0,0] for _ in range(3)]
    for i in range(36):
        if ft is None and i>=3 and all(x>=4 for x in p[i-3:i]): ft=i
        income = p[i-2]*gross if i>=2 else 0
        cost = p[i]*direct
        if ft is not None:
            extra = max(0,(p[i]-1)//8)          # one more coordinator per 8 patients a month
            cost += 190000 + 40000*extra
        elif i>=6: cost += 30000 + (75000 if i==6 else 0)
        net=income-cost; bal+=net; low=min(low,bal)
        if ft is not None and be is None and net>=0: be=i
        y=years[i//12]; y[0]+=p[i]; y[1]+=p[i]*gross; y[2]+=cost
    return gross,direct,years,ft,be,low,bal
M="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
lab=lambda i: "never" if i is None else f"{M[i%12]} {2027+i//12}"
for n in CASES:
    g,d,y,ft,be,low,bal=run(n)
    print(f"{n}: gross/patient {g:,.0f} contribution {g-d:,.0f}; full-time {lab(ft)}; first non-negative full-time month {lab(be)}; lowest cash {low:,.0f}; end-2029 cash {bal:,.0f}")
    for k,(pt,rev,cost) in enumerate(y): print(f"   {2027+k}: {pt} patients, booked revenue Rs {rev/1e5:,.1f} lakh, costs Rs {cost/1e5:,.1f} lakh")
g=81000
print("\nPricing test per 100 serious enquiries, 5% travel:", 5*g)
for tier,usd,attach in (("Assured",149,.4),("Recovery",349,.3)):
    add=5*attach*usd*FX
    print(f"  {tier} ${usd} at {attach:.0%}: +Rs {add:,.0f} ({add/(5*g):.1%}); wiped out if travel rate falls 5% -> {5-add/g:.2f}%")
