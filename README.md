# BoothFlow: CC2 Group 5 booth shift management

Booth shift management for CC2 Group 5, in vanilla HTML, CSS and JavaScript.
No dependencies and no build step.

## Launch

Option A: unzip and double-click `index.html`. It works opened directly
from disk (`file://`).

Option B (local server):

```bash
cd boothflow
python3 -m http.server 8000
# open http://localhost:8000
```

Keep `index.html`, `style.css`, `script.js` and `firebase-config.js` in the same folder.

## Source data and assumptions

- Built from a snapshot of the **CC2_Group5** Google Sheet taken **13 Dec 2026**.
  The live sheet may have changed since; the app does not auto-sync with it.
- Event: **14–17 Dec 2026 (Mon–Thu), 9:00 AM–4:00 PM**, hourly slots
  (28 slots). 15 members, 75 ticked availability slots in total.
- The sheet had **no legend and no separate "preferred timings"** column, so a
  ticked checkbox is treated as **available/preferred combined**. No
  preferences were invented.
- Names keep the sheet spelling (including "WILLAIMS"). Every sheet name ended
  with " ."; the display name drops that, and each profile shows the exact
  original sheet name.
- **MOHAMMED SADIQ BHALEEM** and **MUHAMMAD ZAKI ULLAH KHAN** ticked nothing,
  so the auto-scheduler assigns them nothing. They can still be added manually
  with a one-time availability exception.
- Full two-person coverage is impossible from the sheet alone:
  - Nobody available: Mon 14 Dec 2–3 PM, Tue 15 Dec 9–10 AM, Thu 17 Dec 9–10 AM.
  - Only one person available: Tue 15 Dec 10–11 AM and 11 AM–12 PM,
    Wed 16 Dec 3–4 PM, Thu 17 Dec 10–11 AM.
  The app flags these slots as uncovered or insufficient.

## How the auto-scheduler works

- Target: exactly 2 people per hourly slot where at least 2 ticked available;
  1 where only 1 did; 0 where nobody did. Nobody is ever auto-assigned
  outside their ticked availability.
- Remaining slots are filled scarcest-first. Among candidates, members
  with fewer assigned hours go first (fairness), back-to-back hours are avoided
  where an alternative exists, and members with less total availability are
  preferred so their scarce slots are not wasted.
- Result on the original data: **46 one-hour shifts / 46 scheduled hours**
  (21 slots × 2 + 4 slots × 1), with a 2–5h spread across the members who
  ticked availability, given how scarce some members' ticked slots are.
- **Regenerate** replaces only auto-generated *scheduled* shifts. Manual,
  completed and cancelled shifts are kept, and the scheduler works around
  them (including not re-adding someone to a slot they cancelled).

## Using the app

- **Dashboard:** statistics, coverage warnings, upcoming shifts, the full
  4-day timetable, search + member/date/status filters, member quick access.
  Click any timetable slot for details and actions.
- **Timetable:** weekly (all 4 days), daily, and December overview views.
  Green = covered (2+), amber = insufficient (1), red = uncovered (0),
  blue = completed. ★ = exception assignment, ✓ = completed.
- **Members:** all 15 profiles: original availability grid, assigned /
  upcoming / completed shifts, scheduled vs completed hours, participation
  bar. Prev/next buttons and a member switcher navigate between profiles.
- **Leaderboard:** all 15 members, three ranking modes (most completed
  hours, most scheduled hours, most completed shifts), top-3 medals.
  Cancelled shifts never count; a shift counts as completed only after it is
  marked completed, which is **blocked until the shift has ended** (a future
  shift never counts as completed).
- **Registry:** customer payment records (below).
- **Manage & Data:** last-minute changes and data tools (below).

### Add / edit / delete / reassign / complete / cancel

Use **+ Add shift**, or the action buttons on any shift row (dashboard list,
profile, slot details, Manage & Data). Editing a shift and changing the member
reassigns it. Every change instantly updates the dashboard, timetable,
profiles, leaderboard and warnings. Deleting and cancelling ask for
confirmation first.

Validation on save:

- Overlapping shifts for the same person are blocked.
- Adding a third person to a time that is already fully covered by two people is blocked.
- Assigning someone outside their ticked availability is blocked **unless**
  you tick "One-time availability exception" and give a reason (or a matching
  exception was already recorded in Manage & Data). Exception shifts are
  labelled with a purple badge and ★ in the timetable.
