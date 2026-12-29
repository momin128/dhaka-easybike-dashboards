**What is optimised.** Every easy bike must still get its night energy (9.32 kWh from the grid, Das et al. 2025) before it leaves in the morning. Charging power can be lowered or paused but never raised above the measured lead-acid charge curve (Fattah 2018), which falls as the battery fills. Plug-in and departure times come from the survey (Awal et al. 2019) or from the agent model. Solved as a linear program (scipy HiGHS), `src/optimize_charging.py`.

**Main results, 2 million vehicles (survey timing)**
- Coordinated charging cuts the Dhaka peak from 2,382 to 1,611 MW (−32 %). With the agent model's plug-in times the cut is similar: 2,406 to 1,573 MW (−35 %).
- A simple rule inside each charger, with no communication (spread the remaining energy evenly over the time left, switch to full power when the taper needs all the time left), reaches 1,834 MW, 71 % of the possible cut, and delivers the same energy as the optimum. Agent model: 1,797 MW, 73 % of the cut.
- A timer that starts at 23:00 makes the peak worse (2,446 MW) and leaves 5.4 % of energy undelivered. Minimising the bill under the 17:00–23:00 peak tariff (CPD 2026) alone gives a 23:15 peak of 2,392 MW with a bill 5.7 % lower; with a peak cap the peak is 1,692 MW and the bill 2.2 % lower than uncontrolled.
- Filling the national night valley lowers the national peak with easy bikes from 14,891 to 13,440 MW.
- DPDC feeders where the easy-bike peak exceeds 20 % of transformer capacity fall from 403 to 268 of 651 (over 50 %: 79 to 36). At a 20 % limit the feeders host 1.04 million vehicles instead of 0.70 million.

**Assumptions:** charger efficiency 0.8, 90 % of the fleet charging, power factor 0.9, peak window 17:00–23:00. Household base load on each feeder is not included. The power limit uses the upper envelope of the measured curve, so the uncontrolled peak here (2,382 MW) is 4 % above the survey-based model (2,282 MW).
