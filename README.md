# Medical travel to India: business plan

**Draft 0.1 · December 2026 · Not yet tested with patients or hospitals**

A service that helps people from abroad get treated in India: choosing a hospital, getting a visa, travelling, staying and following up at home. It covers many treatments and starts with **one country, Mauritius**.

> [!IMPORTANT]
> **Verdict: worth testing, not yet worth leaving a job for.** A Mauritius-only business can plausibly pay for a small team. It cannot, on its own, justify venture funding.

## The plan on one page

| Question | Answer |
|---|---|
| Who is the first customer? | Families in Mauritius planning treatment abroad |
| Who pays us? | The Indian hospital, as a commission the patient is told about |
| Earnings per patient (base case) | ₹81,000 gross, about ₹51,000 after direct costs |
| Break-even with a paid founder and coordinator | About 4 patients a month (45 a year) |
| Cash needed before it funds itself (base case) | About ₹2.6 lakh. **Not zero** |
| When the founder goes full-time | After 3 months of 4+ patients, with 12 months of costs secured |
| Outside funding | Not needed to test. About ₹55 lakh before going full-time and adding a second country |
| Biggest unknown | Whether hospitals will give a newcomer 15% or more |

**Contents:** [Market](#1-market) · [Why Mauritius](#2-why-mauritius-first) · [Competition](#3-competition) · [Service](#4-the-service) · [Money](#5-money) · [Roadmap](#6-roadmap-and-stop-rules) · [Rules](#7-rules-we-will-not-break) · [Risks](#8-risks) · [First 90 days](#9-first-90-days) · [Unknowns](#10-what-we-do-not-know-yet)

---

## 1. Market

- **507,244** foreigners came to India for treatment in 2025 ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2257447&reg=3&lang=1)), down from 644,387 in 2024 ([FMI](https://www.futuremarketinsights.com/reports/india-medical-tourism-market)).
- January to October 2026 reportedly passed 5.2 lakh ([Medical Buyer](https://medicalbuyer.co.in/indias-medical-tourism-rebounds-but-bangladesh-dependence-still-shapes-the-market/)).
- **Bangladesh alone was 325,127** of the 2025 total. Political trouble and visa curbs have already cut that flow once ([Business Standard](https://www.business-standard.com/external-affairs-defence-security/news/bangladesh-political-unrest-hits-india-medical-tourism-30pc-decline-125060400627_1.html)).
- War in West Asia disrupted flights and patient flow in 2026 ([Business Standard](https://www.business-standard.com/industry/news/medical-tourism-fy26-west-asia-bangladesh-hospital-revenues-126052400142_1.html)).

**Lesson:** demand is large, but any single corridor can break for reasons we do not control.

## 2. Why Mauritius first

**For it**

- We have contacts there.
- Close ties with India: nearly 70% of its 1.3 million people are of Indian origin ([Ginger Healthcare](https://ginger.healthcare/destinations/india/from/mauritius/)).
- The government's Overseas Treatment Scheme pays 50% of costs for households earning up to MUR 100,000 a month: capped at MUR 200,000 where the Health Ministry has an agreement with the hospital, MUR 100,000 otherwise ([National Solidarity Fund](https://socialsecurity.govmu.org/socialsecurity/wp-content/uploads/2024/08/services-provided-by-NSF.pdf), published 2024; confirm current limits).

**Against it**

- **It is small.** 3,527 Mauritians travelled to India for treatment in 2019 ([Ginger Healthcare](https://ginger.healthcare/destinations/india/from/mauritius/)). Online claims run as high as 30,000; we plan on **3,000 a year**.

| Our share of 3,000 patients | Patients a year | Gross revenue a year |
|---|---|---|
| 2% | 60 | ₹0.49 crore |
| 5% | 150 | ₹1.22 crore |
| 10% | 300 | ₹2.43 crore |

₹10 crore of revenue would need about 41% of all Mauritian patients. That is not credible, so growth has to come from more countries.

**Why not the United States yet**

- Mexico takes about 41% of US medical trips, and dental work is over half of all treatments ([survey summary](https://aviaprotect.com/medical-tourism-statistics-2026)).
- India is a very long flight, and it is harder to support a patient after they return.
- The savings are real: a heart bypass is quoted at $5,000–8,000 in India against $70,000–150,000 in the US ([GOBankingRates](https://www.gobankingrates.com/?p=2908517)).
- So we test the US later, through personal referrals only: people of Indian origin and self-paying patients needing major surgery. **No US revenue is in the numbers.**

## 3. Competition

| Who | What we know | What it means |
|---|---|---|
| [Vaidam](https://tracxn.com/d/companies/vaidam/__z17Gcw7_NypRTjiDdJbVJD790dfmVcYTVDdFp4YZkWM) (since 2016) | Revenue ₹10–50 crore, year to March 2025 | A good facilitator can build a real business over years |
| [CureMeAbroad](https://medicaltourismtoday.in/curemeabroad-raises-1-1-million-to-scale-global-medical-tourism-platform/) (since 2025) | $1.1 million pre-seed, AI-led platform | The "broad platform" pitch is already funded |
| Hospital international desks | Deal with patients directly | We must add something they do not |
| Local agents | Already trusted in their communities | Some may be partners |

**How we compete**

1. **Open pricing:** at least two written hospital quotes, and we state our commission.
2. **One named coordinator** from first message to recovery, in English, French or Creole.
3. **Help with the Overseas Treatment Scheme** paperwork.
4. **Follow-up at home**, arranged with the patient's own doctor.

These are promises, not proof. The first interviews must show that people care about them.

## 4. The service

```mermaid
flowchart LR
    A[Enquiry and consent] --> B[Reports sent to 2 or more hospitals]
    B --> C[Written opinions and quotes]
    C --> D[Patient chooses]
    D --> E[Visa, flights, stay]
    E --> F[Treatment in India]
    F --> G[Follow-up at home]
    G --> H[Hospital pays commission]
```

- **Treatments:** anything accredited Indian hospitals do well. We expect mostly heart, cancer, orthopaedics, fertility and kidney care, each subject to what Indian law allows for foreign patients.
- **Never offered:** organ transplants, surrogacy, unproven therapies.
- **Money:** patients pay hospitals directly. We never hold treatment money.
- **Tools at the start:** WhatsApp Business and a spreadsheet. No custom software before 20 treated patients.
- **Team:** founder (part-time at first) and a coordinator later. **Missing:** a medical adviser, a named partner in Mauritius, ideally a co-founder.

## 5. Money

All inputs are **assumptions** to be replaced with real quotes. Change them in [`model.py`](model.py) and run it.

### Earnings per patient

| Case | Hospital bill | Commission | Direct cost | We keep |
|---|---|---|---|---|
| Weak | $4,500 | 10% | ₹40,000 | ₹500 |
| **Base** | **$6,000** | **15%** | **₹30,000** | **₹51,000** |
| Strong | $7,500 | 20% | ₹22,000 | ₹1,13,000 |

Exchange rate assumed: ₹90 per US dollar. Commissions of 10–30% are commonly cited ([industry guide](https://medicaltourismcrm.com/blog/how-to-start-a-medical-tourism-business-in-india)).

**In the weak case there is no business.** Commission terms are therefore the first thing to test.

### Break-even patients per month

| Hospital bill | 10% | 15% | 20% |
|---|---|---|---|
| $4,500 | 18.1 | 6.2 | 3.7 |
| $6,000 | 7.9 | **3.7** | 2.4 |
| $7,500 | 5.1 | 2.7 | 1.8 |

Full-time monthly costs: founder ₹1,00,000, coordinator ₹40,000, marketing and travel ₹35,000, legal, accounts and tools ₹15,000. **Total ₹1,90,000.**

### Cash path, base case

| Point | Patients so far | Cumulative cash |
|---|---|---|
| Lowest point, October 2027 | 2 | −₹2.55 lakh |
| December 2027 | 5 | −₹2.43 lakh |
| December 2028 | 47 | +₹4.92 lakh |
| June 2029 | 87 | +₹9.87 lakh |

- Assumes commission arrives 2 months after treatment, and founder pay starts October 2028.
- Includes a ₹75,000 one-off setup and ₹30,000 a month while part-time.
- **Half the patients:** the founder stays employed; the low point is about −₹2.7 lakh and cash is about +₹8.2 lakh by June 2029.
- Taxes are not included.
- **The full-time rule needs about ₹23 lakh in hand** (12 months of full costs). Earnings will not build that by October 2028, so it has to come from the raise or savings. The margin in the first full-time months is very thin.

### Winning patients

- **No paid ads at the start.** One published example has a cost of $1,000 per patient won ([benchmark](https://medicaltourismcrm.com/blog/healthcare-patient-acquisition-costs-2026)), more than our base gross of about $900.
- Start with referrals from contacts and community groups.
- Enquiry-to-travel conversion of 3–7% is cited ([source](https://drprem.com/medical-tourism/lead-generation-in-medical-tourism/)). At 5%, **5 patients need about 100 serious enquiries.**

### Funding

- **Before first revenue:** about ₹3 lakh from the founder, family or friends. Investors rarely back an idea with a part-time founder and no patients.
- **Raise before going full-time:** about ₹55 lakh around September 2028 (18 months of full costs, ₹12 lakh to open a second country, 20% buffer). If it does not close, the founder stays part-time.
- **Do not count on government seed money:** the Startup India Seed Fund closed to applications in May 2026 with no confirmed new round ([status](https://growthora.co.in/blog/sisfs-seed-fund-scheme-2026)).

## 6. Roadmap and stop rules

| Stage | When | Spend | Move on only if | Stop if |
|---|---|---|---|---|
| 0. Evidence | Jan–Mar 2027 | ₹0 | 30 patient or family interviews, 3 referrers, 2 hospitals with written terms of 15%+ | No hospital offers 12%+ |
| Quiet period | Apr–Jun 2027 | ₹0 | Paperwork only | — |
| 1. First patients | Jul–Dec 2027 | Up to ₹3 lakh | Company registered, contracts signed, 5 treated, commission received, no serious safety failure | Under 3 treated by December |
| 2. Repeatable | 2028 | From earnings | 4+ patients a month for 3 months, then raise | Under 2 a month by September 2028 |
| 3. Second country | 2029 | Raise | Mauritius covers its own costs | No second corridor with proven demand |

Candidates for the second country, still to be researched: Seychelles, Madagascar, East Africa.

## 7. Rules we will not break

- We are **not doctors**. We give no medical advice and never push a treatment.
- **No commission to or from doctors.** Indian rules bar doctors from referral commissions ([background](https://thenewsmill.com/2026/08/raghav-chadha-highlights-issue-of-cut-money-causing-unnecessary-medical-tests/)). Contracts are with hospitals only, checked by a lawyer.
- **Commission is disclosed** to every patient.
- **Medical records** are collected with written consent, shared only with chosen hospitals, and deleted on request. India's and Mauritius's data protection laws apply.
- **Accreditation:** apply for NABH's voluntary [facilitator empanelment](https://nabh.co/programmes/medical-value-travel-facilitator-mvtf-empanelment-programme/) once eligible.
- **No patient travels** without a doctor confirming they are fit to fly.
- The founder's **employment obligations are cleared in writing** before trading starts.

## 8. Risks

| Risk | Likelihood | Our answer |
|---|---|---|
| Hospitals offer low or late commission | High | Test in Stage 0; work with 3+ hospitals |
| Patients go direct after we introduce them | High | Earn the fee through coordination and follow-up |
| Too few enquiries from contacts | High | Count them in Stage 0 before spending |
| Part-time founder replies too slowly | Medium | Set reply hours; add a coordinator early |
| Complication, death or complaint | Low, severe | Clear written limits, legal advice, insurance quote before first patient |
| Visa, flight or diplomatic disruption | Medium | Keep fixed costs low; add a second country |
| Mauritius treats more cases locally | Medium | Watch new local capacity; lean to complex care |

## 9. First 90 days

| Weeks | Do | Done when |
|---|---|---|
| 1–2 | Map every contact in Mauritius and the US: who they are and whom they reach | A list with 10+ possible introductions |
| 1–2 | Check employment and outside-business rules | Written answer |
| 3–8 | Interview patients and families: cost, fears, how they chose | 30 interviews |
| 5–8 | Write to international desks at 5 hospitals | 2 written term sheets |
| 7–10 | Confirm the Overseas Treatment Scheme's current rules and approved hospitals | Answer from an official source |
| 9–12 | Get a lawyer's and an accountant's view (contract, tax, liability) | Written notes |
| 13 | **Decide: go, change or stop** | Checked against Stage 0 rules |

Interviews and first hospital talks cost nothing. If the lawyer and accountant cannot be had free, that fee is the first money spent.

## 10. What we do not know yet

- What the Mauritius and US contacts can actually deliver.
- The commission a new facilitator is offered.
- Current Mauritian patient numbers. Our figure rests on 2019 data.
- Real bill sizes for Mauritian patients.
- NABH eligibility and fees for a new firm.
- Whether Mauritius has its own rules for agents who refer patients abroad.

---

*This is a planning document, not medical, legal, tax or investment advice. Figures from company and industry websites have not been independently audited.*
