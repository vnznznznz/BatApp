# Go-live plan

Researched August 2026. Facts about store policy change; re-check anything marked with a date
before acting on it.

The headline: **go-live is not the last phase.** Three things on this page have lead times or
one-way doors. One is done: the Supabase project in Zurich, set up on 26 December 2026. The other
two, Apple enrolment and the Play Console account, should be started now, not when the code is
finished.

---

## Readiness checklist

Where this actually stands, as of 27 December 2026 (Phase 13a of 18). The four groups below are
independent and have different owners, so they can proceed in parallel — and two of them have lead
times that make starting late expensive.

### A. The application — the product works; what remains is polish and checking

You can sign up, choose a city, ask friends by username, send letters that fly the real distance,
watch bats come home, and read what has landed. Delivery is decided by the database and runs on
pg_cron; every product rule is enforced server-side and tested, including the reservation race
against a real Postgres.

| Phase | What it adds           | Where it stands                                                                      |
| ----- | ---------------------- | ------------------------------------------------------------------------------------ |
| 10    | Push notifications     | **Dropped** by decision, 2 November 2026                                             |
| 12    | Bat flight animation   | **Done**: wing beat, drift, a drawn flight; wings and drift stop under Reduce Motion |
| 13    | Security and RLS audit | Started: the privilege audit tests exist; review remains                             |
| 13a   | Safety and moderation  | **Done**: report, block, house rules - what App Review looks for                     |
| 14    | Testing                | Mostly done in passing; testing on real devices remains                              |

There are no push notifications, by the operator's choice: a letter that lands is seen the next
time its recipient opens the app. Push would not have cost anything itself - Expo's push service,
APNs and FCM are free - but it needs a development build, so dropping it also means the whole app
runs in Expo Go.

### B. Accounts and services — yours, and two have lead times

| Item                                    | Cost                                              | Status                          | Blocks                                                                                |
| --------------------------------------- | ------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------- |
| Supabase project in Zurich              | free tier (pauses when idle: "Traps to diarise")  | **Set up** on 26 December 2026  | friends: a few points are still open, "The shortest path to friends using it", step 1 |
| Custom SMTP (Resend)                    | free tier                                         | waits for a domain, put off     | every email with a code: the reset, yours too, and email confirmation                 |
| Apple Developer Program                 | 99 USD/year (CHF 99 in Switzerland, **to check**) | not started                     | Phases 15–17: any install beyond Expo Go                                              |
| Expo account for EAS builds             | free tier                                         | not started                     | Phases 15–16                                                                          |
| Google Play Console                     | 25 USD once                                       | not started                     | Android only; skip if iOS-only                                                        |
| GitHub Pages site `vnznznznz.github.io` | free                                              | **Live** since 10 November 2026 | the privacy policy and Support URLs ("Where the web pages live"), the browser version |
| The browser version, on that site       | free                                              | **Up** since 27 December 2026   | nothing: it is for the operator to try, and sign-up is closed ("The browser version") |

**Apple enrolment is the longest pole.** Individual identity verification takes days to weeks, and
it gates every build that is not Expo Go — TestFlight included. It is also the only unavoidable
cost on the iOS side; nothing in the app itself costs money.

### C. Compliance artifacts — the web pages are live; the store answers are drafted in `docs/store/`

| Item                              | Required by                                | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Privacy policy at a public URL    | Apple 5.1.1(i), Art. 19 FADP, GDPR Art. 13 | **Live** since 10 November 2026: `https://vnznznznz.github.io/night-courier/privacy-policy.de.html` (binding), English at `privacy-policy.en.html` beside it. Built from `docs/store/privacy-policy.*.md` with `npm run build:pages`, as `LAUNCH_STATE=before-launch` until just before anyone but the operator gets an account; the project in Zurich and the DPA, which `live` asks for, are both there, and "Where the web pages live" lists what else has to be true by then. The site has carried that notice since the pages of 21 November 2026 |
| Support URL                       | Apple 1.2                                  | **Live** since 10 November 2026: `https://vnznznznz.github.io/night-courier/`, built from `docs/store/support-page.md`. It names the operator and the contact address and points to the privacy policy for the postal address. In the app via `EXPO_PUBLIC_CONTACT_URL`. Fallback: the privacy policy URL, if Apple wants the address on the Support URL itself                                                                                                                                                                                        |
| Contact postal address            | Apple 1.2, Art. 19 FADP, GDPR Art. 13      | Decided. Published only in the hosted privacy policy, section 1 (the support page points there), whose filled-in copy exists only in the site repository `vnznznznz.github.io`; in App Store Connect where a form asks; never in this repository                                                                                                                                                                                                                                                                                                       |
| EULA with a zero-tolerance clause | Apple 1.2 enforcement practice             | **Done** in the app: the house rules (`src/app/rules.tsx`), agreed to at sign-up                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| App Privacy "nutrition label"     | App Store Connect                          | **Answers drafted** in `docs/store/app-store.md` (Google's Data safety form: `docs/store/google-play.md`)                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Age rating questionnaire          | App Store Connect                          | **Answers drafted** in `docs/store/app-store.md`; mandatory since 31 Jan 2026                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Trader status declaration         | EU DSA                                     | **Not applicable** on a TestFlight-only path. Any App Store distribution in the EU needs it, wherever the operator lives. A private, non-commercial operator would normally declare non-trader (**to check**); as a trader, Apple would show the postal address, phone number and email on the store page. See `docs/store/app-store.md`, section 7                                                                                                                                                                                                    |

Account deletion is already built and tested, which is the one item on Apple's list that is code
rather than paperwork.

### D. Build and distribution plumbing — not started

- `eas.json` does not exist. Build profiles for development, preview and production.
- EAS project link, plus signing credentials. No APNs key or FCM project: there is no push.
- First TestFlight upload, and Beta App Review on the first build of each version.
- Automation for the **90-day TestFlight expiry**. Worth setting up with the first build rather
  than rediscovering it a quarter later when the app dies on everyone's phone.

### Known gaps already logged

Recorded where the work is, not only here:

- ~~**Password reset cannot be completed in-app.**~~ Solved: the email carries an 8-digit code,
  which is typed into the app together with the new password (`src/app/reset-password.tsx`). It
  reaches people once custom SMTP exists ("Before a second person can sign up"). Until then the
  operator makes the code by hand ("A forgotten password, while there is no email").
- **The link in an auth email hands a whole sign-in to whoever opens it.** Solved in the app's own
  emails, and still open on the hosted project, which does not send them yet. Each of the six emails
  the auth server sends with a code - the confirmation of a new account, the reset, and four the app
  never asks for (a sign-in code, a change of address, an invitation, a reauthentication) - has a
  template of the app's, with the code to type into the app and no link (`supabase/templates`, named
  in `supabase/config.toml`). The app names its sign-in flow itself, `flowType: 'implicit'` in
  `src/lib/supabase.ts`, and not the code flow (PKCE): with no link in any of them, a verifier kept
  on the phone would protect nothing. The hosted project takes the templates only once it has custom
  SMTP ("Setting up the hosted project", step 2). Until then its emails are Supabase's own, with a
  link: the one after "I forgot my password", and the sign-in link that anyone can ask the auth
  server for, for any address with an account. Since 26 December 2026 such a link leads to the help
  page, which runs no script, and no longer to whichever app on the phone answers to
  `nightcourier://` (`site_url` in `supabase/config.toml`). Two things are left. The sign-in stands
  in the browser's address line and history. And the auth server always lets a link return to an
  address on the device itself, with any scheme (`other://127.0.0.1/`, seen that day), so whoever
  knows an address can have a link sent there that opens an app of their choosing. Nobody should
  open such a link, or pass on the address it leads to.
- **Whether an address has an account can still be found out.** The app answers an address that
  has one as it answers any other, with three exceptions. While email confirmation is off,
  sign-up says so plainly, by design: a new address is signed in at once anyway. While the
  project has sent all the emails it may in the hour, sign-up answers an address with a confirmed
  account differently from one without ("Before a second person can sign up" says how to keep that
  rare); once confirmation is on, it does so too if an email fails or the address can take none. And
  sign-up refuses a username that is taken only for an address that has no account yet, so anyone
  who knows a username can try addresses with it. Closing that needs a change in the database:
  sign-up that does not fail on a taken username, or a check of usernames that needs no address. The
  auth server tells by itself, whatever the app shows: within a minute of an email it refuses
  another only to an address with an account, and for a day after a code made by hand ("A forgotten
  password, while there is no email"); the hosted one refuses a reset for an address that can take
  no email - `example.com`, a mistyped domain - only if it has an account, and answers any other as
  sent (seen on 26 December 2026; the app takes the refusal for sent, and the local servers do not
  look at the address); it answers an address with an account measurably slower (seen on the local
  servers); it answers a sign-up for an address with a confirmed account "User already registered"
  while confirmation by email or by phone is off ("Before a second person can sign up", step 4); it
  answers a taken username with an error; and it answers a sign-in to a suspended or removed account
  with "User is banned", whatever the password, and the check of a code for one, whatever the code
  (seen on 26 December 2026; the app says that the password, or the code, was wrong).
- **A lost answer to a sign-up's code can leave a stranger's names on an account.** If the auth
  server confirms an address with a sign-up's code and its answer never reaches the app, the
  account is not finished: it has no password, and keeps the username and name of the first
  sign-up for the address - a stranger's, if someone typed the address before its owner did. The
  app says so once that code is refused again: ask for a new code first, and if none comes within
  a few minutes, set a password with "I forgot my password"; after a sign-up it adds that whoever
  finds a username or name on the account that they did not choose can delete it in the profile
  and sign up again. That is decided: such an account is not removed for it, and whoever writes
  about a username they never chose can be told the same. The hint also shows for the same wrong
  code typed twice after a try that never left the phone, which the app cannot tell apart; a reset
  taken at once then removes the courier's own account, still unconfirmed, and they sign up again
  (ARCHITECTURE, "A code holds the way in").
- **The web build has seams of its own.** They reach whoever uses the browser version, which is the
  operator alone for now ("The browser version" below); the apps other people are given are the iOS
  and Android builds ("Recommended distribution"). One tab's sign-out still under way can undo
  another tab's sign-in, a sign-out the server never heard of is forgotten at a reload of the page,
  and the reset's "Your new password is saved" is never drawn - only a screen reader hears it
  (ARCHITECTURE, "Sessions" and "A code holds the way in"). What else a browser does differently is
  in ARCHITECTURE, "The browser version, December 2026".
- **Sign-up is open to anyone who has a build, or who finds the browser version,** unless it is
  closed for the time being ("The browser version", "Closing sign-up"). Both carry the project's
  address and publishable key, and usernames are first come: someone can take the username a
  relative is expected to choose, and the requests meant for the relative reach them instead. And
  no name is kept back: "Night Courier Team", or the username `admin`, is anyone's to take, to pass
  for the operator. Reports are the remedy until there is a list of reserved names.
- **Two friends with the same display name look alike** on compose and in the letters, which show
  the username only where there is no name; a friend can take another's name to pass for them
  (ARCHITECTURE, "Compose").
- **Anyone can use up the project's emails for the hour** by asking again and again for codes for
  addresses they know. New couriers then get no code to confirm or reset with until the hour is
  over. A CAPTCHA in front of the auth server would stop it.
- **No password can be changed while signed in.** The way is to sign out and use "I forgot my
  password", which needs an email or, until there is one, a code made by hand ("A forgotten
  password, while there is no email").
- ~~**Two checks of the hosted project are still to be added.**~~ Solved: step 4 of "Setting up the
  hosted project" has them. On 26 December 2026 pg_graphql was not installed - enabled, it would
  offer the same tables and functions, under the same grants, by another way - and the publication
  `supabase_realtime` held no table; the app uses no Realtime.
- **The hosted project does not write the sign-in log yet.** Supabase makes new projects with the
  auth server's audit log kept out of the database, which `config.toml` cannot say, `config diff`
  does not show, and Supabase's API leaves as it is when asked to change it (seen on 26 December
  2026). The operator switches it on in the dashboard ("Setting up the hosted project", step 2).
  Until then `auth.audit_log_entries` stays empty: nothing is kept that the privacy policy does not
  name, but after a threat there are only the sessions to give to the police.
- **Correcting an account's email by hand leaves the old address behind,** in the details the auth
  server keeps from sign-up, and so in every access token the account is given
  (`docs/store/gdpr-records.md`, L12).
- **A city deleted by hand** takes the city from the couriers who live there, and a move away from
  it that was still settling counts at once. The database refuses it only while a letter has flown
  from or to the city. Do not delete cities by hand.
- **Turning email confirmation off again,** once it is on, would let a sign-up for the address of an
  account still waiting for its code into that account, its username and name with it, as it does
  today for an account made by hand and left unconfirmed ("Before a second person can sign up").
- ~~**The concurrency test cannot run in this harness.**~~ Solved in Phase 7:
  `concurrency.pg.test.mjs` runs the races against a real Postgres, which CI provides as a
  service container.
- ~~**The migrations must be pushed to the hosted project.**~~ Done on 26 December 2026, all 27
  ("Setting up the hosted project", step 3). The same goes for every migration after them: until it
  is on the project, an app that relies on it signs in and then fails on the screens that need it.

