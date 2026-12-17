# Medical travel to India: strategy and pitch deck

**Draft 0.2 · December 2026 · Idea stage: no patients, no hospital contracts, no revenue.**

![Landing page of the pitch deck](docs/preview.jpg)

| | |
|---|---|
| **Pitch deck** | [`index.html`](index.html), interactive. Download it and open it in a browser |
| **One family, start to finish** | [Interactive example](https://mayank1013.github.io/medtour/#story): an invented family, from first message to home again |
| **Cash model** | [`model.py`](model.py). Run `python3 model.py` |
| **Deck source** | [`deck/`](deck). Run `npm install && npm run build` |

Every price, rate and patient number below that has no source link is an assumption to be tested. This draft replaces 0.1, which started from Mauritius alone and remains in the commit history.

---

## The short answer

Do not build "a medical tourism company". Build the thing a family cannot buy today: a clear answer to **where to go, what it will really cost, and who answers for it afterwards**. Start with one kind of patient, test two networks side by side, and let the results choose the country.

---

## 1. Foundation

**What it is at its core.** A decision and accountability service for people getting planned treatment in another country. Flights, pickups and visa letters are table stakes, and many hospitals already provide them.

**What it does.**
1. Takes a patient's reports to two or three hospitals.
2. Returns one comparison: surgeon, plan, itemised price, what is excluded, how long to stay.
3. Puts one named person next to the family from arrival to the flight home.
   Their stay, food, local travel and language are fitted to them before they fly.
4. Hands the patient over to a doctor at home with records and a follow-up plan.

**Why it matters.** The family is making a large, frightening, one-time purchase in a country they may never have visited. They cannot check the price, the surgeon or the promise. Agents can profit from that gap. We profit only if we close it and say openly how we are paid.

**What it is trying to become.** The most honest record of treatment abroad: what was quoted, what was billed, what happened after, hospital by hospital and procedure by procedure. A new competitor cannot copy that record quickly, and insurers, employers and government referral schemes could one day pay to use it. It means nothing until a few hundred patients are in it.

**What it is not.** Not a clinic, not a source of medical advice, not a listing site, and not a travel agency: we arrange the stay and food, but sell no packages and add no markup.

---

## 2. Market

### Start from the people, not the headline market size

| Step | Patients a year |
|---|---|
| Foreigners who came to India for treatment, 2025 ([government data](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257447&reg=3&lang=1)) | 507,244 |
| Less Bangladesh (64%), a market with its own agents and visa trouble | −325,127 |
| Everyone else | **182,117** |

The next largest sources are Iraq (30,989), Uzbekistan (13,699), Somalia (11,506), Turkmenistan (10,231), Oman (9,738) and Kenya (9,357). Arrivals fell from 644,387 in 2024, so this is not a market that rises by itself ([figures](https://medicaltourismwatch.com/global-medical-tourism-statistics/)).

**Rough money in it.** If those 182,117 spent $6,000 each and paid-for introductions earned 15%, the commission pool would be about ₹1,475 crore a year. Both the bill and the rate are my assumptions. ₹10 crore of our own revenue would need about 1,235 patients a year, or 0.7% of that group.

### Who we could serve

| Group | How badly they need help | Our access today | Call |
|---|---|---|---|
| African families paying cash for serious surgery | Very high | None | Biggest prize. Enter later with a local partner |
| Iraq and Central Asia | High, language is the barrier | None | Not without a native-language partner |
| Small island states, such as Mauritius, Seychelles, Maldives | High where local care has gaps | Contacts | Test. Too small to be the whole business |
| Americans paying for themselves | Price is the pull, trust is the block | Contacts | Test. Hardest to convert: Mexico is closer |
| US employers | Cost pressure | None | Not now. [Adoption has been slow for years](https://www.laingbuissonnews.com/imtj/features/why-dont-us-health-insurance-plans-include-medical-travel/) |
| Indian-origin families abroad | Coordination, more than trust | Possibly, via the US | Cheap to test. Many already arrange care through relatives |

### The patient to start with

Someone who **already has a diagnosis**, needs **planned** treatment costing **$6,000 or more**, and can wait three to six weeks. That points to heart, orthopaedic, spine and cancer cases. It rules out emergencies, anything Indian law restricts for foreigners, and unproven therapies.

The country is not chosen yet. Both networks get the same request and the same 90 days.

### What keeps them up at night

| The worry | What we must do about it |
|---|---|
| "Is this surgery really needed?" | Send reports to more than one hospital and show the family where opinions differ |
| "Will the bill keep growing?" | Itemised quote with exclusions, then check the final bill against it |
| "Who is responsible if it goes wrong?" | A named person and a written complaint route. Medical responsibility stays with the hospital, and we say so |
| "Can we get there, stay and eat safely?" | Visa letter, a place we have checked, meals from licensed kitchens, airport pickup |
| "What happens once we are home?" | Records and a follow-up plan sent to a local doctor |
| "Is this person just earning off us?" | Our commission printed on every quote |

### Who else is competing for them

Doing nothing. Treatment at home. A relative who has been to India. A local agent. The hospital's own international desk. Indian facilitators such as [Vaidam](https://tracxn.com/d/companies/vaidam/__z17Gcw7_NypRTjiDdJbVJD790dfmVcYTVDdFp4YZkWM) and [CureMeAbroad](https://medicaltourismtoday.in/curemeabroad-raises-1-1-million-to-scale-global-medical-tourism-platform/). Global platforms such as [Bookimed](https://us-uk.bookimed.com/page/bookimed-help-center/), free to patients. Other countries: Malaysia reports [1.85 million medical visitors in 2025](https://www.nst.com.my/amp/business/economy/2026/05/1441929/malaysia-gain-more-ground-medical-tourism-watch).

---

## 3. How we reach them

**Paid ads do not work at this size.** One industry vendor [puts the cost of winning a patient near $1,000](https://medicaltourismcrm.com/blog/healthcare-patient-acquisition-costs-2026), about ₹90,000. We expect to earn ₹81,000 before costs, and a surgery patient rarely buys twice.

So the business runs on people who already get asked "where should I go for this?"

| Channel | What we actually do | Why it fits |
|---|---|---|
| Our contacts, as connectors | Each network introduces 10 people who get asked about treatment: community organisers, association heads, travel agents, charities that raise money for surgery, patient support groups | Trust is borrowed, and the cost is time |
| Video question sessions | A partner hospital's specialist answers a community's questions, and we collect cases | The family sees a face before sharing reports |
| One-page cost sheets on WhatsApp | Real itemised ranges for one procedure, in the local language | It is what families forward to each other |
| Past patients | At day 30, ask for one introduction and a written permission to tell the story | The cheapest next patient |

**Never pay a doctor for a referral.** Pay non-medical referrers only where local law allows, and tell the patient.

**The loop to build:** treated patient → quote-versus-bill result → referrer trusts us more → more cases. Target: every two patients treated bring one more.

---

## 4. What we charge

Hospitals pay the commission. Families can add a paid service after they have decided to travel.

| | **Compare** | **Assured** | **Recovery** |
|---|---|---|---|
| Price to the family (test price) | Free | $149 | $349 |
| For | Anyone with a diagnosis | A family abroad for the first time | Heart, cancer and joint patients |
| Includes | Two or three written quotes, visa letter help, an emergency contact, commission shown | Everything in Compare, interpreter at key consultations, daily update to family at home, line-by-line bill check, stay and food arranged | Everything in Assured, six months of follow-up: video reviews with the treating team, records to the home doctor, medicine reminders |

**Why this shape.** A free first step asks for no trust. The paid choice comes when the family is already committed. $149 and $349 are about 2.5% and 6% of a $6,000 bill. Safety is never a paid feature. Have a lawyer confirm that charging patients and hospitals together is allowed before charging anyone.

### Stay, food and the rest

The surgery is the hospital's job. The part around it is ours, arranged for one family at a time.

| | What we ask before booking |
|---|---|
| Stay | Stairs or lift, distance to the hospital, who sleeps where |
| Food | What they eat at home, what the hospital's medical diet allows |
| Language | Which consultations need an interpreter |
| Getting around | Airport pickup, wheelchair, rides to follow-ups |
| Family at home | Who gets updates, when and how |

- The hospital sets the medical diet. Preferences are kept only with consent.
- The family pays the room and meals to the provider, and sees an estimate before flying. We add no markup.
- An e-Medical Attendant visa covers [at most two companions](https://cgidubai.gov.in/page/medical-visa).
- Anyone hosting a foreign guest has to [report the arrival within 24 hours](https://www.india.gov.in/online-form-c-bureau-immigration).

**This is not free to deliver.** The $149 plan (about ₹13,400) has to pay for the work, and the cash model counts neither the fee nor the extra cost. If we did the work and charged nothing for it, in the base case:

| Extra cost per patient | We keep | Patients a year to break even | Cash, end of 2029 |
|---|---|---|---|
| ₹0 | ₹51,000 | about 45 | ₹20.4 lakh |
| ₹10,000 | ₹41,000 | about 56 | ₹6.3 lakh |
| ₹15,000 | ₹36,000 | about 63 | −₹0.8 lakh |
| ₹20,000 | ₹31,000 | about 74 | −₹7.8 lakh |

So it sits inside a paid plan, and whether families will pay $149 for it is one of the first things to test. It also needs someone on the ground, which a part-time founder cannot do alone: start in one city.

---

## 5. The numbers

**One patient.** A $6,000 bill (₹5.4 lakh at ₹90) at 15% earns ₹81,000. Coordination costs about ₹30,000. **We keep ₹51,000**, received about two months later.

**One month, full-time.** Founder ₹1,00,000, coordinator ₹40,000, travel and marketing ₹35,000, legal, accounts and tools ₹15,000. Total **₹1.9 lakh**.

**Break-even: 3.7 patients a month**, about 45 a year.

| Base case | 2027 | 2028 | 2029 |
|---|---|---|---|
| Patients treated | 5 | 42 | 94 |
| Commission earned | ₹4.0 lakh | ₹34.0 lakh | ₹76.1 lakh |
| Costs | ₹4.0 lakh | ₹21.0 lakh | ₹52.6 lakh |

The lowest cash point is **₹2.55 lakh below zero**, and someone has to fund that. Cash at the end of 2029 is about ₹20 lakh before tax. This is a small, real business, not yet a venture-scale one.

**Two numbers decide everything.** What we keep per patient, at ₹30,000 cost:

| Average bill | 10% commission | 12% | 15% |
|---|---|---|---|
| $4,500 | ₹10,500 | ₹18,600 | ₹30,750 |
| $6,000 | ₹24,000 | ₹34,800 | ₹51,000 |
| $9,000 | ₹51,000 | ₹67,200 | ₹91,500 |

With a $4,500 bill, 10% and ₹40,000 of cost we keep ₹500 a patient and lose about ₹11.9 lakh by 2029. With a $7,500 bill, 20% and a faster ramp, 2029 reaches 177 patients and about ₹2.4 crore.

---

## 6. First 90 days (4 January to 3 April 2027)

Assumes about 10 founder hours a week and no spending beyond a phone number and a web page. "Contacts" means our contacts in Mauritius and the US, whose help is not yet agreed.

### Phase 1, days 1 to 30: find out if anyone needs this

| Action | Owner | Hours |
|---|---|---|
| Clear any employer or conflict-of-interest rules in writing | Founder | 2 |
| Ask the contacts in both countries what they get asked and whom they can introduce | Founder, contacts | 4 |
| 30 conversations, 15 per network, with families who travelled or thought about it | Founder | 20 |
| Get written commission and payment terms from two or three hospitals | Founder | 8 |
| One web page, a WhatsApp Business number, a plain consent notice | Founder | 6 |
| Three itemised cost sheets from real quotes | Founder | 5 |
| Check three places to stay and eat | Founder | 3 |

**Pass mark:** 30 conversations held and at least one written offer of 12% or more.

### Phase 2, days 31 to 45: open the door

| Day | Action | Owner |
|---|---|---|
| 31 | Contacts send a personal message to people they know, not a broadcast | Contacts |
| 33 | Post cost sheets in three communities per network, with the organiser's permission | Founder, contacts |
| 36 and 43 | One specialist video session for each network | Founder, hospital |
| Daily | Reply within 24 hours, send each comparison within 72 hours | Founder |

About 25 hours. WhatsApp and community groups first, because that is where families already discuss this. **Pass mark:** 10 real cases with medical reports.

### Phase 3, days 46 to 90: find what repeats

| Action | Owner | Hours |
|---|---|---|
| Monday review of the weekly numbers | Founder | 7 |
| Add one new referrer a week | Founder, contacts | 14 |
| Turn cases into comparisons and follow up on day 3, 7 and 21 | Founder | 35 |
| Ask every family for one introduction | Founder | 4 |

**Weekly numbers:** new cases, share with full reports, hours to send a comparison, replies, travel dates set, source of each case, founder hours.

**Double down or drop:** on day 60, if one network has twice the qualified cases of the other, it gets 70% of the time.

**Day 90 pass mark:** 25 cases in total, 40% of them from people neither we nor our contacts knew, two families with a travel date, two hospitals with written terms. Under 10 cases, stop.

---

## 7. Timeline and the milestones that matter

| When | What happens | Stop if |
|---|---|---|
| Jan to early Apr 2027 | The 90-day test | Under 10 real cases, or no hospital offers 12% |
| Apr to Jun 2027 | Hold: serve existing cases only | |
| Jul to Dec 2027 | Register the business, sign two hospitals, treat five patients. Budget up to ₹3.5 lakh | Fewer than three treated by December |
| 2028 | Reach four patients a month for three months, then go full-time with 12 months of costs (about ₹23 lakh) secured | Under two a month by September |
| 2029 | A second country with a local partner. Raise about ₹55 lakh if growth needs it | |

Five milestones are worth celebrating, and nothing else is:
1. A written commission of 12% or more.
2. The first commission actually received.
3. A final bill within 10% of the quote.
4. A patient referred by someone we had never met.
5. Four patients a month, three months running.

**Legal basics before the first patient:** consent for health data (India's [data protection duties apply from May 2027](https://it.delhi.gov.in/sites/default/files/IT/generic_multiple_files/annexure-i.pdf), and other countries have their own), a written agreement with each hospital, patients paying hospitals directly, and [NABH facilitator empanelment](https://nabh.co/programmes/medical-value-travel-facilitator-mvtf-empanelment-programme/) once eligible.

---

*This is a planning document, not medical, legal, tax or investment advice. Figures from company and industry websites have not been independently audited.*

Deck fonts: Newsreader, Geist and Geist Mono (SIL Open Font Licence). Icons: Lucide (ISC). Map: Natural Earth, through world-atlas.
