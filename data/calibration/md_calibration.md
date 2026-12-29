**Why feeder data.** National PGCB demand for 2015–2025 shows no separable easy-bike signature. Lighting, industry and cooling change the same night hours. Measured load of one feeder that supplies many garages, next to a similar feeder with few garages, measures the model's output directly. The survey and the 100 km per day were used to build the model, so checking against them is only a consistency check.

**Method** (`src/calibrate_feeder.py`). Bayesian calibration with adaptive Metropolis sampling:
- **Treated-feeder load** = scaled control-feeder load × a smooth shape difference + easy-bike charging.
- **Easy-bike charging** is the same physics as the survey-based model: survey plug-in times shifted by an unknown amount, the measured charge curve (Fattah 2018), and survey unplugging.
- **Unknowns:** vehicles charging on the feeder, kWh per vehicle-night, plug-in timing, base scale and shape, and noise. Noise is correlated hour to hour and larger at night.
- **Priors:**
  - fleet: the model's estimate for that feeder, ×2 either way;
  - kWh: 9.32 ± 1.5 (Das et al. 2025);
  - timing: the two survey tables (Awal et al. 2019).

**Recovery test** (20 synthetic feeders per case, known truth):
- With a well-matched control feeder, smoothed to its average daily shape, the median error of night energy is 2–4 % (median absolute error 4–5 %), and the 90 % interval holds the truth 85–95 % of the time. 7 days of data are already enough (paper Fig. 6c).
- Using the control hour by hour biases the result by −8 %, because its own noise leaks in. Smoothing is therefore the default.
- If the control's evening shape differs by 8 %, or there is no control, the bias is −5 to −7 % and the intervals are too narrow. An evening shape difference cannot be told apart from charging onset.
- The control feeder is therefore the critical choice.

**Agent model against the survey** (consistency check, `output/calibration/agent_consistency.csv`):
- In the first run, 36 % of simulated bikes plugged in after 22:00 (the survey has all connected by then), because routed trips took longer than planned. Each bike's stop times were then shortened or lengthened by its own lateness (`src/matsim_calibrate_schedule.py`) and the model was rerun.
- Now 19.9 / 31.2 / 70.8 / 97.7 % are plugged in by 19:30 / 20:30 / 21:30 / 22:00, inside the survey ranges (20 / 20–40 / 50–90 / 100 %).
- Distance per day (102 km) and energy per night (9.1 kWh) agree. Trips per day are fewer than reported (27 against about 40, Khan et al. 2022).