### The shortest path to friends using it

1. ~~Create the Supabase project in Zurich, link it, push config and migrations.~~ Done on 26
   December 2026, but for the emails' texts, which wait for custom SMTP, and tried there with test
   accounts the same day. **Still open in "Setting up the hosted project", and due before the first
   friend has an account:** the operator's decision about pausing (step 1), the switch for the
   sign-in log (step 2), and the app's settings in the build that friends get (step 5).
2. Start Apple enrolment. _(long lead time, gates TestFlight)_
3. ~~Phases 3–9 — the product itself, ending with messages that actually arrive.~~ Done, with Phase
   11, and tried on the hosted project ("Setting up the hosted project", step 6).
4. Custom SMTP, then email confirmation on ("Before a second person can sign up: custom SMTP").
   The provider is Resend, where the operator has an account; it still needs a domain of the
   operator's own. Password reset and confirmation are built: both work by a code from the email,
   typed into the app. The codes' settings are on the project (step 1); the emails' texts go there
   once it has custom SMTP. **Put off by the operator on 26 December 2026:** no domain for now, and
   the free github.io address cannot stand in for one, since nobody but GitHub can set its DNS
   records. Until there is a domain, email confirmation stays off, as `supabase/config.toml` has it,
   and no email of the project's holds a code: they are Supabase's own, two an hour, with a link. By
   Supabase's documentation they reach only the members of the Supabase organization; do not count
   on that ("Before a second person can sign up"). So friends can sign up meanwhile, but "I forgot
   my password" promises them a code that does not come. Tell them three things before they sign up:
   to type their address with care, since nobody checks it; to write to the operator if they forget
   their password, who can make them a code ("A forgotten password, while there is no email"); and
   to open no link, should an email with one come. Custom SMTP and confirmation come before anyone
   outside that circle signs up. The first of those is Apple's reviewer, who may make an account
   (step 8) - or, with the browser version, whoever finds it while sign-up is open.
5. ~~Phase 10 push.~~ Dropped.
6. ~~Phase 13a, which App Review will check.~~ Done, and so is Phase 12. Phases 13 and 14 remain.
7. Privacy policy and support page on the GitHub Pages site. Live since 10 November 2026, built with
   `LAUNCH_STATE=before-launch` until just before anyone but the operator gets an account. **Still
   to do** then, and not before: rebuild them with `LAUNCH_STATE=live`, `DPA_SINCE=2026-11-25` and a
   new `EFFECTIVE_DATE` ("Where the web pages live" lists what has to be true by then). The DPA
   needs no step of its own: it is part of Supabase's Terms of Service, and 25 November 2026 is
   the day it was seen in force, as `docs/store/gdpr-records.md`, 5.1, records. The rest of group
   C (the store answers in `docs/store/`) goes in when the accounts exist.
8. `eas.json`, first build, TestFlight, invite the circle. The first build for testers outside the
   operator's own App Store Connect team goes through Beta App Review, so step 4 comes before it.
   Sign-up has to be open by then, if it was closed for the browser version ("Closing sign-up, and
   opening it again"): the demo accounts, the reviewer and the circle all sign up in the app.

---

## The two findings that change the plan

### 1. The GDPR household exemption does not cover you

_Written when the operator was assumed to live in Germany. The operator lives in Switzerland, as a
private individual (recorded 5 November 2026), so the Swiss Federal Act on Data Protection (FADP,
in German DSG; the revised Act, in force since 1 September 2023) applies to the operator, and the
GDPR applies to the data of people in the EU and the EEA, because the app is offered to them (Art.
3(2)(a) GDPR). The reasoning below still holds for them. The FADP has its own exclusion for data a
natural person processes exclusively for personal use (Art. 2(2)(a) FADP); whether it could cover a
server that carries other people's letters is **to check**, though the same reasoning makes it
unlikely._

It is tempting to assume that a private app for friends falls under Art. 2(2)(c) DSGVO —
processing "by a natural person in the course of a purely personal or household activity".

It does not. Recital 18, third sentence: _"However, this Regulation applies to controllers or
processors which provide the means for processing personal data for such personal or household
activities."_ Operating the server your friends message through is exactly that. The exemption
is gone the day a second household uses the app, and the CJEU reads it narrowly (_Ryneš_
C-212/13, _Lindqvist_ C-101/01).

Practical consequence: a privacy policy, a real hard-delete, data minimisation and hosting in a
jurisdiction with an adequate level of protection are obligations, not polish. (The project is in
Zurich: in the operator's own country, and for people in the EU covered by the EU's adequacy
decision for Switzerland — see `ARCHITECTURE.md`.) Most of this is already in the build plan; it
now has a reason attached.

**Impressum, separately (written for an operator in Germany):** under German law there would be **no Impressum obligation**. § 5 DDG (successor
to § 5 TMG since 14 May 2024) applies to _geschäftsmäßige_ digital services. A free app handed
to friends, with no ads, no donations and no affiliate links, is outside it. Profit intent is not
the test — sustained commercial offering is — but a family app is not that. **To check:** this
was written for an operator in Germany. Whether German law reaches an operator in Switzerland at
all, and whether a comparable Swiss rule applies (Art. 3(1)(s) of the Unfair Competition Act, UWG,
concerns offering goods, works or services in e-commerce), is a question for advice. The privacy
policy names the operator and the postal address anyway.

### 2. A chat app is a user-generated-content app, and Apple Guideline 1.2 applies

This is a gap in the current 17-phase plan and it is a submission blocker, not a nice-to-have.
Guideline 1.2 requires apps with user-generated content to include, verbatim:

- a method for **filtering objectionable material**
- a mechanism to **report** offensive content, and timely responses
- the ability to **block** abusive users
- **published contact information**

Enforcement practice adds a EULA with a zero-tolerance clause for objectionable content. The
first external TestFlight build of each version goes through Beta App Review against the App
Review Guidelines, and 1.2 is exactly what reviewers check on a messaging app.

Night Courier's design helps here: it is meant for friends only, one-to-one, and friendship-gated,
so "block" largely already exists as "remove friend". (Meant for, not invite-only: sign-up is open
to anyone who has a build or finds the browser version, unless it is closed, and usernames are first
come - "Known gaps already logged".) But report, block-as-a-distinct-action and a contact route have
to be built. **A new phase is needed** — see the roadmap change below. _(Built: Phase 13a.)_

---

## Handling a report

Reports arrive in the `public.reports` table of the hosted project. Nothing announces them — there
is no push and no email — so **look at least once a day**: Apple expects "timely responses" to
reports, and a reviewer may file one to see what happens. If a day can be missed (holidays,
illness), set up an alert: a Database Webhook on inserts into `public.reports` (Dashboard →
Database → Webhooks) calling an Edge Function that emails you through the SMTP provider below. The
destination address goes in the function's secrets, never in this repository. Keep the email
content-free - "a new report is waiting", nothing more: the webhook hands the function the whole
row, letter text and note included, and an email with those would put them in a mailbox that keeps
them as long as you do, beyond the 180 days the privacy policy promises.

The SQL in this section is run as it stands here, in this order, on the test database by
`scripts/runbooks.test.mjs` with every `npm run verify` - all but the export of sign-in records,
which needs Supabase's real tables. Whoever changes a statement here changes what that test runs. On
26 December 2026 the whole of it was gone through on the hosted project as well, with test accounts.

**Where:** Supabase dashboard → Table Editor → schema `public` → `reports`. The open ones, oldest
first, in the SQL editor:

```sql
select created_at, reason, reported_username, reported_display_name, letter_body, note,
       id, reported_id, reporter_id
from public.reports
where resolved_at is null
order by created_at;
```

Each row says who was reported (`reported_id`, plus the username and display name as they were),
why, the reporter's note, and for a reported letter its full text (`letter_body`). The reporter is
`reporter_id`; the person reported is not told who that was, unless the law requires it, so do not
tell them — and remember
that a letter has one reader, so acting on a letter can tell its sender who reported it anyway.
`id` is the report's own, for the last step below.

Identify people by `reported_id`, not by the username. When `reported_id` is null the account has
been deleted, and its username is free: it may belong to someone else by now.

The steps below write to one or the other of the two people. Their addresses are on their
accounts, and nowhere in the report:

```sql
select id, email, banned_until from auth.users
where id in ('<reported_id>', '<reporter_id>');
```

Keep the two apart: a warning goes to the address beside `reported_id`, the email after a threat
to the one beside `reporter_id`. An email that reaches the wrong one of them tells the person
reported who reported them. `banned_until` shows whether an account is already suspended or
removed.

**What to do**, by how serious it is:

- **Nothing breaks the rules** — mark it resolved.
- **Somewhere in between** — the reporter has usually blocked them already (the report screen does
  that by default). A warning goes by email to the address on their account, from the contact
  mailbox, saying why.
- **Serious, or repeated** — remove the account:

  ```sql
  select private.remove_account('<reported_id>');
  ```

  That deletes their profile, and with it their bats, friendships, blocks and every letter they
  sent or received, on both sides; the reports about them stay, without their id. Their sign-in
  stays behind, banned for two years from the removal (`private.ban_period()`), so that the same
  email cannot simply sign up again, and the daily tidy-up deletes it when the ban runs out. The
  privacy policy says exactly this, so do not ban for longer by hand.

  Where there is nothing to remove, it says so and changes nothing: `there is no account <id>`
  for an account that is gone - deleted by its owner while you were deciding, say - and
  `account <id> has already been removed: the ban on its sign-in ends <time>` for one removed
  before. An app still signed in to a removed account says on its roost and its profile that the
  account no longer exists, and on Letters and Friends that it has been suspended, each time with
  Sign out and Contact; signing in to it again is answered as for a suspended one (below).

  To delete an account without a ban instead - at its owner's request, a child's account, an
  address that was not the person's to sign up with - there is
  `select private.delete_account('<id>');`, with the steps around it in
  `docs/store/gdpr-records.md`, 5.4. It frees the email address at once. Use the dashboard's
  button (Authentication → Users → Delete user) for neither: it deletes with one statement that
  reaches the account's rows in a different order from everything else here, so that a letter
  landing at that moment makes one of the two fail, and it writes an entry of its own into the
  sign-in log, with the person's id and email address.

- **A threat** — stop the account at once, but delete nothing yet: removing it takes every letter
  between the two of them with it, and the report keeps only the one reported.

  ```sql
  update auth.users set banned_until = now() + private.ban_period() where id = '<reported_id>';
  ```

  The database refuses their app at once: every request but a read of their own profile, the bare
  rows of their friendships and the list of cities, for as long as its sign-in lasts - an hour at
  most. Saving a name or a city is refused, and so is deleting the account, so nothing goes before
  you have decided. The app says so once on each screen that is refused - "This account has been
  suspended. To ask why, write to the person who runs Night Courier." - with Sign out and Contact
  in place of Try again. When it next renews its sign-in, within the hour while it is open, the
  auth server refuses: the app signs out, and the welcome screen says the same, once. Signing in
  again is answered as a wrong password is, with "That email and password do not match an account.",
  and a code after "I forgot my password" as a wrong code is, so that nobody who only types the
  address learns that it has an account, or what became of it: the auth server looks for the ban
  before it looks at either, and answers any password and any code alike. So someone who writes that
  their password has stopped working, or that no code works, may be suspended, or removed: the first
  query of `docs/store/gdpr-records.md`, 5.4, finds a sign-in by its address, with its
  `banned_until`. The app does not tell them, so you have to.

  Nothing changes for their friends. They can still write to the account - refusing their letters
  would tell them of the suspension - and letters it sent that are still in the air land as usual.

  This is a suspension: the account still exists, with its profile and letters, and the two years
  the privacy policy names count from the removal, which sets the ban afresh.

  Then write to the reporter, at the address on their account, from the contact mailbox. The email
  has to say two things:
  - that the account is suspended and will be removed in a week, and that every letter between the
    two of them goes with it, so they may want copies (screenshots) of their letters first;
  - **how to get at the letters.** Reporting blocks by default, and a block hides every letter from
    that courier, the reported one too: a reporter who opens the app to take screenshots finds
    nothing there. So tell them to unblock first - Your profile → Blocked couriers → Unblock, and
    the letters are back under Letters - and that they can block again afterwards, from one of
    the letters (open it → Block). Unblocking does not make the two friends again, so no new
    letter can reach them. Without this step the week is of no use to them. (Tried on the test
    database: after the default report and the suspension the reporter's inbox is empty and both
    letters are refused; after Unblock both are back.)

  If the police are to have the report, export it now, together with the account's sign-in
  records - the privacy policy says these may go with it:

  ```sql
  select created_at, payload ->> 'action' as action, ip_address
  from auth.audit_log_entries where payload ->> 'actor_id' = '<reported_id>' order by created_at;
  select created_at, refreshed_at, ip, user_agent from auth.sessions where user_id = '<reported_id>';
  ```

  The first query finds nothing from before the sign-in log was switched on ("Setting up the hosted
  project", step 2). Until then there are only the sessions. Supabase's own logs (the dashboard's
  "Logs") have the last day's sign-ins too, but they are not among what the privacy policy (3.7)
  says may go to the police.

  When the week is up, `select private.remove_account('<reported_id>');` as above. Delete your own
  exported copy once the police have theirs.

  If the threat proves unfounded within the week - a joke between friends, the wrong account -
  lift the suspension instead, and tell the reporter, who has been told the account would go:

  ```sql
  update auth.users set banned_until = null where id = '<reported_id>';
  ```

  The account can sign in again at once, and an app still signed in to it is served again at
  once, with everything it had: nothing was deleted. Only do this to an account that still has its
  profile. One that `private.remove_account` has removed has nothing left to come back to, and
  its ban is what the privacy policy promises (the query under "Sperren nach spätestens zwei
  Jahren beenden" in `docs/store/gdpr-records.md`, 5.6, lists the suspended accounts that still
  have a profile).

Then record the outcome, so the report leaves the queue:

```sql
update public.reports
set resolved_at = now(), resolution = 'account removed'   -- or 'no action', 'warned', ...
where id = '<report id>';
```

Reports delete themselves 180 days after they were made (an hourly pg_cron job). If one is needed
for longer — handed to the police, say — export it, hand it over, and delete your own copy; the
privacy policy has to name the police as a possible recipient.

---

## A forgotten password, while there is no email

Until the hosted project has custom SMTP, "I forgot my password" says that a code is on its way, and
none comes ("Before a second person can sign up: custom SMTP"). The screen then says to write to the
person who runs Night Courier, in a build with a contact address. The account and its letters are
not lost for that: the operator can make a code by hand, and the app takes it as it takes one from
an email.

1. **Make sure who is asking:** an email from the account's own address, or a call from someone you
   know. Otherwise ask for one of the two (`docs/store/gdpr-records.md`, 5.3, step 2). Whoever gets
   the code gets the account.
2. **Make the code,** with the account's address in place of `<email address>`, in the dashboard's
   SQL editor. Do it yourself, not through a session: by the privacy policy (sections 4 and 13),
   only you and Supabase see an address and have access to the database.

   ```sql
   with new_code as (
     select lpad((('x' || right(gen_random_uuid()::text, 12))::bit(48)::bigint % 100000000)::text, 8, '0')
              as code
   )
   update auth.users u
   set recovery_token = encode(sha224(convert_to(u.email || new_code.code, 'UTF8')), 'hex'),
       recovery_sent_at = now() + interval '1 day'
   from new_code
   where lower(u.email) = lower('<email address>')
   returning u.email, u.banned_until, new_code.code;
   ```

   It returns one row, with the code. No row means that no account has this address; perhaps it was
   typed differently at sign-up, which their username shows:
   `select u.email from auth.users u join public.profiles p on p.id = u.id where p.username = '<username>'`.
   They then type it in the app as it stands there. A `banned_until` that is still to come means
   that the account is suspended or removed ("Handling a report"): the code lets nobody in, and the
   app says only that it did not work. Tell them that the account has been suspended instead of
   sending the code.

3. **Give them the code** so that nobody else reads it: on the telephone, or in a new email to the
   account's address - not as an answer to theirs, which a forged one can send elsewhere.
4. **In the app** they tap "I forgot my password", enter the address, tap "Send the code", and type
   the code with a new password. No email comes, not at "Send the code again" either, whatever the
   app says there: the code you gave them still works. If an email with a link does come, they leave
   the link alone ("Known gaps already logged").

The code works once, and has to be used within a day. That is what the date a day ahead is for:
until then the auth server refuses to send an email of its own at "Send the code", which the app
takes for sent, and the code stays the one you made. After that it sends one, whose code takes the
place of yours. An unused code that nothing has replaced would work for a second day, though: by its
source, the auth server counts a code's day from the date the statement sets. So to end one that
went astray, do not wait: run the statement again, which makes a new code and ends the one before.
The database keeps no code, only a hash of it. The dashboard's SQL editor may keep the statement,
though, with the address in it: delete it there afterwards.

Use neither the dashboard's own button for a password recovery, which sends Supabase's email with a
link, nor a password you make up for them: whoever knows it could sign in.

Tried on the project on 26 December 2026, with the app, also for a suspended account and with a code
that was too old. The statement writes what the auth server (v2.200.0 there) compares a code with:
the SHA-224 of address and code, in `auth.users.recovery_token`. Its source has a switch, off by
itself, for reading `auth.one_time_tokens` instead: should the app ever refuse such a code, look
there first and correct this section. Once custom SMTP is set up the codes come by email, and this
is left for people whose emails do not arrive.

---

## Setting up the hosted project

What a session with access does, so the steps do not depend on anyone remembering them. It needs:

- a Supabase personal access token (dashboard → Account → Access Tokens), never pasted into a
  chat. It is stored in the cloud environment, either as `SUPABASE_ACCESS_TOKEN` or, as on 26
  December 2026, as a network secret for `api.supabase.com`, for which a session can show a form of
  its own. The proxy then puts the token into every request and the session never sees it. The CLI
  still asks for a token of the right shape, so each command below gets a made-up one in front, as
  `SUPABASE_ACCESS_TOKEN`: `sbp_` and forty zeros. (Not written out here, because GitHub takes it
  for a real one and refuses the push.) What a token may do is chosen when it is made; a call it
  may not make is answered `Forbidden`. Revoke the token afterwards.
- network access to `api.supabase.com`, which every command talks to (a network secret for it
  allows it by itself), and to `<ref>.supabase.co`, the project itself, for the check in step 2
  and for the app.
- for `db push` in step 3, a connection to the project's Postgres: port 5432, which is not HTTPS
  and which many cloud environments do not let out. Step 3 says what to do then. It also needs
  the database password, which step 1 makes and keeps in a file on the machine it runs on until
  step 3 is done.

Every command below names version 3.2.0 of the Supabase CLI. `npx supabase` alone runs whatever is
newest that day, and versions differ in what the same words do (`scripts/supabase-cli.mjs` has the
short story). Three things about this version that the steps rely on:

- A command changes the hosted project only when it is given `--yes`. Without it the command asks;
  where nobody can answer it stops with `Confirmation required` and changes nothing. The steps
  carry `--yes` where a change is the point of the step, and only there.
- `db push`, `db query` and `migration list` go to the **local** stack unless they are given
  `--remote`, even in a linked directory. Each command prints where it is going before it does
  anything: `Target: project night-courier (<ref>)` is right, `Target: local stack` is not.
- Run by a session, the CLI answers in JSON; the checks below quote the fields to look for.
  `--output-format json` asks for that form whoever runs it.

And one thing about the session that runs them: it gives each command a shell of its own, so
nothing that one command sets - a variable, an `export` - is there for the next. No step below
relies on it. What a later step needs from an earlier one is kept in three places: the project's
`<ref>` in the output of step 1's check, the database password in a file, and the link to the
project in `supabase/.temp`, which step 2's `link` writes and git ignores. So a session in a new
checkout, whichever step it comes for, first runs
`npx supabase@3.2.0 projects list --output-format json` for the `<ref>` and then
`npx supabase@3.2.0 link --project-ref <ref>`. Without the link, `projects api-keys` and every
`config` and `--remote` command on this page stop with `Cannot find project ref`. The copy in
`/tmp/night-courier-push` is gone then, too: the second command of step 2 makes it.

The commands were tried on 17 November 2026 - those that keep the database password in a file,
and step 2's with the emails' codes and templates, on 21 November - with exactly this version:
against a stand-in for Supabase's API, against scratch Postgres databases, and, read-only, against
the local stack. No hosted project existed then. **On 26 December 2026 the project was set up**
from a session that only HTTPS gets out of, and each step below says what that showed. What it
could not show is still marked **not yet tried on a real project**; go slowly there, and correct
this page when you know more.

The project's `<ref>` is not written here: `projects list` shows it (step 1's check). It is no
secret - every build of the app carries it, and anyone can read it in the browser version - but this
repository has no need to name it.