- The form shows the coverage impact before you save.
- Dates outside the event are allowed (with an exception), which is also how
  past/completed shifts can be recorded.

### Registry (customer payments)

Open **Registry** to record a customer payment. Fill in:

- **Customer name or TP number:** at least one of the two is required.
- **Payment amount (RM)** and **payment method:** Touch 'n Go or Cash.
- **Recorded by** (optional, pick your name) and **notes** (optional).

The **time is recorded automatically** when you save. You cannot type or
change it; editing an entry keeps its original recorded time and only
updates the other fields.

Records show newest first, with search by customer name or TP number.
The top of the page shows total entries, total collected, today's total,
and a breakdown by payment method. **Export registry CSV** downloads all
entries.

Registry entries are part of the shared state, so they **sync live to
everyone** with the app open, and anyone can add, edit or delete entries
(delete asks for confirmation first). They are included in the JSON
backup export. **Resetting the schedule does not delete registry
entries**, and regenerating the schedule does not touch them. After an
app update, everyone should refresh the page once so all phones run the
same version.


### Availability exceptions

In **Manage & Data**, record a one-time exception (member, date, time, reason)
when someone confirms they can cover a time they did not tick. Exceptions are
listed, can be deleted, and are visually distinguished from original ticked
availability everywhere.

### Export / import / reset

- **Export timetable CSV:** every shift plus a per-slot coverage summary.
- **Export leaderboard CSV:** rankings in the currently selected mode.
- **Export registry CSV:** every registry entry with time, customer, TP number, amount, method and who recorded it.
- **Export JSON backup:** the complete app state.
- **Import JSON backup:** validated first, asks before overwriting.
- **Reset to original sheet data:** asks first, then restores the 13 Dec 2026
  snapshot and regenerates the auto-schedule. Registry entries are kept.

## Mobile use

BoothFlow works on a phone (tested at 360px and 390px wide,
plus 768px tablet):

- No sideways page scrolling anywhere; the weekly timetable and wide tables
  scroll sideways **inside their card**, with the time column stuck to the
  left so you always know which hour you are looking at. The daily timetable
  fits a phone screen outright.
- Buttons, chips, menu items and form fields are at least 44px tall, and
  form inputs use 16px text so the phone does not auto-zoom when you tap
  them. Stat cards reflow to two columns.
- Navigation is a hamburger menu (top left) that slides in and closes again
  as soon as you pick a section.
- Add/edit shift forms open as a full-width sheet with Save/Cancel pinned at
  the bottom, always reachable.

## Live sync

With the Firebase Realtime Database configured (below), every phone that opens
BoothFlow shares one live state: add/edit/complete/cancel a shift or record an
exception on any device and the dashboard, timetable, profiles and leaderboard
update on everyone else's screen within about a second, no refresh needed.
The pill at the top shows the status (**Live synced** / **Connecting…** /
**Offline, saved on this device** / **Local only**), how many people have the
app open right now, and when the data last changed. If you edit while offline,
your change is saved on your device and pushed automatically when you
reconnect. If an update arrives while you have a form open, it is held until
you close the form, so your typing is never wiped.

**Configured database (done, 14 Dec 2026):** `firebase-config.js` already
points at the team's Firebase Realtime Database
(`https://boothflow-5f429-default-rtdb.asia-southeast1.firebasedatabase.app`,
Singapore region), the rules from `database.rules.json` are published, and
the shared state has been seeded with the original 46-shift schedule and
verified live between two devices. Nothing else to set up in Firebase.

**Live site:** https://mohiudin24.github.io/Booth-Flow/ (GitHub Pages, from
the mohiudin24/Booth-Flow repository). The app also runs from this folder
and still syncs, because sync only needs the database URL above.

### Recreating the Firebase setup from scratch (about 5 minutes)

1. Go to https://console.firebase.google.com and **Add project**
   (name it e.g. `boothflow`; Google Analytics can be off).
2. In the project, open **Build > Realtime Database > Create Database**.
   Pick a region near Malaysia (e.g. Singapore / asia-southeast1 if offered).
   When asked about security rules, choose **Start in locked mode**. You will
   paste the real rules next, so the starting choice does not matter.
3. Open the **Rules** tab, delete what is there, paste the entire contents of
   `database.rules.json` from this folder, and click **Publish**. These rules
   allow reading/writing only under `/boothflow` (the shared state and the
   anonymous presence count) and nothing else in the database.
