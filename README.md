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