1. **Create the project:** name `night-courier`, region **`eu-central-2` (Zurich)**, free plan, in
   the operator's organisation, with a generated database password that is written neither into
   the repository nor into a chat.

   **Done on 26 December 2026,** by the operator in the dashboard, because the token the session
   had then could not create a project (`Forbidden`). `projects list` showed the name, the region
   and `ACTIVE_HEALTHY`. No session has seen the database password, and none has needed it.

   **Still to decide, by the operator:** what to do about Supabase pausing a free project that
   nobody uses. "Traps to diarise" has what its documentation says, what a pause would do to this
   app, and the three options. It is not for a session to settle.

   What follows is for the day a project has to be made afresh.

   From a session, the password goes into a file in the home directory that only this user can
   read:

   ```bash
   npx supabase@3.2.0 orgs list
   [ -s ~/.night-courier-db-password ] ||
     (umask 077 && node -p "require('crypto').randomBytes(24).toString('hex')" > ~/.night-courier-db-password)
   [ -s ~/.night-courier-db-password ] &&
     npx supabase@3.2.0 projects create night-courier --org-id <org> --region eu-central-2 \
       --db-password "$(cat ~/.night-courier-db-password)" --yes
   ```

   A file, because a variable does not last from one command to the next: this step used to
   `export` the password for step 3, and in a session step 3 would never have seen it. The second
   command makes a password only where the file has none. Once the project exists the file is the
   only copy of its password, and a second one made over it would leave step 3 with the wrong one.
   The third does nothing while the file is empty. (The CLI would not go on without a password
   either: given an empty one where nobody can be asked, it stops with
   `non-interactive mode requires the following to be set: --db-password` and creates nothing.)

   Nobody has seen this password and nobody needs to: do not print the file. Nothing uses it but
   `db push` in step 3 - the app never does - and step 3 deletes the file when the migrations are
   in. A database password that is wanted later - by the operator, for the password manager
   (`docs/store/gdpr-records.md`, 5.2), or by a later session with a new migration to push (step
   3, "Later, or on another machine") - is a new one, set in the dashboard (Project Settings →
   Database; **to check** where exactly).

   **Check:** `npx supabase@3.2.0 projects list --output-format json` shows a project named
   `night-courier` with `"region":"eu-central-2"` and, a minute or two after it was created,
   `"status":"ACTIVE_HEALTHY"`. Its `"ref"` is the `<ref>` of every later step. The region cannot be
   changed afterwards: if it is not `eu-central-2`, stop here and say so. And
   `wc -c < ~/.night-courier-db-password` says 49: the password's 48 characters and a line end.

