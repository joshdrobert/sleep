# Sleep Medicine

[Open the calculator site](https://joshdrobert.github.io/sleep/). All calculations use the inputs on this page. No account, remote model or server-side computation is required.

## Reproduce the examples

Open index.html, select a measure and choose Try example. Use Start blank before entering new values.

### [Apnea–hypopnea index](https://joshdrobert.github.io/sleep/#apnea-hypopnea-index)

Calculate apneas and hypopneas per hour of sleep.

(Apneas + hypopneas) × 60 ÷ sleep minutes

Total sleep time (min) = 360 · Apneas (integer) = 14 · Hypopneas (integer) = 34 → 8 events/h

Use scored events from the same polysomnogram. Recording time and time in bed are different denominators.

[International Consensus Statement on Obstructive Sleep Apnea](https://pmc.ncbi.nlm.nih.gov/articles/PMC10359192/) · Apnea hypopnea index (AHI) definition.

### [Sleep efficiency](https://joshdrobert.github.io/sleep/#sleep-efficiency)

Measure the share of time in bed spent asleep.

100 × sleep minutes ÷ minutes in bed

Total sleep time (min) = 360 · Time in bed (min) = 450 → 80 %

Total sleep time includes N1, N2, N3 and REM. Time in bed includes wakefulness.

[How to interpret the results of a sleep study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4246141/) · Sleep efficiency calculation using N1, N2, N3 and REM sleep.

### [Arousal index](https://joshdrobert.github.io/sleep/#arousal-index)

Count scored cortical arousals per hour of sleep.

EEG arousals × 60 ÷ sleep minutes

Total sleep time (min) = 360 · EEG arousals (integer) = 90 → 15 arousals/h

Use the EEG arousal count from the scored study. An awakening count measures a different event.

[Exclusion of EEG-based arousals in wake epochs of polysomnography leads to underestimation of the arousal index](https://pmc.ncbi.nlm.nih.gov/articles/PMC9059578/) · Introduction, cortical arousals divided by total sleep time.

### [Periodic limb movement index](https://joshdrobert.github.io/sleep/#periodic-limb-movement-index)

Measure periodic limb movements per hour of sleep.

Periodic limb movements in sleep × 60 ÷ sleep minutes

Total sleep time (min) = 360 · Periodic limb movements during sleep (integer) = 18 → 3 movements/h

Count only scored movements in periodic series during sleep. Exclude movements during wakefulness.

[Inter-movement interval as a primary stable measure of periodic limb movements of sleep](https://pmc.ncbi.nlm.nih.gov/articles/PMC4744335/) · Introduction, periodic leg movements per hour of sleep.

### Respiratory disturbance index

14 apneas, 34 hypopneas and 12 respiratory effort-related arousals in 360 minutes give (14 + 34 + 12) × 60 / 360 = 10 events/h.

[Source](https://pmc.ncbi.nlm.nih.gov/articles/PMC2765300/)

## Scope of verification

Example arithmetic and browser behavior are software checks. Clinical performance, usability with practicing physicians and effects on patient outcomes have not been established for this implementation.

## Additional methods

### [Time below 90%](t90/)

100 × minutes below 90% / total sleep minutes

Reproduce the example with Total sleep time (min) = 360, Sleep with SpO₂ below 90% (min) = 24. Expected output 6.667 % of sleep.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC5276717/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10649141/)

### [Oxygen desaturation index](odi3/)

60 × qualifying drops / sleep minutes

Reproduce the example with Total sleep time (min) = 360, Qualifying desaturations = 72. Expected output 12 events/h.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC10359192/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11063702/)

### [Central apnea index](central-apnea/)

60 × central apneas / sleep minutes

Reproduce the example with Total sleep time (min) = 360, Central apneas = 9. Expected output 1.5 events/h.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC5586257/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC7733563/)

### [Positional AHI ratio](positional/)

Supine AHI / non-supine AHI

Reproduce the example with Supine sleep (min) = 120, Supine apneas and hypopneas = 40, Non-supine sleep (min) = 240, Non-supine apneas and hypopneas = 20. Expected output 4 ×.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC9978421/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10359192/)

### [REM predominance](rem-ratio/)

REM AHI / non-REM AHI

Reproduce the example with REM sleep (min) = 90, REM apneas and hypopneas = 18, Non-REM sleep (min) = 270, Non-REM apneas and hypopneas = 27. Expected output 2 ×.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC3242688/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC4543259/)

### [Mean sleep latency](mslt/)

Sum of five nap latencies / 5

Reproduce the example with Nap 1 latency (min) = 4, Nap 2 latency (min) = 6, Nap 3 latency (min) = 7, Nap 4 latency (min) = 8, Nap 5 latency (min) = 20. Expected output 9 min.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8726366/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC11609835/)

### [Social jetlag](social-jetlag/)

Absolute difference in local midsleep times, using the shorter interval across midnight

Reproduce the example with Workday midpoint hour = 3, Workday midpoint minute = 15, Free-day midpoint hour = 5, Free-day midpoint minute = 45. Expected output 150 min.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC8707256/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10841532/)

### [Respiratory event index](rei/)

60 × (apneas + hypopneas) / valid monitoring minutes

Reproduce the example with Valid monitoring time (min) = 420, Apneas = 12, Hypopneas = 44. Expected output 8 events/h.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC4751418/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC10359192/)

### [Movement arousal index](plmai/)

60 × arousal-associated periodic movements / sleep minutes

Reproduce the example with Total sleep time (min) = 360, Periodic limb movements associated with arousal = 21. Expected output 3.5 events/h.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC6093310/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC8662505/)

### [PAP usage](pap-usage/)

100 × nights meeting duration / nights in observation period

Reproduce the example with Nights in observation period = 30, Nights with at least four hours = 24. Expected output 80 % of nights.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC5447296/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC6589354/)

### [Sleep architecture](architecture/)

Total sleep = N1 + N2 + N3 + REM. Stage share = 100 × stage / total

Reproduce the example with Stage N1 (min) = 30, Stage N2 (min) = 180, Stage N3 (min) = 60, Stage REM (min) = 90. Expected output 360 min asleep.

[Method](https://pmc.ncbi.nlm.nih.gov/articles/PMC4246141/) · [Related evidence](https://pmc.ncbi.nlm.nih.gov/articles/PMC5027356/)
