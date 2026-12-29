**Method** (`src/dpdc_feeder_powerflow.py`, pandapower, 15-minute steps 17:00–09:00)
- **Feeders:** three DPDC 11 kV feeders with complete GIS data, one each with high, medium and low easy-bike load in the screening: Manda (30608), Matuail (41206) and Boishakhi (20206).
- **Transformers:** rating, impedance and losses from the DPDC public GIS.
- **Network:** the route is rebuilt as the minimum spanning tree over the feeder's GIS poles, rooted at the nearest OpenStreetMap substation. This follows the feeder-level-impact repository (MIT licence). The 11 kV bus is held at 1.00 pu.
- **Conductor:** ACSR Dog, 0.2733 Ω/km at 20 °C, rated 285 A; ACSR Wolf as a sensitivity. X = 0.35 Ω/km is an assumption.
- **Household load:** 30 % of each transformer's rating at the national evening peak. This is calibrated to the Jalkuri feeder's import of 10.38 GWh in Jul–Oct 2023 (DPDC Executive Summary 2023, via the repository). The load follows the PGCB hourly shape at power factor 0.9; 20 % and 45 % are sensitivities.
- **Easy-bike load:** each transformer's share of the city peak, times the city profile of each charging strategy, at power factor 0.95 (assumption).

**Results** (2 million fleet, ACSR Dog, household load 30 %)
- **The 11 kV main line is the limit:**
  - uncontrolled charging loads it to 174–254 % of its rating;
  - coordinated charging to 147–190 %;
  - even 1 million vehicles with coordination reach 119–126 %;
  - a heavier conductor (Wolf) gives 104–135 %.
- **Voltage** at the transformers stays above 0.90 pu (lowest 0.908, Matuail, uncontrolled). Coordination raises the lowest voltage by 0.013–0.018 pu.
- **Transformers:** on Manda all 54 exceed 100 % uncontrolled (124 %); coordination brings them to 93 %.
- **Route rebuilt another way** (`results_topology.csv`): a tree over the transformer poles alone gives 173–253 % uncontrolled and 147–190 % coordinated, because the first span carries the whole feeder current. Only a shortest-path tree that leaves the substation on several circuits lowers it, to 62–114 % and 50–86 %, which amounts to feeder splitting.
- On the IEEE 33-bus test feeder, by contrast, voltage binds first (tab *Test feeder*).

**Limits:**
- The route and conductor are rebuilt or assumed.
- Easy bikes are spread by transformer rating within the thana.
- There is no low-voltage network.
- The results are not validated against measured feeder load.