2. **Link and push the auth settings:**

   **Done on 26 December 2026,** but for the emails' texts, which wait for custom SMTP, and the
   switch for the sign-in log (both below).

   ```bash
   npx supabase@3.2.0 link --project-ref <ref>
   mkdir -p /tmp/night-courier-push/supabase &&
     cp -r supabase/.temp /tmp/night-courier-push/supabase/ &&
     awk '/^\[/ { skip = /^\[auth\.email\.template\./ } !skip' supabase/config.toml \
       > /tmp/night-courier-push/supabase/config.toml
   npx supabase@3.2.0 config diff --workdir /tmp/night-courier-push
   npx supabase@3.2.0 config push --yes --workdir /tmp/night-courier-push
   ```

   `link` must answer with `"project_ref":"<ref>"`; from then on every command run in this checkout
   names this project as its target.

   **Why a copy.** The second command copies the settings without the subjects and texts of the six
   emails, and the copy is what goes to the project. Since 3 June 2026 Supabase does not let a new
   project on the free plan change the emails its own service sends
   ([changelog](https://supabase.com/changelog/46599-changes-to-email-template-customisation-on-free-tier)),
   and it refuses the whole push that tries. On 26 December 2026 the file as it stands was answered
   with status 400, `Email template modification is not available for free tier projects`, and not
   one setting arrived. The texts follow as soon as the project has custom SMTP: "Before a second
   person can sign up", step 2. Until then its emails carry Supabase's own words and a link, and
   whom they reach is not certain (the same section).

   `config diff` changes nothing; read it. For the copy it listed six settings as `update`: the
   address a link in an email returns to and the list of further ones (`site_url` and
   `additional_redirect_urls`; the next paragraph), the minimum password length, a recent sign-in
   before a password is changed, **email confirmation off** - until custom SMTP exists, no email of
   the project's holds a code, so with confirmation on a friend's sign-up would never complete (see
   "Before a second person can sign up" below) - and how long a code is good for: a day
   (`otp_expiry`, 86400 seconds where the project's own is an hour). Its eight digits (`otp_length`)
   the project had by itself.

   **Where a link leads.** The link in Supabase's own emails signs in whoever opens it, and ends at
   `site_url`, with the sign-in after the `#`. That address is the help page,
   `https://vnznznznz.github.io/night-courier/`: it runs no script, and what stands after a `#` is
   not sent to its server. The list of further addresses is empty. No app's scheme belongs in
   either: with `nightcourier://`, which both held until the evening of 26 December 2026, the
   sign-in went to whichever app on the phone answered to it. "Known gaps already logged" says what
   is left until the app's own emails, which have no link, are on the project.

   Settings it lists as `remote_only` are ones the file does not declare; the push leaves them
   alone. Two of the seven matter here. `max_frequency` is the minute the project waits between two
   emails to one address: leave it, because the app waits as long itself before it offers a new
   code (`RESEND_WAIT_SECONDS` in `src/features/auth/use-resend-wait.ts`), and should one ever
   change, change both. `sms.enable_confirmations`, which "Before a second person can sign up",
   step 4, asks for, this project has on by itself. The auth server can also send notices of its
   own, of a changed password or address among others (`[auth.email.notification]` in this CLI's
   config); the file turns none of them on, and the project had all seven off (read through the API
   on 26 December 2026). Should one ever be turned on, give it a template of the app's too, without
   a link.

   **One switch is left to the operator, in the dashboard:** Authentication → Audit Logs → "Write
   audit logs to the database", on. It is the sign-in log that the privacy policy (3.9) describes,
   that the tidy-up clears after 30 days, and that "A threat" exports for the police. A new project
   has it off. `config.toml` has no word for it, `config diff` does not list it, and Supabase's API
   answers a request to change it with 200 and changes nothing. **Still to do.**

   **Check:** these settings decide whether a friend can sign up at all, and nothing in step 4
   looks at them. While sign-up is closed ("The browser version", "Closing sign-up, and opening it
   again") they read otherwise: make the first two with the copy in `/tmp/night-courier-closed`, and
   expect `"disable_signup":true` from the project itself. With the copy named here the second is no
   check at all, but the push that opens it again.

   - `npx supabase@3.2.0 config diff --workdir /tmp/night-courier-push --output-format json` now ends
     in a line whose `"counts"` has `"update":0` and `"local_only":0`. (Not `--exit-code`: that
     also counts the `remote_only` settings, which are meant to stay.) It did on 26 December 2026.
   - The same push once more must find nothing: `"service":"auth","status":"up_to_date"`, and the
     `"message"` `Nothing to push: the project already matches the declared properties.` It did.
     (Once the project has custom SMTP, this check and the one above go without `--workdir`: from
     then on it is the whole file that is pushed.)
   - The switch for the sign-in log: after any sign-in,
     `npx supabase@3.2.0 db query --remote --read-only "select count(*) from auth.audit_log_entries"`
     is more than 0.
   - The project itself says so, whatever the CLI believes:

     ```bash
     curl -s "https://<ref>.supabase.co/auth/v1/settings" -H "apikey: <publishable key>"
     ```

     must contain `"mailer_autoconfirm":true` and `"disable_signup":false`, and did on 26
     December 2026. On a project the push did not reach, `mailer_autoconfirm` is `false`. The key is
     in `npx supabase@3.2.0 projects api-keys --output-format json`: the entry whose `"type"` is
     `"publishable"` (it starts `sb_publishable_`), or else the legacy one named `anon`. Never use
     `--reveal`, and never the `secret` or `service_role` entries.

   - And where a link leads, asked with one that is not real:

     ```bash
     curl -s -o /dev/null -w '%{redirect_url}\n' \
       "https://<ref>.supabase.co/auth/v1/verify?token=none&type=recovery&redirect_to=nightcourier://"
     ```

     must print an address that begins with `https://vnznznznz.github.io/night-courier/#error`,
     although the question asks for the app. It did on 26 December 2026, a quarter of a minute after
     the push; right after it the old address was still there.

   The project took the day a code is good for: its settings, read back through the API, say
   `"mailer_otp_exp":86400`. Supabase's security advisor (dashboard → Advisors) warns that it is
   longer than an hour; the day is meant (`supabase/config.toml` says why). Should it ever have to
   change, change these in one change: `otp_expiry` in `supabase/config.toml`; the words "It works
   for a day" in each template under `supabase/templates` (in `confirmation.html` they run over two
   lines); `src/tests/email-codes.test.ts`, which holds the two to each other; `A_DAY_MS` in
   `src/features/auth/unfinished.ts`, as long as a reset's code lives, and its test; and the code's
   life of a day wherever the privacy policy (section 3.10, both languages), the help page
   (`docs/store/support-page.md`, both languages), `docs/store/gdpr-records.md` (V10),
   `README.md`, `docs/ARCHITECTURE.md` and this page give it. Then rebuild the pages with a new
   `EFFECTIVE_DATE` ("Where the web pages live").

3. **Apply the migrations:**

   **Done on 26 December 2026,** all 27, up to `20261121180000_tidy_up_ages.sql`, by the way round
   through HTTPS ("Where no Postgres connection gets out", below). Where a connection does get out:

   ```bash
   [ -s ~/.night-courier-db-password ] &&
     SUPABASE_DB_PASSWORD="$(cat ~/.night-courier-db-password)" \
       npx supabase@3.2.0 db push --remote --dry-run --debug
   [ -s ~/.night-courier-db-password ] &&
     SUPABASE_DB_PASSWORD="$(cat ~/.night-courier-db-password)" \
       npx supabase@3.2.0 db push --remote --yes
   ```

   `db push` opens a connection to the project's Postgres and needs the database password for
   it. Each command is handed the one from step 1, for itself alone. A command here that ends at
   once and prints nothing found no file: this is not the machine that created the project, or
   the file has been deleted. Do not take its first two lines off to get past that; see "Later,
   or on another machine" below.

   The dry run changes nothing. It must print `Target: project night-courier (<ref>)`, then
   `Using database password from SUPABASE_DB_PASSWORD (environment)...` - that line is what
   `--debug` is there for - and then every file in `supabase/migrations` under "Would push these
   migrations". The second command applies them in order and records each one in
   `supabase_migrations.schema_migrations`, so that a later push sends only what is new. It never
   runs `supabase/seed.sql`, which is for the local stack only: do not add `--include-seed`, and
   never aim a `db reset` at this project.

   `20261121160000_confirmation_clears_password.sql`, the last file but one as this is written,
   puts a trigger on `auth.users`; the last, `20261121180000_tidy_up_ages.sql`, changes only the
   ages the tidy-up counts. As an address that was emailed a code to confirm it is confirmed, the
   account's password goes, in the same statement: whoever signed up first chose it, and that may
   have been anyone who typed the address. From then on no password signs in until one is set with
   the session the code brought, and the app sets one at once - the password typed at sign-up, the
   one typed at sign-in, or the new one of a reset. While confirmation is off the trigger changes
   nothing: the auth server confirms each new account as it makes it, emails no code, and the
   password stays. What it means for an account confirmed by hand is under "Before a second
   person can sign up".

   **Without a password `db push` does not stop.** It asks Supabase's API for a database role of
   its own, good for a short time, and connects as that - the dry run too, and just the same
   when `SUPABASE_DB_PASSWORD` is set but empty. Under `--debug` the line then reads
   `No database password found; using a temporary login role...`. That is what these two
   commands would have done in a session while step 1 kept the password in a variable. It may
   well work, but it is **not yet tried on a real project**, and against the stand-in the dry run
   asked for the role and then tried to connect eight times, for two and a half minutes, before it
   gave up. It is not a way to arrive on by accident: if the dry run prints that line, stop it and
   find out why the password was not read.

   **Check:** the dry run once more, now answering in JSON:

   ```bash
   [ -s ~/.night-courier-db-password ] &&
     SUPABASE_DB_PASSWORD="$(cat ~/.night-courier-db-password)" \
       npx supabase@3.2.0 db push --remote --dry-run --output-format json
   ```

   It ends in `"upToDate":true` with `"target":{"kind":"linked","project_ref":"<ref>"` in the same
   line. `"kind":"local"` means the check looked at the wrong database.

   **Later, or on another machine** - a later session, with a new migration to push - the file is
   not there, and the password that was in it cannot be had back. There are three ways. From a
   session that only HTTPS gets out of, as on 26 December 2026, take the second: all 27 files went
   in that way. The first and the third need a connection to port 5432; where one gets out, the
   first is the one to prefer:
   - The operator sets a new database password in the dashboard (Project Settings → Database;
     **to check** where exactly) and stores it for the session as the environment variable
     `SUPABASE_DB_PASSWORD` of the cloud environment, the way the access token is stored and never
     in a chat. (Not as a network secret: those are added to HTTPS requests, and this is a
     Postgres connection.) Everyone who uses that environment can read the variable, so the
     operator takes it out again after the push. The CLI reads it itself, so the commands are then

     ```bash
     [ -n "$SUPABASE_DB_PASSWORD" ] && npx supabase@3.2.0 db push --remote --dry-run --debug
     [ -n "$SUPABASE_DB_PASSWORD" ] && npx supabase@3.2.0 db push --remote --yes
     ```

     with the same line to look for in the dry run.

   - The way round through HTTPS, below. It needs neither the password nor the connection.
   - The CLI's temporary role, knowingly: the two commands with nothing in front of them. The dry
     run is where it shows whether that works. **Not yet tried on a real project.**

   Whichever way it goes: a new migration is on the project before any build that relies on it
   reaches anyone.

   **Where no Postgres connection gets out.** `db push` connects to `db.<ref>.supabase.co` (IPv6
   only) or to the project's pooler (IPv4; `link` has saved its address in
   `supabase/.temp/pooler-url`), port 5432. If it fails with
   `IPv6 is not supported on your current network`, run `link` again; if it still cannot connect,
   the network lets only HTTPS out. `db query --remote` does not need the connection: it sends the
   SQL through Supabase's API. Send each file that way, in order, together with its line in the
   table where `db push` records what it applied, so that a later `db push` skips it:

   ```bash
   npx supabase@3.2.0 db query --remote --yes "create schema if not exists supabase_migrations" &&
     npx supabase@3.2.0 db query --remote --yes "create table if not exists supabase_migrations.schema_migrations (version text not null primary key, statements text[], name text)" &&
     for f in supabase/migrations/*.sql; do
       v="$(basename "$f" .sql)"
       { echo 'begin;' && cat "$f" &&
         printf "\ninsert into supabase_migrations.schema_migrations (version, name) values ('%s', '%s');\ncommit;\n" "${v%%_*}" "${v#*_}"; } > /tmp/night-courier-migration.sql
       npx supabase@3.2.0 db query --remote --yes --file /tmp/night-courier-migration.sql || break
     done
   ```

   Each file and its line are one transaction: a file that fails leaves neither behind (tried on
   the project, with a file made to fail). The loop stops there, and its own exit status does not
   say whether it did. Afterwards
   `npx supabase@3.2.0 db query --remote --read-only "select version from supabase_migrations.schema_migrations order by 1"`
   must list one version for every file in `supabase/migrations`. If some are missing, find out why
   the first missing file failed and carry on from that file. Do not start again from the top: the
   files are not written to run twice. For a migration added later, run the loop's inside for that
   one file.

   On 26 December 2026 the 27 files went in like this, each in a second or two, the city file (772
   KB) included. That day the same SQL was handed to the API with `curl`; the CLI's `--file` was
   tried on the project only with the file made to fail. The result was then compared with a
   database built from the same files for the tests: tables, columns, constraints, indexes,
   functions, triggers, policies, the rights of the app's two roles and every city were the same.

   **Last,** whichever way the migrations went in, once the check above or the version list has
   shown them all: delete the password file, if there is one. Nothing after this step needs it, and
   a database password belongs in the operator's password manager or nowhere
   (`docs/store/gdpr-records.md`, 5.2) - not on whatever machine ran the session.

   ```bash
   rm -f ~/.night-courier-db-password
   ```

4. **Check it,** through the same API (`--read-only` cannot change anything):

   ```bash
   npx supabase@3.2.0 db query --remote --read-only \
     "select jobname, schedule, command, active from cron.job order by jobname"
   npx supabase@3.2.0 db query --remote --read-only "select count(*) from public.cities"
   npx supabase@3.2.0 db query --remote --read-only \
     "select time_multiplier from private.flight_settings"
   ```

   The first must show three rows, all with `"active": true`: `deliver-due-messages` every minute
   (`* * * * *`, `select private.deliver_due_messages()`), `forget-old-reports` hourly
   (`17 * * * *`, `select private.forget_old_reports()`) and `tidy-up` daily (`43 4 * * *`,
   `select private.tidy_up()`). The second is 4,308 and the third is 1. All of it was so on 26
   December 2026.

   Two ways in that the app does not use must stay shut:

   ```bash
   npx supabase@3.2.0 db query --remote --read-only \
     "select (select count(*) from pg_extension where extname = 'pg_graphql') as pg_graphql,
             (select count(*) from pg_publication_tables where pubname = 'supabase_realtime') as realtime_tables"
   ```

   Both are 0, and were on 26 December 2026: pg_graphql is not installed, and Realtime has no table
   to send changes of.

   Then check that the tidy-up can do everything the privacy policy says it does. Whatever it is
   not allowed to touch, it skips without an error, and it returns what it skipped - so run it once
   by hand. It deletes what is due, so it needs `--yes`:

   ```bash
   npx supabase@3.2.0 db query --remote --yes "select private.tidy_up()"
   ```

   It must return an empty list, which this command prints as `"tidy_up": []` (psql prints the same
   empty list as `{}`), and did on 26 December 2026. Anything else names the step and the reason,
   such as `sign-in log: permission denied for table audit_log_entries`; until that is fixed, the
   policy's sections on sessions, the sign-in log and banned accounts are wrong: ask Supabase
   support, or change the policy. (Running it deletes nothing that the daily job would not.) A
   reason of `deadlock detected` is no missing right: that step met a request at that very moment,
   was undone on its own, and is done by the next run - run the command again.

   A day later (a new session links the project first, as in step 2), look at whether the jobs
   really ran:

   ```bash
   npx supabase@3.2.0 db query --remote --read-only "
     select j.jobname, d.status, d.return_message, d.start_time
     from cron.job j
     left join lateral (
       select * from cron.job_run_details d
       where d.jobid = j.jobid order by d.start_time desc nulls last limit 1
     ) d on true
     order by j.jobname"
   ```

   (`nulls last`, because a run that a restart cut off before it began has no `start_time`, and
   would otherwise come first; the tidy-up deletes such a row within about a week.) Each of the
   three must have a `status` of `succeeded` and a `start_time` within its schedule.
   For the tidy-up that says only that it ran: a step it left out is in what it returns, which the
   job shows to nobody, and in the Postgres log, as a warning that begins `the tidy-up left out:`.
   So run `select private.tidy_up()` by hand once more, with the command above: it must return the
   empty list again. (Done on 27 December 2026. The tidy-up had run by itself at 04:43 UTC that day,
   the delivery job every minute since the jobs were made (770 runs, none missing) and the hourly
   job at its hour, all `succeeded`; the log had no such warning, and the run by hand returned the
   empty list. On 26 December 2026 the tidy-up, run by hand over rows made old for it, had deleted
   what was due.)

5. **Configure the app:** the project URL, `https://<ref>.supabase.co`, and its publishable (anon)
   key - the one from the check in step 2 - go into `.env` as `EXPO_PUBLIC_SUPABASE_URL` and
   `EXPO_PUBLIC_SUPABASE_ANON_KEY` — never the service-role or secret key, which `src/lib/env.ts`
   refuses to start with. `.env` stays out of git. Add
   `EXPO_PUBLIC_CONTACT_URL=https://vnznznznz.github.io/night-courier/` and
   `EXPO_PUBLIC_PRIVACY_POLICY_URL=https://vnznznznz.github.io/night-courier/privacy-policy.de.html`,
   the pages on the GitHub Pages site (see "Where the web pages live", under "Before first
   submission"). The help page carries the contact address, so the app bundle needs none.

   **An EAS build needs all four values in its own environment** - the Supabase URL and key as
   much as the two links. `.env` is not in git, so EAS never receives it; the values go into the
   EAS project's environment variables (or `env` in the build profile, once `eas.json` exists). All
   four are public by design; none of them is a secret.

   **Check:** `node scripts/check-build-env.js --for-others` reads the files a build reads and must
   end with "These values are complete for a build that other people will use." The build checks
   again by itself: a production bundle (`npx expo export`, or the bundling step of an EAS build)
   without the Supabase URL and key, or with the placeholders of `.env.example`, stops with "Night
   Courier cannot be bundled with these values" (`metro.config.js`) instead of producing an app
   that fails on its first screen. **Not yet tried on EAS**, where it should show in the build log;
   tried with `npx expo export` for iOS, Android and the web, and on 26 December 2026 for the web
   with this project's address and key, for step 6. The browser version is built from the same four
   values ("The browser version" below).

6. **Try it:** sign up two accounts, choose cities (the same one for both: a letter then flies 20
   minutes, the shortest there is; leave `private.flight_settings` alone, which is for a development
   project), become friends, send a letter, watch it land; report it and check the row in
   `public.reports`. That the sign-ups go through shows that the triggers the migrations put on
   `auth.users` work for the auth server, whose role is not the one the migrations ran as.

   **Done on 26 December 2026,** in a browser build of the app and through the API, with test
   accounts that are deleted again, and on 27 December 2026 once more in the browser version at a
   phone's size, all but the suspension: everything in this step worked as it says. The letters
   flew their 20 minutes and landed without anyone's help; the report stood in the table with the
   letter's text and the note; the suspended account was refused at its next load, was signed out
   when it next renewed its sign-in, and worked again once the suspension was lifted; deleting the
   accounts in the app left nothing behind but the report. **Not yet tried on a phone.**

   Then suspend one of the two, with the statement under "A threat" ("Handling a report") and its
   id in place of `<reported_id>` (the first query of `docs/store/gdpr-records.md`, 5.4, finds it
   by the address), and see its app refuse its next load at once - pull down on its roost - with
   "This account has been suspended. To ask why, write to the person who runs Night Courier." Lift
   the suspension with the statement given there, and see the app work again. Only this shows that
   the database sees a suspension on the hosted project. It reads `auth.users` with the rights of
   the role the migrations ran as, which gets past that table's row security on the local stack;
   on a project where it did not, a suspension would go unseen, and nothing would say so.

   Then delete both test accounts, with Delete my account in each, and mark the test report as
   resolved with the last statement of "Handling a report" (`resolution = 'test'`): it outlives both
   accounts, and would stand among the open ones for 180 days.

---

## Recommended distribution: different mechanism per platform

Do not use the same approach on both stores. The economics and the failure modes differ.

|                    | iOS                                                                | Android                                  |
| ------------------ | ------------------------------------------------------------------ | ---------------------------------------- |
| **Path**           | TestFlight, external tester group, public link                     | Play Console, **internal testing** track |
| **Cost**           | 99 USD / year, forever (CHF 99 in Switzerland, **to check**)       | 25 USD once                              |
| **Testers**        | up to 10,000, invited by link — no Apple developer accounts needed | up to 100, by email address              |
| **Review**         | Beta App Review on the first build of each _version_               | none                                     |
| **Public listing** | none                                                               | none                                     |
| **Recurring cost** | **builds expire after 90 days**                                    | none                                     |

### Why TestFlight rather than an unlisted App Store app

An unlisted app is lower maintenance — a real App Store install with no expiry that keeps
working for years untouched. Two reasons it is not the default here:

1. **Privacy.** Apple's documentation states that if you do not distribute on the App Store in
   the EU, you are not acting as a trader under the DSA, and it names TestFlight-only
   distribution as non-qualifying. An unlisted app _is_ an EU App Store app, so it puts you in
   scope of the trader declaration. That is survivable — a genuine hobby app with no ads and no
   IAP is a legitimate **non-trader**, and declaring non-trader requires no contact details and
   publishes nothing, beyond EU users seeing a consumer-rights disclaimer that is meaningless
   for a free app. But TestFlight avoids the question entirely.
2. **It is a one-way door.** An app converted to unlisted cannot be returned to public
   distribution, and it must pass _full_ App Review, not Beta App Review.

Revisit this choice if the 90-day treadmill becomes intolerable.

### The 90-day expiry is the real ongoing cost

Every TestFlight build expires 90 days after upload. On expiry testers lose the app **and its
local data**. Keeping a family app alive for years means shipping a fresh build every quarter,
forever.

Mitigations, both worth doing on day one:

- Automate the upload (Fastlane or EAS Submit on a scheduled GitHub Action).
- Bump only the **build number**, keeping the version string fixed — a new build of an existing
  version does not re-enter Beta App Review.

### Things that look plausible and are not

- **Apple Developer Enterprise Program** — requires a legal entity with 100+ employees, a D-U-N-S
  number and a public website, and forbids distribution outside your own employees. Categorically
  ineligible.
- **Custom Apps / Apple Business Manager** — requires an organisation on both sides. Your family
  is not an ABM organisation.
- **Ad Hoc distribution** — provisioning profiles expire after one year and the app then refuses
  to launch until you re-sign and manually reinstall on all 50 devices, each of whose UDIDs you
  collected in advance.
- **Handing relatives an APK** — Android developer verification begins enforcement 30 Sept 2026
  in Brazil, Indonesia, Singapore and Thailand, with a global rollout planned from 2027. This path
  has a shelf life.

### Traps to diarise

Two of them take years to spring, the third a quiet week.

- **Google inactive-account closure.** Google marks accounts for closure that were created over
  a year ago and never submitted an app for review. Verify your contact email and phone in Play
  Console and sign in at least every 180 days. This is the only way the Android side breaks
  silently years from now.
- **Apple membership lapse.** If the yearly renewal fails, TestFlight builds stop working.
- **Supabase pauses a free project nobody uses.** What its documentation says, looked up on 26
  December 2026 through a web search, since the session cannot open supabase.com
  ([Project Pausing](https://supabase.com/docs/guides/platform/free-project-pausing),
  [FAQ](https://supabase.com/kb/faqs/platform/free-project-pausing)): a project with too little
  activity over seven days may be paused. How little is not published; "typically a few user
  requests to the database each day" are enough, and opening the project in the dashboard counts
  as well. Whether the delivery job counts, which runs inside the database every minute, is not
  said, so do not rely on it. The owner gets a warning by email about a week before, and a second
  email once the project is paused. A paused project can be restored from the dashboard for a
  year. (The 90 days this page used to name were the rule of 2024.)

  What a pause would mean for this app. Every request fails, so nobody can sign in, read or
  write. It should sign nobody out who is signed in: the app keeps its sign-in through any answer
  to a renewal that is neither a new session nor the auth server's word that the session is over
  (`src/lib/guarded-fetch.ts`). Nothing is lost, but nothing moves: the three scheduled jobs stop
  with the database. A letter that falls due in that time lands only once the project is
  restored - at the next run of the delivery job, or the first time its recipient opens the app.
  And everything the privacy policy says is deleted on time - sign-in records after 30 days,
  unused sessions after 90, reports after 180 - waits for as long as the pause lasts, and is
  caught up at the first run afterwards. A quiet week is not unlikely for slow letters among a
  handful of friends: one holiday is enough.

  The honest options:
  1. **Accept it.** See that Supabase's emails reach a mailbox that is read, open the project in
     the dashboard when the warning comes, restore it there if it was paused after all, and tell
     the friends that the app can be away for a day. Costs nothing; if the warning is missed, the
     app is down until someone notices.
  2. **Keep it awake from outside**, with a small request on a schedule - a GitHub Actions
     workflow, say, that calls the project's API once a day with the publishable key (the URL and
     that key are public by design). Cheap, but a workaround. The database lets nothing be read
     without a sign-in, so such a request is answered with a refusal: whether Supabase counts it,
     and puts up with it, is **to check**; what was found on 26 December 2026 does not say. And
     GitHub is said to switch off the scheduled workflows of a public repository that has seen no
     activity for 60 days (**to check**), which would only move the trap.
  3. **Pay.** A paid plan is not paused (Pro, 25 USD a month - **to check**). It would also change
     what the paperwork assumes about backups, how long logs are kept and how long a session may
     last (`docs/store/gdpr-records.md`, V8, V9 and L1), so the privacy policy would need another
     pass.

  And the free plan makes no backups by itself
  ([FAQ](https://supabase.com/kb/faqs/platform/free-plan-backups)): what is lost in the database is
  lost, unless someone has made a copy by hand.

  How to see a pause, whichever it is: `npx supabase@3.2.0 projects list --output-format json` gives
  the project's `"status"`. `ACTIVE_HEALTHY` is right; `INACTIVE` is what this CLI calls a paused
  project, and its `link` then stops with "project is paused" and sends you to the dashboard
  (read in the CLI's own messages, not tried). After a restore, run the checks of "Setting up the
  hosted project", step 4, again: the three jobs must still be there and active.

---

## The browser version

Night Courier as a page: `https://vnznznznz.github.io/night-courier/app/`. It is the same app, built
from the same code for a browser, so that the operator can try it on a phone, on the real project,
with no developer account and nothing to install. It lies beside the help page and the policy on the
GitHub Pages site, which costs nothing, since 27 December 2026. The apps meant for other people are
still the iOS and Android builds ("Recommended distribution").

The address is public: whoever has it can open the app and, while sign-up is open, make an account.
So it is for the operator alone until the points under "Before anyone else uses it" are settled, and
**sign-up has been closed since 2 January 2027**, when there were accounts to try it with.

**On an iPhone,** open the address in Safari, then Share → Add to Home Screen, and leave "Open as Web
App" on. From there it opens with an icon of its own and without the browser around it. Since iOS
26 Share is behind the three dots beside the address
([MacRumors](https://www.macrumors.com/how-to/save-safari-bookmark-web-app-iphone-home-screen/)).
(The app was tried at a phone's size in the engine Safari uses; **not yet seen on a phone.**)

What to expect of it:

- A letter needs two accounts that are friends, and flies for 20 minutes at least, even between two
  couriers in one city.
- Every browser has a sign-in of its own, and so has the version on an iPhone's home screen. (On
  Android the one on the home screen shares Chrome's.) That is how one person can be two couriers:
  one on the phone, the other on a computer.
- Safari deletes what a site has stored after seven days of use without a visit to it, the sign-in
  with it: sign in again. The version on an iPhone's home screen is left out of that.
- No email brings a code for a forgotten password yet, so keep the passwords somewhere ("A forgotten
  password, while there is no email").
- A letter half written is gone when the page is loaded again, which a phone does by itself with a
  page that was in the background for long.
- Without a connection it does not open at all.

### Building and publishing it

It needs the four values of "Setting up the hosted project", step 5, in `.env` or in front of the
command - the hosted project's address, and not that of a stack on this machine - and a checkout of
the site's repository beside this one:

```bash
git -C ../vnznznznz.github.io pull --ff-only
npm run build:web-app -- --out ../vnznznznz.github.io
git -C ../vnznznznz.github.io status --short
```

Build it from a commit whose tests passed and whose migrations are on the project. The second
command puts the app into `night-courier/app/` in place of the version that was there, and writes
the site's `404.html`; it stops with the reason when something is not as it should be, and then
nothing on the site has changed. The third must list nothing outside `night-courier/app/` but
`404.html` (and `.nojekyll`, the first time, if it was not there).

**The web pages belong to it.** The app's own Privacy policy button leads to the policy on the site,
not to the Markdown here. So whenever the texts of the policy or of the help page have changed since
the pages went up, rebuild them in the same go ("Where the web pages live" has the command, and the
`git log` that shows whether they have). The first time they had: the pages of 21 November 2026 knew
nothing of a browser version. The site's README says what is there and how it is built: see that it
still does. Then commit and push all of it in the site's repository; GitHub publishes within a
minute or two.

What is published has the project's address and its publishable key in it, as every build of the app
has. Both are public by design: they open nothing that the database's rules do not.

Two things guard the sign-in of everyone who uses it, and neither is in the code:

- Whoever can push to the site's repository can change the app, and so read what is typed into it. So
  the GitHub account needs two-factor sign-in, like the accounts in `docs/store/gdpr-records.md`,
  section 5.2.
- A script on any page at `https://vnznznznz.github.io` can read what the app stores in the browser,
  the sign-in included. So nothing else that runs a script is published there: not in the site's
  repository, and not as the Pages of another repository of the account, which would appear at the
  same address, in a folder of its name.

**Check that it arrived,** a few minutes after the push:

```bash
site=https://vnznznznz.github.io
ls ../vnznznznz.github.io/night-courier/app/_expo/static/js/web/
curl -fsS "$site/night-courier/app/" | grep -o 'web/entry-[0-9a-f]*\.js' | head -1
curl -s "$site/night-courier/app/letters/1" | grep -o 'web/entry-[0-9a-f]*\.js' | head -1
```

All three name the same file. The last is asked without `-f`: the address of a letter is no file,
GitHub answers it with the site's 404 page and the status 404, and below `night-courier/app/` that
page is the app. If it names another file, the old `404.html` is still there, and a screen loaded
again says that the app could not be loaded. If it names none, there is no `404.html`, and such a
screen shows GitHub's own "not found" page. Then open the app in a browser and load it again on some
screen other than the first. A browser keeps a page for ten minutes, so one that had the app open
just before may still show the old version, or say that it could not be loaded until it is loaded
again.

### Closing sign-up, and opening it again

`supabase/config.toml` says that anyone may sign up, and the project is set so. To close it, push a
copy that says otherwise:

```bash
mkdir -p /tmp/night-courier-closed/supabase &&
  cp -r supabase/.temp /tmp/night-courier-closed/supabase/ &&
  awk '/^\[/ { skip = /^\[auth\.email\.template\./ } !skip' supabase/config.toml |
    sed 's/^enable_signup = true$/enable_signup = false/' \
      > /tmp/night-courier-closed/supabase/config.toml
npx supabase@3.2.0 config diff --workdir /tmp/night-courier-closed
npx supabase@3.2.0 config push --yes --workdir /tmp/night-courier-closed
```

The checkout has to be linked to the project, and the commands need the operator's access token
(both in "Setting up the hosted project": the token at its start, the link in step 2, which also
says why the emails' texts are left out). So do not revoke the token before sign-up is closed, or
make a new one first. `config diff` must list `enable_signup` as the one `update`. A few seconds
after the push the settings, asked for with the `curl` of that step's check, say
`"disable_signup":true`.

The app then answers whoever tries to sign up "New accounts cannot be created at the moment."
Accounts that exist sign in and work as before. (Tried on 27 December 2026: closed for less than a
minute, a new account refused, one that existed signed in. Closed on 2 January 2027, to stay so
until friends join: the settings said it five seconds after the push, and then the app at the
published address.)

**Then see that nobody else came in** while it was open:

```bash
npx supabase@3.2.0 db query --remote --read-only "select count(*) from auth.users"
```

It must say as many as the operator has made. One more is somebody who found the page. Then what the
web pages say about the accounts is no longer true: either everything under "Before anyone else uses
it" is due at once, or that account goes, as the notice on the pages says it may. Which one it is,
`select id, created_at from auth.users order by created_at` shows, in the same command and without a
look at anybody's address; the id is all that `docs/store/gdpr-records.md`, section 5.4, step 2,
needs to delete it.

To open it again, push the copy that step makes, `/tmp/night-courier-push`, whose file says `true`;
give it a quarter of a minute. **Every push of the settings opens it again,** unless it is made from
a copy that says `false`. So while sign-up is to stay closed, make the copy above for any other
change of the settings too - but not for the emails' texts, which it leaves out ("Before a second
person can sign up", step 2): push those with the whole file, and close sign-up again right after.

### Before anyone else uses it

As a page it could also be a way for friends to have the app at no cost, before there is an iOS or
Android build. That is for the operator to decide; by the day the first of them has an account:

- the operator has decided about a sentence of GitHub's: Pages sites ["shouldn't be used for
  sensitive transactions like sending
  passwords"](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits#usage-limits).
  It stands among the usage limits that [GitHub's
  terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages)
  hold a site to. The app's password goes to Supabase and never to GitHub, but the page that asks
  for it comes from there; whether that is meant is **to check**. What GitHub could take down for it
  is the whole site, the help page and the privacy policy with it. It holds for the operator's own
  trial, too, which began knowing it. The files can lie on any server that serves files; one that
  sends headers of ours could also keep other sites from showing the app in a frame. Cloudflare
  Pages would be one: requests for files are [free and without a
  limit](https://developers.cloudflare.com/pages/functions/pricing/), and [a file sets the
  headers](https://developers.cloudflare.com/pages/platform/limits/). But people report in its forum
  that their page was [taken for phishing just after it got a
  sign-in](https://community.cloudflare.com/t/false-phishing-flag-on-pages-domain-after-oauth2-deployment-report-b726b96e551cf7/932081),
  and that such a mark can [stay for
  months](https://community.cloudflare.com/t/phishing-interstitial-in-review-for-6-months/944608).
  (All of it from the excerpts of a web search on 27 December 2026; its terms are **to check**.)
  Moving also changes what the policy says about GitHub, and the sign-ins do not move along;
- the web pages are rebuilt as `live`, with everything that "Where the web pages live" asks for by
  then. Until then they say that only the operator tries the app out;
- what is open under "The shortest path to friends using it", steps 1 and 4, is settled: the
  decision about pausing, the switch for the sign-in log, and the three things to tell each of them
  about passwords and emails;
- sign-up is open again, and only while they make their accounts: on a public page it is open to
  anyone who finds it, and custom SMTP and email confirmation have to come before anyone outside the
  circle signs up ("The shortest path to friends using it", step 4). Close it again as soon as they
  are in, and count;
- they know what to expect of a browser, as above.

### Taking it down

If nobody is to go on using the accounts, delete them in the app first, while it is there (Your
profile → Delete my account). Otherwise they stay on the project, with their letters, for a phone
build to sign in to; without one, only `docs/store/gdpr-records.md`, section 5.4, gets at them.
Then:

```bash
git -C ../vnznznznz.github.io rm -r -q night-courier/app 404.html
git -C ../vnznznznz.github.io commit -m "Take the browser version down"
git -C ../vnznznznz.github.io push
```

Then take it out of the texts as well. A search for "browser" in `docs/store/` and `README.md` finds
them: both policies (note 10 at the top of each names the sections), the help page, the texts for
the two stores, the records of processing. Under "What is kept", on the help page and in
`docs/store/google-play.md`, the point about GitHub's log goes, in both languages, and with it one
from the number in `scripts/build-store-pages.test.mjs`, in both places. Rebuild the pages ("Where
the web pages live"), and take the app out of the README of the site's repository in the same push.

A browser that had the page may show it for ten minutes more, and an icon on a home screen then
leads to GitHub's "not found" page. The build stays readable in the history of the site's
repository, the project's address and its publishable key with it; there is no secret in it, but
whoever has the two can sign up for as long as sign-up is open. So leave it closed until friends get
a phone build.

---

## Running it on your own iPhone before paying for anything

You do not need a developer account to start. To try the app, the browser version (above) is enough,
and needs no computer. To run the app itself there are three options, in the order they are worth
trying.

### 1. Expo Go — free, instant, no Mac (do this one)

Run `npm start` and scan the QR code with the camera. The app runs on your iPhone in seconds,
reloads as the code changes, and costs nothing. With push notifications dropped, that is the whole
app: nothing in it needs a development build.

### 2. Free Apple personal team — works, but painful

Xcode lets you sign with a free Apple ID onto your own device. It requires **a Mac**, the
provisioning profile **expires after 7 days**, and push notification entitlements are not
available. Fine for a one-off look at a real build; not something to rely on.

### 3. Joining a friend's paid account — check which kind of enrolment he has first

This is the part of the plan that probably does not work as expected.

**An Individual enrolment cannot add team members.** It can add up to 50 users to _App Store
Connect_, but Apple is explicit that those users are not part of the developer team and get no
access to Certificates, Identifiers & Profiles — which is precisely what is needed to sign a
build. Only an **Organization** enrolment can add real team members with development access, and
an Organization enrolment requires a legal entity and a D-U-N-S number.

So:

- If your friend is enrolled as an **Organization**, he can add you as a Developer or App Manager
  and everything works.
- If he is enrolled as an **Individual** — far more likely for someone paying the fee personally —
  he can give you App Store Connect access to manage TestFlight and metadata, but **he** has to
  create the signing credentials and run the builds. The app is published under his name and he
  carries the responsibility for it.
- Signing in with his Apple ID yourself is account sharing, breaches the developer agreement, and
  risks his account. Not worth it.

Either way, the app would belong to his team, not yours, and moving an app between teams later is
possible but tedious. If Night Courier is going to outlive the experiment, your own enrolment (99
USD a year) is the cleaner foundation.

---

## What to do now, in parallel with the build

### This week — these gate later phases

1. **Enrol in the Apple Developer Program** (99 USD a year; Apple charges CHF 99 in Switzerland,
   **to check**). Individual enrolment identity verification
   can take days to weeks. This gates Phases 15–16 — every build that is not Expo Go. It is the
   longest pole; start it first.
2. **Create the Google Play Console account** (25 USD, once).
3. ~~**Create the Supabase project in `eu-central-2` (Zurich)**~~ — done on 26 December 2026, in
   the region the operator chose; see `ARCHITECTURE.md`. It was a **one-way door**: the region is
   immutable after creation. Encryption at rest (AES-256) and in transit is on by default (a direct
   connection to the database may also go without it, but the app never makes one). The region gives
   data _residency_, not sovereignty: the contract is with Supabase Pte. Ltd. in Singapore,
   Supabase, Inc. in the USA helps to run it, and every request passes through Cloudflare, Inc.
   (USA) first. By excerpts of Supabase's own pages, found through a web search on 26 December 2026,
   access from there rests on the EU standard contractual clauses in its DPA, with an addendum for
   Switzerland; that is still **to check** in the contract itself (`docs/store/gdpr-records.md`,
   5.1). It is appropriate for a hobby project but worth knowing. The DPA needs no request and no
   signature: the dashboard says, under the organization's "Legal Documents", that it is part of
   Supabase's Terms of Service, which the operator accepted with the account. The operator saw that
   on 25 November 2026, the date from which it demonstrably applies. Sections 7 and 8 of the privacy
   policy say the agreement exists; until Night Courier starts, the pages carry the notice that it
   has not (see "Where the web pages live").

### Before a second person can sign up: custom SMTP

**Put off by the operator on 26 December 2026,** for want of a domain ("The shortest path to friends
using it", step 4): friends may sign up before this, with confirmation off, once they have been told
what that means for them. It has to be done before anyone outside that circle signs up: whoever
finds the browser version, if sign-up stays open there ("Before anyone else uses it"), and otherwise
Apple's reviewer first, who may make an account (`docs/store/app-store.md`, section 7). So it comes
before the first build goes to Beta App Review, and with that before friends can install the app on
an iPhone through TestFlight.

What Supabase's built-in email service sends has a link and **no code**, and a project as new as
this one cannot give it the app's emails on the free plan ("Setting up the hosted project", step 2).
It sends two an hour for the whole project. And by Supabase's documentation it sends them **only to
the members of the Supabase organization**
([guide](https://supabase.com/docs/guides/auth/auth-smtp)). Do not count on that last part: on 26
December 2026 the project answered a reset for an address outside the organization as sent, and its
auth log has the email as sent. Whether it arrived was not seen. Until a custom SMTP provider is
configured:

- a friend's sign-up cannot be completed if email confirmation is on — the account is created, and
  no code comes;
- password reset brings nobody a code, whatever the confirmation setting is. The app says that one
  is on its way; whoever gets an email at all finds a link in it, which the app has no use for
  ("Known gaps already logged" says what it gives away). The operator can make a code by hand ("A
  forgotten password, while there is no email");
- with confirmation off, as it is now, everything else works: people sign up, become friends and
  write to each other. But nobody has checked that an address is the person's own.

From the day a provider is configured, the emails reach everyone who signs up or asks for a reset,
but for an address that can take none: the hosted auth server looks at the address before it sends,
and refuses `example.com`, say, or a mistyped domain. At sign-up the app says so at the address. In
this order:

1. The codes' settings are on the project already: they went with its config ("Setting up the
   hosted project", step 2). The emails' texts are not; they follow in the next step.
2. Configure a provider under Authentication → Emails → SMTP Settings: Resend, the one chosen
   (its free tier is large enough for this app). That also lifts the cap to 30 messages per hour.
   Raise it well above the sign-ups expected in an hour (Authentication → Rate Limits,
   **to check** where exactly): while the hour's emails are used up, sign-up answers an address
   that has a confirmed account differently from one that has none ("Known gaps already logged").
   The SMTP settings themselves can stay in the dashboard: the file does not declare them, so a
   push leaves them alone.

   The operator has an account at Resend. Before these settings, it needs a domain of the
   operator's own, added and verified there, with the region it sends from chosen. Its DPA needs
   no signature: per Resend's own documentation it is pre-signed by Resend and in force for every
   account, with the EU standard contractual clauses, and Resend is certified under the EU-U.S.
   Data Privacy Framework. Keep the signed copy, downloaded in Resend under Settings → Documents,
   with its date. Nothing reaches Resend before the settings are saved, so the privacy policy
   names it only then, with the rebuild at the end of step 3.

   **Then, at once, send the emails' texts.** From the moment the settings are saved the project's
   emails reach everyone, and until this push they carry Supabase's own words and a link:

   ```bash
   rm -rf /tmp/night-courier-push
   npx supabase@3.2.0 link --project-ref <ref>
   npx supabase@3.2.0 config diff
   npx supabase@3.2.0 config push --yes
   npx supabase@3.2.0 config push --yes
   ```

   The first line does away with the copy that had no emails, so that nothing pushes it again: this
   is the whole of `supabase/config.toml`, the six emails included, and from now on it always is.
   `config diff` must list only the six subjects as `update` - and `enable_signup`, if sign-up is
   closed: the push then opens it, so close it again right afterwards ("The browser version",
   "Closing sign-up, and opening it again"). The texts it leaves out, since this version of the CLI
   does not compare them there. The push does compare them, and sends them.
   The second push sends only what still differs from the files, and must find nothing:
   `"service":"auth","status":"up_to_date"`. A text that had not arrived is named under
   `"changes"` instead - as `["auth","email","template","recovery","content"]`, say - and sent;
   push once more, and that push must then find nothing. If it names the same text again, the
   project keeps that text in a form of its own, and every further push would name it as well: stop
   pushing, compare that template in the dashboard (Authentication → Emails, **to check** where
   exactly) with its file in `supabase/templates`, and correct this page. **Not yet tried on a real
   project:** that it takes the texts once it has custom SMTP. Supabase's changelog says it does.

3. Try it before anyone depends on it, with an account of the operator's own on the hosted
   project: for an address without one the auth server sends nothing, while the app asks for the
   code all the same. If there is none yet - step 6 of "Setting up the hosted project" deleted its
   test accounts - sign one up in the app with the operator's address first; while confirmation
   is off it is signed in at once, so sign out again (Your profile → Sign out). Then, in the app,
   "I forgot my password", for that address. The email must come with the subject
   "Your Night Courier code", eight digits and no link. Type the code into the app with a new
   password: the app opens, and from then on that password signs in.

   From here on the emails carry codes, confirmation or not, and Resend sends them. So take out what
   says that none comes: in section 3.10 of both privacy policies and on the help page, as their
   notes say. Name Resend in the policies as well, in sections 4, 7, 8, 9 and 11 (the note under
   section 7), and in section 2 and V10 of `docs/store/gdpr-records.md` (its 5.1 has the list); and
   its sending log among what is kept, on the help page and in `docs/store/google-play.md`. Then
   rebuild the pages with a new `EFFECTIVE_DATE` ("Where the web pages live"), and correct this
   page, "Known gaps already logged" and "A forgotten password, while there is no email" above all.

4. Turn email confirmation on: `enable_confirmations = true` under `[auth.email]` in
   `supabase/config.toml`. In the file, as its own comments say, and not in the dashboard alone:
   otherwise the next `npx supabase@3.2.0 config push --yes` switches confirmation off again, and
   section 3.10 of the privacy policy, once step 6 below has changed it, stops being true. In the
   same change, `enable_confirmations = true` under `[auth.sms]` as well, while sign-up by phone
   stays off (`enabled = false`): this project has it on by itself, and so it stays on whatever is
   pushed; `config diff` would list `auth.sms.enable_confirmations` if it were off. While a
   project has it off, the auth server answers a sign-up for an address that has a confirmed
   account with "User already registered", and so tells whoever asks that the address has one;
   the app passes that on to nobody (seen on the local auth server that has email confirmation
   on, and phone confirmation off). With both on, the auth server should answer such a sign-up as
   it answers one for a new address, but for three fields (so its source says): `identities` and
   `role` are empty, and `user_metadata` holds only what the app sent - **to check**, since no
   server here has both on.

   Push the change - the whole file, as in step 2 here, not the copy made before there was custom
   SMTP - and check it, again without `--workdir` (it opens sign-up too, if that was closed: close
   it again once step 5 is done):
   `npx supabase@3.2.0 config diff --output-format json` must have `"update":0` and
   `"local_only":0`, and `npx supabase@3.2.0 config push --yes` once more must find nothing
   (`"service":"auth","status":"up_to_date"`). Not the first two checks of "Setting up the hosted
   project", step 2, as they stand there: they name the copy in `/tmp/night-courier-push`, which has
   confirmation off, and pushing that once more would switch it off again. The project's settings
   (the `curl` in that step's check) must now contain `"mailer_autoconfirm":false` and
   `"phone_autoconfirm":false`; `true` in either means the push did not reach the project.

   Then commit the changed `supabase/config.toml`, so that a config push from any checkout keeps
   confirmation on. In the same commit change what says that it is off: the test
   `leave email confirmation as it is` in `src/tests/email-codes.test.ts`, which expects `false` and
   has to expect `true` (`npm run verify` and CI fail until it does; do not turn them green by
   putting the file back), the comment above the setting in `supabase/config.toml`, and "Email
   codes" in `README.md`.

5. Sign up on a device, with an address whose mail you can read: the code arrives, and typed into
   the app it signs the new account in.
6. Then change both privacy policies as their TO CHECK and PRÜFEN comments say: section 3.10, the
   sentence in section 4 and the row in section 9 that its comment names. Bring V1, V10 and L3 of
   `docs/store/gdpr-records.md` up to date, and rebuild the pages with a new `EFFECTIVE_DATE`
   ("Where the web pages live"). Until then the published policy says that an address is not
   confirmed at sign-up.

Once confirmation is on, an account confirmed by hand - with
`update auth.users set email_confirmed_at = now() where id = '<id>'`, or any other way, since
the trigger sits on the table - loses its password as well, when a code to confirm it had been
emailed ("Setting up the hosted project", step 3). Its owner then sets one with "I forgot my
password", which needs an email of its own. So by itself it does not help someone whose emails do
not arrive: find out why they do not, and until then make them a code by hand as well ("A forgotten
password, while there is no email"), the account confirmed first, because the app removes an account
that a reset's code confirms. (A password set with the admin API stays - in the same call,
`"email_confirm": true` with a `"password"`, or in one before it: the auth server saves it first,
and that clears the time the code was sent. It would be a password you chose for someone and sent
them, and the app has no way to change it but "I forgot my password" - so not that either.) A
sign-up nobody confirms is deleted a week after the last code sent to it, and the address can then
sign up afresh.

An account made by hand without confirming its address - in the dashboard, or through the admin
API without `"email_confirm": true` - cannot sign in, and the tidy-up deletes it a week after it
was made, or after the last code sent to it if one was asked for, confirmation on or off. Until
then, while confirmation is off, whoever signs up with its address is signed in to it, username,
name and all (seen on the local stack). So make accounts in the app, as the demo accounts are made,
or confirm them as you make them.

### Push notifications: none

Decided on 2 November 2026. Should that ever be revisited, keep the notification content-free —
"A bat has arrived 🦇", body fetched from the backend on open. APNs is US-operated and every payload
transits it, so a content-free push keeps message text out of a US processor.

### Before first submission

- **Privacy policy at a public URL.** Mandatory in App Store Connect metadata _and_ linked
  in-app (Guideline 5.1.1(i)). Must state what is collected, retention and deletion.
- **In-app account deletion** (Guideline 5.1.1(v), in force since 30 June 2022). Deactivation is
  not sufficient. Already in the plan for Phase 2 — build it as a real hard delete, which also
  satisfies GDPR Art. 17.
- ~~**Report, block, and a contact route**~~ — built in Phase 13a. The contact route is a
  **Contact** button in the profile and in the house rules, and a **Privacy policy** button there
  and on the sign-up form. Contact also stands wherever a courier may need a person: beside an
  account that has ended or been suspended, on the welcome screen after a suspension, on the
  reset's code stage, and on the code screen when a sign-in ended before the account was finished.
  Both read their address from the build's environment —
  `EXPO_PUBLIC_CONTACT_URL` and `EXPO_PUBLIC_PRIVACY_POLICY_URL` — and are hidden while unset.
  Without a contact address, the words of a suspension, and of that sign-in, name nobody to write
  to either.
  **Set both for every build anyone else will use**, in `.env` and in the EAS environment: an App
  Reviewer looks for exactly these. Night Courier's builds use the help page and the privacy
  policy on GitHub Pages; the two values are in "Setting up the hosted project", step 5. (The
  contact setting would also take a `mailto:` link. It is not used here: whatever is set ends up
  in the app bundle, and the help page can change its address without a new build.)
- **Beta App Review needs a way in.** A fresh account has no friends and no letters, so a reviewer
  who signs up finds no Report or Block button anywhere. Before submitting, create a reviewer
  account and a "Demo Friend" on the hosted project, make them friends, and a day before, send two
  harmless letters from Demo Friend to the reviewer. Sign both up in the app, each with an address
  whose mail you can read: once confirmation is on, each needs its code, and an account confirmed
  by hand loses its password ("Before a second person can sign up"). Put the reviewer's sign-in in
  Beta App Review Information, with notes along these lines:

  > Report and block: Letters → a letter from Demo Friend → Report this letter, or Block; or
  > Friends → tap Demo Friend → Block / Report. Profile → Safety holds Blocked couriers (each can be
  > reported from there too), the house rules (our terms, with a zero-tolerance clause, agreed to at
  > sign-up), Contact and the privacy policy. Filtering: letters only travel between two people who
  > have both accepted a friend request made by exact username; there is no search, no public
  > profile and no way to write to a stranger. Blocking is private to the user; Report, which also
  > blocks by default, reaches the operator, who removes offending accounts.

- ~~**Decide the minimum age.**~~ Decided on 5 November 2026: **13** (it was 12, decided the day
  before), and under 16 only with a parent's or guardian's permission (`MINIMUM_AGE` and
  `PARENTAL_PERMISSION_UNDER` in `src/constants/config.ts`). 16 is the highest age any EU country
  sets under Art. 8 GDPR for agreeing to an online service on one's own (Germany among them); Swiss
  law sets no fixed age, and what counts there is the capacity of judgement (_Urteilsfähigkeit_).
  The house rules ("Who can join", `src/app/rules.tsx`) read the constants, and sign-up asks for
  "I am 13 or older"; nobody's age is checked or stored. No one under 13 is admitted, in the US or
  anywhere else, and an account found to belong to someone under 13 is deleted, without a ban.
  What follows from it:
  - **Google Play:** the target audience is 13–15, 16–17 and 18 and over, with no group under 13,
    so Google's Families Policy does not apply (**to check**: unless Google judges the listing to
    appeal to children). Its social-feature rules for child users are therefore not built, nor the
    age question and stored age flag they would have needed: see `docs/store/google-play.md`,
    section 5.
  - **App Store:** the computed rating is still expected to be 4+, and is overridden to 13+, which
    is now exactly the minimum age, so the store and the house rules show the same number: see
    `docs/store/app-store.md`, "Age rating".

  The house rules forbid any sexual content involving or sent to anyone under 18.

- **The privacy policy must cover reports**: that a report goes to the operator with a copy of
  what was reported; that the reported person is not told who reported them (but may guess, a
  letter having one reader); that it is deleted 180 days after it was made, whether or not it was
  passed to the police, who keep their own copy under their own rules and are therefore a possible
  recipient; and that it outlives account deletion, both ways — without the ids of the people
  involved, but with the reported username, display name and letter text, and with the note the
  reporter wrote. Removed accounts are kept banned for two years from the removal and then deleted
  (see "Handling a report"); it must say that too.
- **The privacy policy must name the countries.** The Supabase project is in Zurich
  (`eu-central-2`), in the operator's own country, so storing the data there is not a disclosure
  abroad under the FADP. For people in the EU, Switzerland is outside the EU but covered by the
  Commission's adequacy decision for Switzerland (Decision 2000/518/EC, kept in force by Art. 45(9)
  GDPR; the Commission's January 2024 review found the protection still adequate). Data does go
  abroad: to the EU, where Supabase says it keeps the server's logs; to Singapore, where Supabase
  Pte. Ltd. sits, the other party to the contract; and to the USA: Supabase, Inc. (operation and
  support), Cloudflare (every request passes through it first), Microsoft for the mailbox, GitHub
  for the web pages, and Apple and Google for testers. Under the FADP that rests, for Supabase and
  those it employs, on the EU standard contractual clauses with an addendum for Switzerland, which
  its DPA has by excerpts found on 26 December 2026; for certified US companies on the Swiss-US Data
  Privacy Framework (recognised as adequate by the Federal Council, in effect since 15 September
  2024). The clauses are to be read in the contract itself, and whether each company is certified is
  **to check** (`docs/store/gdpr-records.md`, 5.1). Art. 19 FADP asks for the countries and
  safeguards of any disclosure abroad, and GDPR Art. 13 for where data goes — "hosted in the EU"
  would be untrue.

- **A support URL and a reachable contact address.** You cannot stay fully anonymous: Guideline
  1.2 requires published contact information, and Art. 19 FADP and GDPR Art. 13 require the
  controller's identity.

  The contact email is decided. Like the postal address it stays out of this repository: it is
  on the help page and in the hosted privacy policy, both built with it from the environment
  (`CONTACT_EMAIL`, in "Where the web pages live" below). The app itself does not carry it: its
  Contact button opens the help page, whose address is what goes into `EXPO_PUBLIC_CONTACT_URL`
  ("Setting up the hosted project", step 5).

  The operator has decided to use a personal postal address. **It is deliberately not stored in
  this repository, and must not be.** This repository is public; anything committed here is
  scraped, mirrored, and permanent in git history even after deletion. The address belongs in
  App Store Connect's contact fields where a form asks for it, and in section 1 of the privacy
  policy hosted at its own URL — both entered directly, at Phase 16, and neither of them in this
  repository (the filled-in policy is committed only to the site repository, below). The policy is
  the only public page that carries it: the support page names the operator and points to the
  policy for the postal address.

  The same applies to the privacy policy: host it somewhere you control and link to it, rather
  than committing a document containing a home address to this repo.

  **Where the web pages live.** Decided on 5 November 2026, live since 10 November 2026: GitHub
  Pages, as a user site. The public repository `vnznznznz.github.io` is served at
  `https://vnznznznz.github.io/`, and Night Courier's pages are in its folder `night-courier/`:

  | File                     | From                              | Address                                                          |
  | ------------------------ | --------------------------------- | ---------------------------------------------------------------- |
  | `index.html`             | `docs/store/support-page.md`      | `https://vnznznznz.github.io/night-courier/` (`{{SUPPORT_URL}}`) |
  | `privacy-policy.de.html` | `docs/store/privacy-policy.de.md` | `{{PRIVACY_POLICY_URL}}`, the binding version                    |
  | `privacy-policy.en.html` | `docs/store/privacy-policy.en.md` | alongside, linked from the German page and back                  |

  The folder `app/` beside them is not a page of these but the app itself, built from the code with
  a command of its own, as is the site's `404.html` ("The browser version"). Neither command
  touches what the other writes.

  **To change them**, edit the Markdown here - never the HTML there - and rebuild into a checkout
  of the site repository next to this one:

  ```bash
  OPERATOR_NAME=… OPERATOR_ADDRESS_DE=… OPERATOR_ADDRESS_EN=… CONTACT_EMAIL=… \
  EFFECTIVE_DATE=YYYY-MM-DD LAUNCH_STATE=before-launch \
  SITE_URL=https://vnznznznz.github.io/night-courier/ \
  npm run build:pages -- --out ../vnznznznz.github.io
  ```

  then commit and push there; GitHub publishes within a minute or two. The site repository's README
  gives the same command with `…` for the four details, and says when `LAUNCH_STATE=live` and
  `DPA_SINCE` are due (below). Since 21 November 2026 the README no longer has the operator's name,
  postal address and email address written out: they stand on the published privacy policy, in
  section 1, and nowhere else in either repository.

  **Check that it arrived,** a few minutes after the push. The pages are what people read, not
  the repository:

  ```bash
  for page in index.html privacy-policy.de.html privacy-policy.en.html; do
    curl -fsS "https://vnznznznz.github.io/night-courier/$page" -o "/tmp/night-courier-$page" &&
      grep -c 'class="notice"' "/tmp/night-courier-$page"
  done
  grep -o 'Stand: [^<]*' /tmp/night-courier-privacy-policy.de.html | head -1
  ```

  Built as `before-launch` this prints 2, 1 and 1 - the help page carries the notice once in each
  language - and then the date that was given as `EFFECTIVE_DATE`. Built as `live` it prints 0
  three times. A page that could not be fetched gives an error and no number: that is not a 0.
  On 27 December 2026, just after the browser version had gone up with them, the site printed 2, 1
  and 1, and "Stand: 27. Dezember 2026". (A session gets there only if its network allows
  `vnznznznz.github.io`.)

  `EFFECTIVE_DATE` is the policy's "Stand", the day this version of it is from: move it
  on to the day of the rebuild whenever the policy's content changes, and tell users of an
  important change (policy section 15). The build refuses a date that is still to come, so a
  change announced in advance goes up on the day it takes effect, not before with that day's
  date. What has changed since the pages that are up, this lists (the notice below stands in the
  script):
  `git log --since=<their date> -- docs/store/{privacy-policy,support-page}*.md scripts/build-store-pages.mjs`.

  **`LAUNCH_STATE` says whether Night Courier has started,** and nothing is built without it. The
  policy speaks in the present tense - a database in Zurich, a processing agreement with Supabase,
  standard contractual clauses a reader can ask for a copy of - and the pages have been public
  since 10 November 2026, before the project existed or anyone had made sure of the agreement. So:
  - `LAUNCH_STATE=before-launch` puts a short notice on every page: directly under the navigation of
    each policy, and at the top of each half of the help page, in the page's language. It says that
    Night Courier has not started yet, that the page describes how the app will handle data from its
    start, that until then only the operator tries it out, with accounts of their own, and that
    whoever signs in or signs up all the same has their data handled as the page says, in an account
    that may be deleted again. Every rebuild uses this, whatever its reason, until Night Courier
    starts. (The pages of 10 November 2026 had no such notice; those of 21 November said that there
    were no accounts at all, which held until the browser version was published.)
  - `LAUNCH_STATE=live` builds the pages without the notice. Use it, together with a new
    `EFFECTIVE_DATE`, just before anyone but the operator gets an account - a friend, or a reviewer
    of Apple's or Google's - and not earlier: from that day "only I try the app out" is the sentence
    that is not true. The two things it was held back for are there: the project in `eu-central-2`
    (Zurich), the region the policy names, since 26 December 2026; and the processing agreement with
    Supabase, its DPA. That is part of Supabase's Terms of Service and needs no signature, and it
    has demonstrably applied since 25 November 2026, when the operator saw the dashboard say so
    (`docs/store/gdpr-records.md`, section 5.1, first item).

    **By that day each of these is true as well, or the sentences that rest on it have been changed
    in both languages first:**
    - the sign-in log is switched on ("Setting up the hosted project", step 2), or struck: the
      comment under the policy's section 3.9 says where;
    - section 3.10 and the help page say that no code comes by email while there is no custom SMTP
      (written there on 26 December 2026);
    - the server logs' one day stands in sections 3.9, 9 and 11, on the help page and in
      `docs/store/google-play.md`, and section 9 says that there are no backups (written there on
      26 December 2026; true while the project is on the free plan);
    - the company that section 7 names, and the standard contractual clauses that section 8 names
      and offers a copy of, have been found in Supabase's contract itself (`gdpr-records.md`, 5.1);
    - the operator has decided on the promise to read letters only when they are reported
      (`gdpr-records.md`, L6);
    - section 3.12 names only the ways to the app that exist for others on that day, as its comment
      asks. On 27 December 2026 there was the browser version alone, and only for the operator.
      While friends have nothing else, TestFlight and Google Play come out of it, and with them what
      sections 3.13, 6 to 9 and 11, the help page and the texts for Google Play say of the two, of
      their stores and of the list of testers;
    - the tidy-up has been seen to run by itself (it was, on 27 December 2026: "Setting up the hosted
      project", step 4), and the operator has decided what to do about pausing ("Traps to diarise"):
      the deletion periods rest on both.

    Other PRÜFEN and TO CHECK notes may still be open then. Which of them have to be settled first,
    the legal ones above all, is for the operator to decide; the decision is written down here.

    A live build asks for the date from which the agreement demonstrably applies: add
    `DPA_SINCE=YYYY-MM-DD` to the command, copied from `gdpr-records.md`, 5.1 - for this project
    `DPA_SINCE=2026-11-25`. Without it the build stops,
    and so it does when the date is later than `EFFECTIVE_DATE` or still to come: a live build's
    `EFFECTIVE_DATE` is 25 November 2026 or later. The pages do not show it; the build's last line
    does ("live: no notice (processing agreement demonstrably in force since …)"). It is there so
    that "live" cannot be typed by someone who has no date to give - the pages have once gone up
    before anyone had made sure of the agreement. The date is the one in 5.1: never an earlier one
    guessed for the day the account accepted the Terms, and never one made up for the purpose.

  `scripts/build-store-pages.mjs` refuses to build while a value is missing, a date is not one
  that exists (30 February) or is still to come, a live build has no date for the agreement, a
  placeholder is left over, a link within a page leads nowhere, or a page would load anything
  from another site, and its test builds the pages with made-up details on every
  `npm run verify`. Before anything else it refuses an `--out` inside this repository, by any
  path - `.`, a whole path, a folder not made yet, a link - and writes nothing: this repository is
  public, and the pages carry the operator's name and address. A folder beside it, such as the
  site's checkout, is outside it. "Anything from another site" is any element that runs or embeds
  something (`<script>`, `<img>`, `<iframe>`, `<object>`, `<embed>` and the like), any attribute
  that fetches what it names (`src`, `srcset`, `data`, `poster`, `background`, `ping` and the
  like), an `href` or `xlink:href` on anything but a link, an event handler, a `javascript:` link,
  a refresh in a `<meta>`, and `@import`, `url(` or `image-set(` in a style; the refusal names what
  it found. Plain links - to the pages themselves, to other sites, to anchors, to `mailto:` - still
  build.

  It also refuses to build from a checkout whose migrations lack a function that a promise on
  the pages rests on, and names it: that an account deleted on request loses its sign-in records
  at once, for one, is `private.delete_account`. Documents and migrations are written on
  different branches; the pages are built from a tree that has both, or not at all. Build them from
  the tree whose migrations are on the hosted project.

  The Markdown sources here keep their placeholders; the filled-in pages, with the operator's name
  and postal address, live only in the site repository, never in this one. That repository is
  public too, and git keeps every earlier version of a page, so an address once committed there
  stays readable in its history even after it changes - to take it out for good, delete that
  repository and create it again. GitHub, Inc. (USA) hosts the pages and logs visitors' IP
  addresses for security and operation; the pages themselves set no cookies and load nothing from
  other sites. How long GitHub keeps those logs and whether it is certified under the Data Privacy
  Framework are **to check**; a `github.io` site is served over HTTPS only. In the app,
  `EXPO_PUBLIC_PRIVACY_POLICY_URL` and `EXPO_PUBLIC_CONTACT_URL` stay settings of `.env` and the EAS
  environment (values in "Setting up the hosted project", step 5).

- **Complete the age-rating questionnaire.** Apple's system was overhauled in 2025 and the new
  questionnaire has been mandatory since 31 January 2026; incomplete apps are blocked from new
  submissions and updates.

---

## Roadmap change

Phase 13a is inserted, because App Review will reject a messaging app without it:

> **Phase 13a — Safety and moderation.** Report a message or a user, block a user as an action
> distinct from removing a friend, a route to contact the operator, and a EULA with a
> zero-tolerance clause for objectionable content. Filtering is satisfiable for an invite-only
> one-to-one app by the combination of friendship-gating, reporting and blocking, but it must be
> a deliberate, documented answer rather than an omission.

## Sequence

```
now ─────────────────────────────────────────────► Apple enrolment (slow, gates TestFlight)
now ─────────────────────────────────────────────► Play Console account
done ────────────────────────────────────────────► Supabase project, eu-central-2 (26 December 2026)
                Phases 2 ──────────────────► 13
                                             Phase 13a  safety and moderation (done)
                                             Phase 14   testing
                                             Phase 15   EAS production builds
                                             Phase 16   TestFlight + Play internal
                                                        ↳ automate the 90-day rebuild here
                                             Phase 17   invite the circle
```

Phase 17 is not "publish". For this app it is: send the TestFlight link and the Play internal
opt-in link to the people who should have them.
