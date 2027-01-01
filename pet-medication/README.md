# Coucou

A pixel cuckoo clock that keeps track of your pets' medicine. Each pet has a
door that opens when a dose is due and shuts once it's given. It replaced the
Pet Medication Tracker on January 1, 2027.

- `index.html`: the whole app in one file, fonts included. The settings to
  change (late after, running low, snooze lengths, snow months, colours) are
  at the top of the script.
- Everything is saved in the browser under `coucou`. The first time it opens,
  it brings in what the old tracker saved (`pmt-pets2`, `pmt-meds2`,
  `pmt-done2`) and leaves those saves as they were.
- It can't remind anyone while the page is closed.
- The pets and medicines shown at first are made up.
- The old tracker is in `archive/pet-medication-tracker/`.

Live at https://heycristobal.com/vault/pet-medication/
