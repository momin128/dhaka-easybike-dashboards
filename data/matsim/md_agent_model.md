**Adds**
- Plug-in time comes from when each simulated vehicle gets home after routing on the real street network. Stop times were calibrated per vehicle so that returns match the survey (src/matsim_calibrate_schedule.py): 97.7 % plugged in by 22:00, median 20:59.
- Charging starts from each battery's actual state of charge. Long days end nearly empty, short days do not.
- Shows where the vehicles drive and park, by road and by thana. These can be linked to DPDC feeders.

**Main results (2 million vehicles)**
- Grid peak 2,254 MW at 22:00, within 1 % of the survey-based model at that time (2,262 MW; its own peak is 2,282 MW at 23:13). Over 17:00–09:00 the two 15-min profiles differ by 72 MW RMS (r = 0.998), most at 06:15 (169 MW) when vehicles unplug. The agent model falls slightly earlier after midnight, because partly charged batteries finish sooner.
- Two further runs with new random seeds for garages, stops and times give 2,252 MW, and change the share of empty batteries by less than 1 point (`output/matsim/seed_sensitivity.csv`).
- Energy is 16,447 MWh a day, against 16,776 MWh in the survey-based model (2 % apart).
- 38.6 % of batteries ran empty before the end of the day. A 102 km day uses about 8.0 kWh from the battery (0.0785 kWh/km, assumption), which is all of the 8.0 kWh the battery starts with (95 % of 8.4 kWh). This points to midday top-ups or battery swaps, which the survey-based model treats as a scenario.
- 24.5 % of easy-bike km are on primary roads. They were allowed here, but easy bikes are banned from main roads (Khan et al. 2022).

**Cannot say**
- Trips and stops are synthetic: random points in each thana. There is no observed origin-destination data for easy bikes.
- There is no congestion feedback. With realistic road capacity the network gridlocks (see Traffic).
- One iteration only (no replanning).
- Garages are random points weighted by population, not surveyed sites.