4. Open the **Data** tab and copy the database URL at the top — it looks like
   `https://boothflow-xxxxx-default-rtdb.asia-southeast1.firebasedatabase.app`
   or `https://boothflow-xxxxx-default-rtdb.firebaseio.com`.
5. Paste that URL into `firebase-config.js` as the `databaseURL` value, save,
   and upload the updated file (to the GitHub repo, replacing the old one).
   The first phone to open the app after that seeds the shared state with the
   current schedule; everyone else picks it up automatically.

Leave `databaseURL` empty (`""`) and the app runs **local-only**, exactly as
the original version: changes save in that browser's localStorage
(key `boothflow.v2`) and do not travel to other devices. For testing you can
also append `?db=<databaseURL>` to the app URL to point one browser at a
different database without editing the config file.

### How sync works, and its limits

- Transport is Firebase's REST API plus Server-Sent Events
  (`GET`/`PUT`/`EventSource` on `<databaseURL>/boothflow/state.json`). No SDK
  and no build step. It works on GitHub Pages and falls back to localStorage
  offline or from `file://`.
- The whole state (members, shifts, exceptions) syncs as one envelope with a
  timestamp: **last write wins**. For 15 people over 4 days this is a
  deliberate simplicity trade-off; two people saving in the exact same second
  can overwrite each other, though each device keeps its localStorage copy and
  JSON export/import still works as a manual backup.
- Presence is an anonymous count only (a random per-tab ID with a heartbeat);
  no names are collected.

### Security

The database URL in `firebase-config.js` is **not a secret**; anyone with the
app link can view it. The rules in `database.rules.json` limit access to the
`/boothflow` node, but within that node **anyone who has the link can read and
edit the schedule** — the same trust level as the shared Google Sheet. Do not
put anything sensitive in shift notes. If that ever stops being acceptable,
the next step is Firebase Authentication (or a team PIN checked by the rules);
that is future work, not included here.

**Upgrading from the first version:** if the browser still holds data under
the old key `boothflow.v1`, the app migrates it automatically on first load.
Members, availability exceptions and all manual/completed/cancelled shifts
are preserved, and only the auto-generated scheduled shifts are regenerated.
The old `boothflow.v1` entry is left untouched as a fallback; `boothflow.v2`
takes precedence from then on.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and views |
| `style.css` | All styling, responsive layouts |
| `script.js` | Dataset, scheduler, state, rendering, validation, export/import, live sync |
| `firebase-config.js` | Live-sync database URL (empty = local-only) |
| `database.rules.json` | Realtime Database rules to paste into the Firebase console |
| `README.md` | This file |
| `TEST_REPORT.md` | Browser test results |
| `screenshots/` | Desktop/tablet/mobile screenshots from testing |
| `boothflow.zip` | The app files zipped for sharing |

## Definitions used in statistics

- **Scheduled** hours/shifts = status `scheduled`. **Completed** = status
  `completed`. They are always kept separate; **cancelled** counts towards
  neither. **Upcoming** = scheduled shifts that have not ended yet.
- **Uncovered slot** = an event hour with 0 people assigned;
  **insufficient** = exactly 1 (target is 2).
- **Conflict** = a member with overlapping shifts, or an assignment outside
  ticked availability with no exception recorded.

## Closing the event: lock and closing summary

When the event is finished and every record is final, open Manage & Data
and use **Lock timetable** (with confirmation). Locking is part of the
synced state, so it applies on every phone with the current app version:

- No more editing for anyone: shifts cannot be added, edited, reassigned,
  completed, cancelled or deleted; exceptions cannot be added or deleted;
  registry entries cannot be added, edited or deleted; regenerate, reset
  and JSON import are blocked too. Guards run in the action handlers, not
  only on the buttons.
- Viewing, search, filters, profiles, leaderboard and all exports keep
  working.
- Everyone sees a closing summary popup once per lock (highest completed
  shift hours, best salesman by total RM recorded, team totals and a thank
  you message). It can be reopened any time with **View closing summary**
  on the dashboard banner or in Manage & Data.
- **Unlock** in Manage & Data (with confirmation) reopens editing if a
  final record still needs correcting. Lock again afterwards.
- Limitation: a phone still running an old cached copy of the app does not
  know about locking. Team members should refresh once. If an old copy
  pushes state with no lock field, current copies restore the lock and
  push it back.

A completed shift records who actually worked. It can be added with a
one-time availability exception even when two other people already
completed that slot, and it is not flagged as a scheduling conflict. The
two person staffing rule still blocks creating such a trio as a scheduled
shift.
