<!--
Notes for the operator - remove before publishing, like every comment in this file.

1. Replace the placeholders: {{OPERATOR_NAME}}, {{OPERATOR_ADDRESS}}, {{CONTACT_EMAIL}},
   {{EFFECTIVE_DATE}}, {{PRIVACY_POLICY_URL}}, {{SUPPORT_URL}}. The filled-in version does NOT go
   into this public repository, only into the repository of the web pages (note 8).
2. Every "TO CHECK" comment marks what is still to be checked against Supabase's own documents, on
   the hosted project, with the services chosen or in law, or what the operator has still to decide.
   What has to be settled before the pages are built live stands as a list in docs/GO-LIVE.md,
   "Where the web pages live"; others may still be open then.
3. This is a translation of privacy-policy.de.md, which is binding. Change both together.
4. This version describes the code including the migration
   supabase/migrations/20261104120000_privacy_housekeeping.sql: the daily "tidy-up" job, sessions
   ended after 90 days unused, the sign-in log kept 30 days and deleted with the account, the names
   from sign-up, the old city, private.remove_account with a ban of two years from the removal. If
   that changes, update sections 3.1, 3.2, 3.8, 3.9, 5, 6, 9 and 11 and "In short". On the hosted
   project, "select private.tidy_up();" must return an empty list (docs/GO-LIVE.md, "Setting up the
   hosted project", step 4), and did on 26 December 2026. Otherwise the list names every step the
   job skips for want of a privilege, and what this policy says about it is wrong.
5. Section 5 (iPhone) describes the keychain with WHEN_UNLOCKED_THIS_DEVICE_ONLY (KEYCHAIN_OPTIONS
   in src/lib/secure-storage.ts, commit 3a343b0). If that is reverted, put the old sentence back:
   "Keychain entries can be included in encrypted backups and moved to a new iPhone."
6. The operator lives in Switzerland and runs Night Courier as a private individual (decided on 5
   November 2026). Earlier versions were written as if the operator lived in Germany. The revised
   Swiss Federal Act on Data Protection (FADP, in German DSG; in force since 1 September 2023)
   applies to the operator; the GDPR also applies to the data of people in the EU and EEA,
   because the app is offered to them (Art. 3(2)(a) GDPR). The legal bases stay those of the GDPR
   (Art. 6); where the FADP differs, sections 1, 6, 8, 11 and 13 say so briefly. Supervisory
   authority for the operator: the FDPIC (section 11). References to the German BDSG remain only
   as TO CHECK comments: whether the BDSG applies at all to a controller in Switzerland (§ 1(4)
   BDSG) is a question for legal advice. In the published policy write only "in Switzerland", never
   a town, postcode or street outside {{OPERATOR_ADDRESS}}.
7. Minimum age 13, under 16 only with a parent's or guardian's permission: MINIMUM_AGE = 13 and
   PARENTAL_PERMISSION_UNDER = 16 in src/constants/config.ts; the sign-up switch reads "I am 13 or
   older", and the house rules (src/app/rules.tsx) read the constants. If either number changes,
   update "In short" and sections 3.13 and 10.
8. The web pages are on GitHub Pages, as a user site: a public repository vnznznznz.github.io,
   served at https://vnznznznz.github.io/ and live since 10 November 2026. Night Courier is in its
   folder night-courier/: index.html (from support-page.md), privacy-policy.de.html (binding) and
   privacy-policy.en.html (this version). So {{SUPPORT_URL}} =
   https://vnznznznz.github.io/night-courier/ and {{PRIVACY_POLICY_URL}} =
   https://vnznznznz.github.io/night-courier/privacy-policy.de.html.
   The placeholders stay in this repository; they are filled in only when the pages are built. The
   filled-in pages, with the name and address, exist only in the repository of the web pages. That
   one is public too, and git keeps every earlier version: an address once committed there stays
   readable in its history. In the app, EXPO_PUBLIC_PRIVACY_POLICY_URL and EXPO_PUBLIC_CONTACT_URL
   stay settings of the environment and are not committed. Section 7 describes GitHub as the host
   of the web pages.
9. "In short" and sections 3.1 to 3.3, 3.8 to 3.10, 4, 5, 6, 7, 9 and 11 also follow the code of 21
   November 2026: a move counts at once until a courier's first letter (profiles.has_corresponded,
   migration 20261121120003_moves_before_the_first_letter.sql); at most 20 new friend requests an
   hour, counted in private.friend_request_counts (20261114120001_friend_requests.sql); a suspended
   account is stopped at once and cannot delete itself (20261114120000_suspended_accounts.sql), and
   the app answers its sign-in as a wrong password (signIn in src/features/auth/auth-context.tsx);
   every email from the app's templates carries a code and no link (supabase/templates; otp_length
   and otp_expiry in supabase/config.toml), on the hosted project only once it has custom SMTP
   (section 3.10); confirming an address deletes the password the account had
   (20261121160000_confirmation_clears_password.sql); the note of what a code is for, kept beside
   the session (src/features/auth/unfinished.ts); signing out waits at most 5 seconds for the server
   (SERVER_SIGN_OUT_WAIT_MS in src/features/auth/auth-context.tsx); saving a city puts the condition
   it is saved on into the address of the request, which ends up in the server logs: the city the
   bats leave from, with a time, or that no letter has gone yet (updateCity in
   src/features/profile/use-profile.ts); an unconfirmed sign-up is deleted 7 days after the last
   code sent to it (20261121180000_tidy_up_ages.sql). If any of that changes, update those sections.
10. Since 27 December 2026 the app is also a page in the browser, for the operator only to begin
   with (docs/GO-LIVE.md, "The browser version"). "In short" and sections 3.9 (the browser's label,
   sessions), 3.12, 3.13, 4, 5, 6, 7, 8, 11 and 13 speak of it. They follow the code: the session in
   the browser's localStorage (src/lib/session-store.ts), no copy of an answer of the server's in
   the browser's cache (platformFetch in src/lib/guarded-fetch.ts), nothing but ids in the addresses
   of the pages (src/lib/handover.ts, src/tests/addresses.test.ts), scripts only from its own
   address and requests only to the Supabase project (scripts/build-web-app.mjs). If the browser
   version is taken down, take these sentences out again in both languages, on the help page too,
   and out of the deletion text in google-play.md, which has to say the same. -->

# Privacy policy for Night Courier

**Effective: {{EFFECTIVE_DATE}}**

This is an English translation. The German version is the binding one; where the two differ, the
German version prevails.

## In short

- Night Courier is a private app for letters between friends. I run it on my own, as a private
  individual in Switzerland – no company, and no money made from it.
- So the Swiss Federal Act on Data Protection (FADP) applies to me. If you live in the EU or the
  EEA, the GDPR also applies to your data (section 1).
- There are no ads, no tracking, no analytics tools, no push notifications and nothing to buy. I do
  not sell data.
- I store only what the app needs to work: your email address, your password (only in a form nobody
  can read), your username and display name, your city, your friendships, your letters, whom you
  block and what you report. On top of that comes technical data, such as your IP address, from
  signing in and in logs.
- The database is kept by Supabase, a service with companies in Singapore and the USA, on servers in
  Zurich, Switzerland (sections 7 and 8). This policy, the support page and the browser version of
  the app are hosted by GitHub, a US service.
- Letters are not end-to-end encrypted. Technically, Supabase and I could read them. I read letters
  only when they are reported to me, or when I cannot fix a technical fault any other way.
- You can delete your account in the app at any time, unless I have suspended it (section 3.8).
  Every letter you sent or received goes with it, including from the friends you wrote with. Some
  things remain for a while afterwards, above all reports: for up to 180 days (section 11).
- Night Courier is for people aged 13 and over. Anyone under 16 needs the permission of a parent or
  guardian.
- You have rights, such as access and erasure. Just write to me: {{CONTACT_EMAIL}}.

<!-- TO CHECK (operator decision): the promise "I read letters only when they are reported to me, or
when I cannot fix a technical fault any other way" (here and in section 3.4) has not been decided
explicitly yet. Confirm or change it. -->

## 1. Who is responsible for your data?

The controller under the Swiss Federal Act on Data Protection (FADP) and the EU General Data
Protection Regulation (GDPR) is:

- **Name:** {{OPERATOR_NAME}}
- **Address:** {{OPERATOR_ADDRESS}}
- **Email:** {{CONTACT_EMAIL}}
- **Contact and help:** {{SUPPORT_URL}}

I run Night Courier as a private individual, not as a business, and I live in Switzerland. I have
not appointed a data protection officer – for any question about your data, come straight to me.
Where this policy says "I", it means me; "you" means you, when you use Night Courier.

**Which law applies.** Because I live in Switzerland, the FADP applies to me, in its revised
version in force since 1 September 2023. Night Courier is also offered to people in the EU and the
EEA, so the GDPR also applies to their data (Art. 3(2)(a) GDPR). The legal bases this policy names
are those of the GDPR. The FADP does not require such a basis for every processing; it requires me
to keep to its principles (Art. 6 FADP) – for example, to process data only for the purposes named
here, and only as far as needed.

<!-- TO CHECK (legal):
- EU representative (Art. 27 GDPR): whoever offers something to people in the EU without an
  establishment there must, as a rule, designate a representative in the EU in writing. The
  exemption in Art. 27(2)(a) GDPR (only occasional processing, no large-scale processing of special
  categories, unlikely to result in a risk) probably does not fit an ongoing letter service. Get
  legal advice. If a representative is needed, name them here with name and address (a placeholder
  of its own, not filled in in this repository); they are then also the contact point for the
  supervisory authorities in the EU (sections 11 and 13). Until then this policy names none.
- Whether the sentence on the FADP can stay as it is (no legal basis needed for every processing,
  principles under Art. 6 FADP; a justification under Art. 31 FADP only where processing would
  breach someone's privacy, Art. 30 FADP). -->

<!-- TO CHECK: duty to inform under Art. 19 FADP - identity and contact details (here), purposes
(section 3), recipients or categories of recipients (section 7) and, where data is disclosed abroad,
the countries and the safeguards (section 8, Art. 16 and 17 FADP). With every change, check that
all four are still there. -->

## 2. What this is about

Night Courier is an app for slow letters. Everyone has three bats. A bat carries one letter and
flies the real distance between your city and your friend's: the further, the longer – at least 20
minutes within the same city, days across a continent.

Letters only travel between people who have both accepted each other as friends. There is no search,
no public profile and no way to write to a stranger.

The rules for using the app are in the house rules, in the app ("Your profile" → "House rules").

## 3. What data I process, and why

### 3.1 Your account

When you sign up, you enter your email address, a password, a username and a display name.

- **Email address.** You sign in with it, and it is how you get a code if you forget your password
  (section 3.10). I also use it to write to you when I need to – for example a warning after a
  report, a message when you have reported a threat (section 3.7), or notice of an important change
  to this policy (section 15). Other users never see your email address.
- **Password.** Only a so-called hash (bcrypt) is stored. Nobody can work your password out from it,
  not even me. The app itself never stores your password.
- **Account details.** Your account has a random user ID and some times: when the account was
  created, when you last signed in, when your email address counts as confirmed and when an email
  about your account was last sent to it (section 3.10) – and, if it comes to that, a ban (section
  3.8).
- **A copy of your names from sign-up.** Supabase also keeps the username and display name you enter
  at sign-up in your account record. Your profile is made from it; after that the copy is not
  needed. A daily job deletes it, at the latest one day after sign-up. Until then it is also in the
  sign-in token on your device (section 5).

**Why:** to give you an account and provide the app. **Legal basis:** Art. 6(1)(b) GDPR – the data
is needed to provide the app to you as the house rules describe.

### 3.2 Your profile and your city

- **Username.** How friends find you: anyone who wants to send you a friend request has to know your
  exact username. It cannot be changed.
- **Display name.** The name your friends see, and anyone you send a request to. You can change it
  in your profile at any time.
- **Your city.** You choose it from a list. The app never asks for your location and does not use
  GPS. From the distance between two cities the server works out how long a bat flies.
- **Moving.** Until a letter has gone to or from you, a new city counts at once, as your first one
  did: there is no flight yet that a move could shorten. After that, a new city only becomes the
  one your bats fly from after 24 hours – otherwise anyone could "borrow" a friend's city for one
  short flight. To make that work, I note on your profile whether a letter has ever gone to or from
  you; the note stays as long as your account, even after the letters themselves are gone. And
  when you change city after that, I store your previous city and when you changed. Once the 24
  hours are over, a daily job deletes both, at the latest two days after the change.
- **Times.** I also store when your profile was created and when it last changed. Setting the note
  about your first letter counts as a change, and so does the daily job's tidying up after a move.

**Legal basis:** Art. 6(1)(b) GDPR.

### 3.3 Friendships and requests

I store who sent whom a request, whether it was accepted, when it was made and when it was accepted.
An open request stays until it is accepted, declined or withdrawn; it does not expire on its own.
When a request is declined or withdrawn, or a friendship is ended or broken off by a block, I delete
the record.

You can make at most 20 new friend requests an hour. To keep to that, I store for your account when
the hour of your latest requests began and how many new requests you made in it – not whom you
asked. A daily job deletes this once that hour began more than a day ago, at the latest two days
after it began; it also goes with your account.

<!-- TO CHECK (legal): the legal basis for the hourly count of friend requests - Art. 6(1)(f) GDPR,
as written below (keeping anyone from flooding others with requests), or Art. 6(1)(b) GDPR, as part
of how the service works. The count is private.friend_request_counts; the daily job is tidy_up. -->

**Legal basis:** Art. 6(1)(b) GDPR; for the count of new requests, Art. 6(1)(f) GDPR – the
legitimate interest in keeping anyone from flooding others with friend requests.

### 3.4 Letters

For each letter I store:

- the text (1 to 2,000 characters),
- who sent it, and to whom,
- which bat carries it,
- which city it flies from and to – as the cities were when it was sent – and the distance,
- when it was sent, when it is due to land, and when it landed,
- when the recipient first opened it. Only the recipient sees this; there are no read receipts,
- a technical reference, so that a letter is not sent twice.

Letters are stored as text in the database. They are encrypted on the way there (HTTPS), and
Supabase encrypts the stored data. But there is no end-to-end encryption. That means: technically,
Supabase and I can read every letter. I read letters only when they have been reported to me
(section 3.7), or when I cannot fix a technical fault any other way.

You can write whatever you like in a letter – including very personal things, such as your health or
your beliefs. I do not analyse letters and use them for nothing but delivering them – unless a
letter is reported (section 3.7). Still, think about what you write: whoever gets your letter can
keep it, copy it or take a picture of it.

Nobody can delete a single letter, neither the sender nor the recipient, and there is no period
after which letters are deleted on their own. A letter stays stored until one of you deletes your
account, or I remove one of the two accounts – then it disappears for both of you. Only when a
letter has been reported does the report keep a copy of it (section 3.7).

<!-- TO CHECK (legal): which legal basis under Art. 9 GDPR covers letters with health, religious or
other special-category data that users write into them themselves? This policy deliberately draws
no conclusion. Also open: whether letters with no period and no way to delete a single letter are
compatible with storage limitation (Art. 5(1)(e) GDPR), or whether a period or a delete button is
needed. -->

**Legal basis:** Art. 6(1)(b) GDPR.

### 3.5 Your bats

For each of your three bats I store whether it is at home or out, and when it last left or came
home. That is how the server makes sure everyone has exactly three bats. While one is flying, the
app shows you whom it is flying to and when it arrives.

**Legal basis:** Art. 6(1)(b) GDPR.

### 3.6 Blocking

When you block someone, I store who blocked whom, and when. Your friendship (or an open request)
ends, they can no longer write to you or ask to be friends, and their letters are hidden from you
until you unblock them. The letters are not deleted.

The blocked person is not told. They will notice that you are no longer friends, though, and the
letters you sent them stay with them. Only you see your list of blocked people ("Blocked couriers").

A block stays until you lift it or one of you deletes your account. Unblocking does not make you
friends again.

**Legal basis:** Art. 6(1)(b) GDPR, because blocking is a feature of the app, and Art. 6(1)(f) GDPR
– the legitimate interest in protecting you from messages you do not want.

### 3.7 Reporting

You can report a letter or a person. A report contains:

- who reported, and who was reported,
- the reason (from a list) and, if you like, a note from you (at most 500 characters),
- a copy of the reported person's username and display name as they were at the time,
- for a reported letter, a copy of its text and when it was sent,
- when the report was made, and later my own note on what I did about it.

A report about you therefore also holds details that do not come from you, but from the person who
reported you: the reason and their note.

**Who sees a report:** only me; it is stored at Supabase (section 7). Not even you can look at your
report afterwards. The person reported is not told who reported them – unless the law requires me
to. But a letter has only one recipient: if I act on a reported letter, its sender may guess who
reported it.

When you report, "also block" is already switched on. You can switch it off if you still want to get
letters from that person. If you report the same letter again, or the same person again without a
letter, before you close the app or sign out, it starts as you left it the last time.

**What I do with a report:** I read every report. Depending on what happened, I do nothing, send the
person a warning to the email address of their account, or remove their account (section 3.8). If
it is about a threat, I suspend the reported account at once, but remove it only a week later.
Before that, I write to the person who reported it, at the email address of their account: every
letter between the two of you goes with the other account, and they should be able to keep copies
first. If you blocked the person when you reported them – which happens unless you switch it off –
their letters are hidden from you (section 3.6). To make copies, unblock them first: "Your profile"
→ "Blocked couriers" → "Unblock". You can block them again afterwards, from one of their letters.
With threats or possible crimes, I may pass a report on to the police, together with the reported
account's sign-in data as far as it is still stored by then: its sessions, with an IP address, and
its entries in the sign-in log, with one where recorded (section 3.9).

**How long:** a report is deleted automatically 180 days after it was made – whether it has been
dealt with or not. If either person deletes their account before then, the report still stays until
then: without the deleted person's user ID, but with the copied names, the copied letter text and
the note. Otherwise someone could take back a threat, along with the only proof of it, by deleting
their account. If I pass a report on to the police, the police keep their copy under their own
rules, beyond the 180 days too; I delete my own exported copy after handing it over.

<!-- TO CHECK (legal): what applies, alongside Art. 6(1)(f) GDPR, to passing a report - and the
reported account's sign-in data - to the police voluntarily. Under the FADP: whether it is
compatible with the purpose that was recognisable (Art. 6(3) FADP; the policy already names it as a
purpose) or justified by an overriding interest (Art. 31 FADP). This used to name § 24 BDSG (change
of purpose), written for an operator in Germany; whether the BDSG applies at all to a controller in
Switzerland (§ 1(4) BDSG) is a question for legal advice. None of this is cited. Also: which police
- those in Switzerland, or those in the country of the person threatened. The email alert for new reports that GO-LIVE
suggests is content-free by its instructions; as long as it stays so, it does not belong here. -->

**Legal basis:** Art. 6(1)(f) GDPR. My legitimate interest – and that of everyone who uses Night
Courier – is preventing and dealing with abuse, protecting people, especially children and young
people, and keeping evidence a victim might need. Where I have to hand a report over because the law
requires me to, the legal basis is Art. 6(1)(c) GDPR.

### 3.8 Removed and banned accounts

If someone breaks the house rules seriously or repeatedly, I remove their account. Their profile,
bats, friendships, blocks and every letter the account sent or received are then deleted – on both
sides. If it is about a threat, I suspend the account at once, but nothing is deleted yet. I
remove it a week later, so that the person who reported it can keep copies first (section 3.7).

A suspended account stops working at once: it can no longer write to anyone, change its name or
city, read its letters or see its friends, and it cannot be deleted in the app. The app says that
the account has been suspended, and offers to sign out or to contact me; if it is your account and
you want it deleted, write to me. Signing in to it is answered as if the password were wrong, and a
code for a new password (section 3.10) as if the code were wrong, so that the app does not tell
anyone who merely knows the email address what has become of the account. If the app takes neither
your password nor a new code, write to me. Letters the suspended account sent that are still in the
air land as usual, and its friends can still send it letters: refusing their letters would tell them
of the suspension.

So that the same person cannot simply sign up again with the same email address, I ban the
account's sign-in when I remove it; signing in with that address is then answered as for a
suspended account. The account record then stays at Supabase: the email address, the password hash
and the times from section 3.1. It is kept for **two years from the removal**; then a daily job
deletes it. Its sessions end sooner: a daily job deletes each once it has gone unused for 90 days,
and a banned account can no longer use them. Its entries in the sign-in log are deleted once they
are 30 days old (section 3.9).

This ban is only for accounts removed for breaking the rules. An account deleted for any other
reason – by its owner, by me at its owner's request, or by me in the cases in sections 3.10 and
10 – leaves no ban behind: its
email address can be used again at once.

<!-- TO CHECK: this section follows private.remove_account and the runbook (docs/GO-LIVE.md,
"Handling a report"): remove_account sets the ban to now() + private.ban_period(), two years from
the removal, after which "tidy-up" deletes the sign-in and its identities. For a threat, the runbook
suspends first (the same update, a week earlier) and removes a week later; the removal starts the
two years afresh. "Two years from the removal" holds only as long as nobody bans for longer by hand.
Keeping the account record with its password hash is deliberate: without it the ban could be got
round. The sessions end after 90 days unused, like any others (tidy_up). That a refused renewal does
not count as use was seen on the local stack on 14 November 2026 and on the hosted project on 26
December 2026: a renewal GoTrue refuses for the ban changes neither updated_at nor refreshed_at of
the session (gdpr-records.md V7). What the police are to have of them, the runbook exports in the
week between the suspension and the removal. Other deletions set no ban: the user's own, and the
operator's at someone's request, which is "select private.delete_account('<id>');" (gdpr-records.md
5.4) and never the dashboard's Authentication → Users → Delete user. A suspended account: the
database refuses it at once (private.caller() and the trigger on profiles, migration
20261114120000_suspended_accounts.sql), except for reading its own profile row, the bare rows of its
friendships and the list of cities until its access token runs out, within the hour;
delete_own_account refuses it; send_message does not look at whether the recipient is suspended
(operator decision: refusing would tell the friends). The app shows REFUSALS.account_suspended
(src/lib/rpc-error.ts) with Sign out and Contact (src/features/profile/account-closed.tsx), and
answers "user_banned" at sign-in as a wrong password and at a code as a wrong code (signIn and
checkCode in src/features/auth/auth-context.tsx): GoTrue looks for the ban before it looks at the
password or the code, and on 26 December 2026 the hosted project (v2.200.0) said so even to a code
nobody had been sent. So whoever asks the sign-in server directly is told (section 4). GoTrue still
sends a banned account the reset email (seen on the local stack, v2.197.0). -->

<!-- TO CHECK (legal): a suspended person who asks for their account to be deleted - whether the
request must be met before the removal a week later, or the letters and sign-in records kept for
the reporter and the police may wait for it (Art. 17(3)(e) GDPR, legal claims; likewise under the
FADP). -->

**Legal basis:** Art. 6(1)(f) GDPR – the legitimate interest in protecting everyone else from
someone who was removed for breaking the rules.

### 3.9 Sign-in, sessions and logs

Keeping you signed in and the app safe creates technical data at Supabase. Every request the app
makes to the server carries your IP address and a technical label for your device, operating system
or browser (the so-called user agent).

- **Sessions.** Each sign-in creates a session with your IP address, user agent and times. When you
  sign out ("Sign out"), the app asks the server to delete your sessions, for all your devices, and
  signs you out on this device – with the browser version, in this browser – within a few seconds,
  whether or not the server has answered by then. Another device or another browser that is still
  signed in keeps working until its sign-in would next be renewed – for up to an hour – and then has
  to sign in again. Sessions are also deleted with your
  account. A session that has not been used for **90 days** – on a device where you have not opened
  the app for that long – is deleted by a daily job; there you sign in again. If the server does
  not hear of your sign-out – without a network, for example – your sessions there stay until that
  job deletes them; this device's only until you next sign in on it, if you have not closed the app
  in between, since the app then tells the server. If you delete the page's data in your browser, or
  the browser does so by itself (section 5), the server does not hear of that either, and the session
  stays there until the job deletes it. To end them all sooner, sign in and out once more. If you
  lose a phone, sign in and out on another device – the sign-in on the lost phone then stops working
  within the hour – or write to me.
- **Sign-in tokens.** While the app is open, your sign-in is renewed about once an hour. Each
  renewal creates a new token, and the old one stops working. Tokens are kept at most as long as the
  session they belong to.
- **Sign-in log.** Supabase logs events such as sign-up, sign-in, sign-out, every renewal of your
  sign-in, requesting a new password and changing it, each with your user ID, email address, time
  and, where recorded, IP address. It shows when you used the app. A daily job deletes every entry
  after 30 days. When you delete your account, or I delete it – at your request, or in the cases
  in sections 3.10 and 10 – your entries are deleted with it at once. Only an account I remove
  for breaking the rules keeps its entries until they are 30 days old (section 3.8).
- **Server logs.** Supabase logs the requests to the server: time, IP address, the rough area (town,
  region, country) and network operator worked out from it, technical details of the connection, the
  user agent, your user ID and the ID of your session, the address called (when you change your
  city, it contains the number of the city your bats set off from at the moment, or that no letter
  has gone to you or from you yet) and the result; when you sign up, sign in or are sent an email
  about your account, also your email address. Error messages of the database come on top; if you
  choose a username at sign-up that is taken, it stands there. The area is only rough and is not the
  city you chose in the app; the app does not use it. Letters, notes, display names and passwords
  are not in the logs. Supabase deletes them automatically after one day.

<!-- TO CHECK:
- Sessions: checked on the local Supabase stack on 4 November 2026. Each sign-in adds a row to
  auth.sessions (with IP address and user agent) and to auth.refresh_tokens; the app's sign-out
  (scope "global") deletes both, for every device. On 26 December 2026 it ended all the account's
  sessions on the hosted project too (GoTrue v2.200.0, locally v2.197.0). The app waits at most 5
  seconds for the answer (SERVER_SIGN_OUT_WAIT_MS in src/features/auth/auth-context.tsx) and then
  signs the device out regardless; a request already sent may still reach the server, and for a
  session whose token had run out the app tells the server once more when the client is done
  (tellServerAfterAll), which reaches it only if the network is back by then. A session the server
  has still not heard the end of - that try, or for a fresh token the client's own logout, got no
  answer - the app tells it of by itself (scope "local") at the next sign-in on the device, as long
  as the app has not been closed (owedToServer): the sentence on this device's session. For that the
  app keeps the session in memory, at most until it is closed, never stored (letGo and owedToServer
  in the same file; section 5). "For up to an hour": an access token another device already holds
  stays good at the database API until it expires (jwt_expiry = 3600 in supabase/config.toml),
  because nothing there looks for the session; shown on the local stack on 17 November 2026 with a
  signed token that had no session at all. Supabase Auth itself refuses such a token, and no renewal
  is possible.
- Sign-in tokens: GoTrue's automatic cleanup (replaced tokens after 24 hours) only runs when
  GOTRUE_DB_CLEANUP_ENABLED is set; the default is "false", and locally it is off. If it is on for
  the hosted project, the sentence can read: "Supabase deletes replaced tokens after 24 hours."
- Sign-in log: the 30 days and the deletion with the account come from the migration
  20261104120000_privacy_housekeeping.sql (tidy_up, delete_own_account), checked against the local
  stack's real GoTrue on 4 November 2026. On the hosted project the postgres role has the privilege
  (tidy_up returned an empty list on 26 December 2026), but the log is not written there until the
  operator switches it on in the dashboard: new projects have it off (docs/GO-LIVE.md, "Setting up
  the hosted project", step 2). If it stays off, take the paragraph on the sign-in log out here, its
  row out of section 9 and its mentions out of 3.7 (what may go to the police after a threat), 3.8
  and 11, in both languages, and likewise off the help page (support-page.md, both halves), out of
  google-play.md, sections 6 (the answers, "Why nothing is shared", the deletion text and the
  paragraph after it) and 8, and out of app-store.md, sections 3, 7 and 8; in
  scripts/build-store-pages.test.mjs, the number in assert.equal(page.length, …) then goes down by
  one in both places. Supabase then keeps these events only in its server logs. delete_own_account
  finds the entries by payload->>'actor_id', and so does private.delete_account, the operator's
  deletion at someone's request. Entries that name a person without that id were seen on the local
  stack only where the operator had done something to the account through the dashboard or the admin
  API (user_signedup, user_modified, user_deleted): they name the person in payload->'traits', and
  go with the statement in gdpr-records.md 5.4, step 3, or else after 30 days. ip_address is empty
  locally, hence "where recorded"; whether the hosted project fills it in is to be checked once the
  log is on.
- Server logs: the one day is that of the free Supabase plan
  (https://supabase.com/docs/guides/observability/logs, looked up on 26 December 2026;
  gdpr-records.md V8). If the project changes plan, change it here, in sections 9 and 11, on the
  help page and in google-play.md. What is in them was read off the hosted project's logs (26
  December 2026); letter texts, notes, display names and passwords were searched for there and not
  found. The "technical details of the connection" are a TLS fingerprint, a score for whether the
  request is automated, the referer and the client's name; the database log also has the text of a
  statement that failed. Where the logs are kept: sections 7 and 8. -->

**Legal basis:** Art. 6(1)(b) GDPR as far as your sign-in is concerned. Otherwise Art. 6(1)(f) GDPR:
my legitimate interest is running the app safely and reliably, spotting attacks and abuse, and
finding faults.

### 3.10 Emails from Night Courier

At the moment Night Courier cannot send you codes by email, because sending email is not set up yet.
If you forget your password, write to me from the email address of your account; I will then give
you a code to type into the app with your new password. If an email does come after "I forgot my
password", it is Supabase's and contains a link instead of a code. Do not open it: the app cannot
use it.

Once sending is set up, the only emails Night Courier sends you automatically are about your
account: a code to set a new password when you ask for one, and – once that is switched on – a code
to confirm your email address at sign-up. These emails contain no link. You type the code into the
app. It has 8 digits, works once and for a day, and only the newest one counts. No newsletters, no
ads. When I write to you myself (section 3.1), the email comes from my mailbox (section 3.11).

At the moment, an email address is not yet confirmed at sign-up. If someone has used your email
address for an account without your knowledge, write to me, and I will delete that account. Once
confirmation is switched on, a daily job deletes every sign-up whose email address is still not
confirmed 7 days after the last code sent to confirm it, profile and all. If you sign up with your
address yourself before then, the code that confirms it makes that account yours: confirming the
address deletes the password set before, and the app gives the account the password and the
display name you chose – or, if the account has another username, deletes it and sets up yours in
its place, with a new code. If you
use "I forgot my password" for such an account instead, its code deletes the account, and you can
then sign up. If the answer to your code is lost on the way – the connection breaks just then –
your address can be confirmed without the app having given the account your password and names.
You then set a password with "I forgot my password", and the account keeps the username and display
name it had: if they are not the ones you chose, delete the account in your profile and sign up
again, as the app tells you.

<!-- TO CHECK: the first two paragraphs hold until the app's templates are on the hosted project,
which takes them only with custom SMTP. Until then it sends Supabase's own emails, two an hour, with
a link and no code, by Supabase's documentation only to members of the Supabase organization. Do not
count on that: on 26 December 2026 the project also reported one to another address as sent; whether
it arrived was not seen. The operator makes the code by hand (docs/GO-LIVE.md, "A forgotten
password, while there is no email"). Why nobody should open such a link stands there under "Known
gaps already logged".

What is to change, and when (the steps are those of docs/GO-LIVE.md, "Before a second person can
sign up: custom SMTP"):
- Once the app's templates are on the project (step 3), even while confirmation is still off: strike
  the first paragraph, and let the second begin again as it did before 26 December 2026: "The only
  emails Night Courier sends you automatically are about your account: a code …"; the rest stays as
  it is. Take the sentences on it off the help page too (note 5 in support-page.md), and name the
  email delivery service (note in section 7).
- Once confirmation is on (step 4; enable_confirmations in supabase/config.toml, false today): drop
  "– once that is switched on –" above; replace "At the moment, an email address is not yet
  confirmed at sign-up." with "When you sign up, I send you a code to confirm your email address.";
  replace "Once confirmation is switched on, a daily job deletes" with "A daily job deletes". In
  section 4, replace the sentence "While email addresses … give it away." with "The answers of the
  sign-in server can give it away." (docs/GO-LIVE.md, "Known gaps already logged"). In section 9,
  row "A sign-up whose email address is never confirmed", drop ", once confirmation is switched on".

The 7 days are private.unconfirmed_sign_up_lifetime() (tidy_up), counted from
auth.users.confirmation_sent_at, which GoTrue sets with every code it sends to confirm an address -
at sign-up, at "Send the code again" and at a second sign-up - or from the sign-up where no code was
sent (20261121180000_tidy_up_ages.sql). An account the operator makes by hand without confirming its
address goes after the same week, also while confirmation is off; it cannot sign in. An account the
auth server makes for a sign-in code (/auth/v1/otp, never used by the app) is treated as a sign-up
(the operator's decision). The code's 8 digits and its day are otp_length and otp_expiry = 86400 in
supabase/config.toml, and the templates in supabase/templates say the same; the hosted project took
both values (26 December 2026). If the day ever changes, change it in every place docs/GO-LIVE.md
("Setting up the hosted project", step 2) lists, this section in both languages among them. The auth
server can also send notices of its own, of a changed password or address among others
([auth.email.notification]); supabase/config.toml turns none of them on, and the hosted project had
them all off on 26 December 2026. If one is ever turned on, name it here and give it a template of
the app's without a link, as GO-LIVE says, or turn it off. What makes such an account yours:
finishSignUp and verifyResetCode in src/features/auth/auth-context.tsx, and the migration
20261121160000_confirmation_clears_password.sql. After a lost answer the account stays as the
earlier sign-up set it up (the operator's decision): CodeUnanswered and NAMES_NOT_CHOSEN in
auth-context.tsx, MAY_BE_CONFIRMED in src/features/auth/confirm-email.tsx, and confirmedJustBefore
in src/features/auth/unfinished.ts. -->

<!-- TO CHECK (legal): confirming an address takes over, or deletes, an account that an earlier,
unconfirmed sign-up for it had set up - perhaps someone else's - with its password and name. Whether
that needs a basis of its own beyond Art. 6(1)(b) GDPR, or telling that person. -->

**Legal basis:** Art. 6(1)(b) GDPR.

### 3.11 When you write to me

When you write to me – through "Contact" in the app or to {{CONTACT_EMAIL}}, with a question,
something to add to a report, or a request about your data – I process your email address, your name
if it is in the email, and what you write. My mailbox is with Microsoft (Outlook.com). I keep your
message as long as I need it for your request, and delete it afterwards.

<!-- TO CHECK (operator decision): state a fixed period, e.g. "at the latest six months after your
request has been dealt with", and put the same period into section 9. Note: a personal Outlook.com
mailbox runs under Microsoft's consumer terms; Microsoft is not a processor there, and there is no
Art. 28 GDPR agreement for it. Whether that is enough for handling reports and data protection
requests: TO CHECK; likewise under the FADP (processing by a processor, Art. 9 FADP). -->

<!-- TO CHECK (legal): "legally required to answer" rests, for people in the EU, on the GDPR itself,
otherwise on the FADP (Art. 25 FADP). Art. 6(1)(c) GDPR needs an obligation under EU law or the law
of an EU member state (Art. 6(3) GDPR); see the comment in section 6. -->

**Legal basis:** Art. 6(1)(b) GDPR when it is about your account; Art. 6(1)(c) GDPR when you
exercise your data protection rights, because I am then legally required to answer; otherwise Art.
6(1)(f) GDPR – my legitimate interest in answering questions and dealing with reports.

### 3.12 Test versions: in the browser, through TestFlight and Google Play

Night Courier is only available as a test version: as a page in the browser, on the iPhone through
Apple's TestFlight app, and on Android through Google Play's internal testing. Apple and Google
process data for this under their own privacy policies – about your Apple Account or Google account,
for example.

- **In the browser:** you need no account for this but the one with Night Courier. The page is
  hosted by GitHub; what GitHub receives when you open it is in section 7, and what your browser
  stores in section 5.
- **TestFlight:** Apple shows me when the app was installed and opened, crash reports with the
  device model and iOS version, and feedback you send through TestFlight – text and screenshots.
  Please make sure a screenshot shows no letter you do not want to share. What else I see about you
  as a tester depends on how you were invited.
- **Google Play:** for internal testing, I add the email address of your Google account to a list of
  testers in the Google Play Console. Google also shows me reports of crashes and frozen app
  screens, with the device model and Android version.

I delete your address from the list of testers as soon as you write to tell me you no longer want
to test. How long Apple and Google keep their data is set by their own policies.

<!-- TO CHECK: when building with LAUNCH_STATE=live, name only the ways that exist for others on that
day. On 27 December 2026 there was only the browser version, and only for the operator.
Besides: what App Store Connect shows about public-link testers; which fields TestFlight feedback
and crash reports contain; whether Google's pre-launch reports run on internal testing and create
accounts on the hosted project (if so: switch them off, or mention them here); Apple's and Google's
retention periods. -->

**Legal basis:** Art. 6(1)(b) GDPR, to make the app available to you, and Art. 6(1)(f) GDPR – my
legitimate interest in finding and fixing crashes.

### 3.13 What I do not collect

- **Your age.** At sign-up you only confirm that you are at least 13 and, if you are under 16, that
  a parent or guardian has said yes. This is not stored.
- **Your device's location, the address book on your phone, photos, camera or microphone.** The app
  does not ask for access to any of them. The server logs do hold the rough area worked out from
  your IP address, though (section 3.9). (The city you choose from a list is described in section
  3.2, and your friends, requests and blocks in the app in sections 3.3 and 3.6. In the privacy
  labels Apple and Google show in their stores, these appear under "Location" and "Contacts".)
- **Device or advertising IDs, push tokens, cookies.** The app has none, in the browser either.
- **Analytics, advertising, tracking, crash reporting from inside the app.** The app contains no
  such components. It connects only to the Night Courier server at Supabase; in the browser, the app
  itself also comes from GitHub (section 7). When you tap "Contact" or "Privacy policy", your mail
  app or your browser opens.

## 4. What others can see

- **Your email address** – no other user; only you, me as the operator, and Supabase as my
  processor.
- **When you send someone a request**, they see your username and your display name. You see only
  their username until they accept.
- **Your friends** see your username, your display name, your city with its country, and how long a
  bat takes to reach you.
- **Anyone you have exchanged letters with** sees, on each letter, your username, your current
  display name, and the cities it flew from and to – even after you are no longer friends, for as
  long as the letter exists. If you change your display name, old letters show the new one too.
- **Anyone who sends you a letter** sees when it landed, but never whether or when you opened it.
- **Anyone who has blocked you** sees you by your username only, not your display name.
- **Anyone who tries your username** can find out that it exists – by sending a friend request to
  it, or by trying to sign up with it. Usernames can be guessed: a request to a name nobody has is
  refused, but not counted. One account can make at most 20 new requests an hour (section 3.3), and
  each request shows you the sender's username and display name. They learn nothing more from that
  until you accept.
- **Anyone who knows your email address** can find out whether it has a Night Courier account.
  While email addresses are not yet confirmed at sign-up (section 3.10), trying to sign up with it
  says so; after that, the answers of the sign-in server can still give it away. They learn nothing
  else about your account from that, unless I have suspended or removed it (section 3.8): the
  sign-in server gives that away too, to anyone who asks it without the app.
- **Other users** do not see whom you have blocked or reported (although that person may guess,
  sections 3.6 and 3.7), whether you are online, or whether you are writing.

Your random user ID also reaches the app of everyone who is your friend, has sent you a request or
received one from you, has exchanged letters with you, or has blocked you. The iPhone and Android
apps do not show it; in a browser it is in the address of some pages, and so in the browser's history
too (section 5).

## 5. What is stored on your device

- On your device the app stores your sign-in (the "session"). It contains an access token with your
  user ID and your email address, a token for renewing the sign-in, and some details of your
  account. Until the copy of your names from sign-up has been deleted (section 3.1) and your sign-in
  has been renewed once after that, those names are in it too.
- **In the iPhone app** it is in the iOS keychain, readable only while the iPhone is unlocked, and
  only on this device: it does not move to a new iPhone, not even with a backup; you sign in again
  there. It may stay in the keychain after the app is deleted – sign out first if you want to be
  sure.
- **In the Android app** it is encrypted with the Android Keystore. It is excluded from backups and
  from transfer to a new device.
- **In a browser**, on a phone too and as a page on the home screen, it is in the storage the
  browser gives the page (localStorage), with no encryption of its own: there is no keychain there.
  So whoever can use your browser is signed in as you. Use the browser version only on a device you
  trust, and sign out if other people use it too. Every browser has a sign-in of its own, and the
  page on an iPhone's home screen has one more. The one in Safari is deleted by Safari itself once
  you have used Safari on seven days without using Night Courier in it.
- While you are using a code (section 3.10), the app also keeps a note beside the session of what
  the code is for: your email address and, when you are signing up, the username and display name
  you typed – never your password. If the app is closed after the code has signed you in but before
  that is done, it carries on the next time it opens. The note is kept where the session is, and
  deleted once your account is set up or your password saved, when you sign out or sign in with your
  password, and when the app opens without a sign-in for that address.
- When you sign out, the app deletes the session and that note from your device, even if the
  server cannot be reached at that moment. After you delete your account, it does so as soon as it
  knows that the deletion went through. Until you close the app, it may still keep the session in
  its memory – it does not store it – to make sure the sign-out holds: if the server could not be
  reached, the app tells it at your next sign-in.
- Apart from that, the app stores nothing on your device. Letters, drafts, friend lists and reports
  are on the device only while the app is open. A letter you have started is gone when you close the
  app or sign out. In the browser, the app is closed too when the page is loaded again; a phone does
  that by itself when the page has been in the background for long.
- What your device does by itself is outside the app: the app switcher can show a picture of an open
  letter, for example, the keyboard learns words you type, and a password manager may offer to save
  your password. A browser keeps the app's files, and in its history the addresses of the pages;
  such an address can hold the random identifier of a letter or a person, but no name, no email
  address and nothing from a letter. It may also remember what you type into a field, such as your
  email address, so that it can offer it to you again or bring the page back after a crash; with a
  letter and with the note to a report, the app asks it not to, though not every browser heeds that.
  And what the app deletes from the browser's storage, the browser sometimes removes from your
  device for good only after a while.

<!-- TO CHECK: whether keychain entries survive deleting the app (iOS). For the iPhone sentence, see
note 5 at the top. The note of what a code is for is the entry night-courier.unfinished
(src/features/auth/unfinished.ts), in the same storage as the session (authStorage in
src/lib/session-store.ts); it is written before the code is checked. Unsent letters and the "also
block" choices are kept in memory only (src/features/messages/drafts.ts,
src/features/safety/safety.ts) and forgotten at every sign-out. The session kept in memory after a
sign-out: letGo in src/features/auth/auth-context.tsx, set when the server had not confirmed the
sign-out within five seconds and after every account deletion, so that a renewal of that session
arriving later is ended rather than taken; and owedToServer, a session the server never heard the
end of, told with scope "local" at the next sign-in (tellServerOwed). Neither is written anywhere.
"Apart from that, the app stores nothing": the device is not to put an answer of the server's into a
cache either, and every request tells it so (platformFetch in src/lib/guarded-fetch.ts). Looked at
in the browser and read in the source for Android; TO CHECK for the iPhone, on the first build:
whether Cache.db in the app's folder has the answer in it after the profile was opened. Cookies
(section 3.13): every answer of the server's brings one from Cloudflare; the same place in the code
leaves it out, on a phone and in the browser. The letter and the note to a report tell the browser
not to remember them (src/components/text-field.tsx). -->

## 6. Legal bases at a glance

These are the legal bases under the GDPR. The FADP does not require such a basis for every
processing (section 1).

- **Art. 6(1)(b) GDPR (contract):** everything needed to provide the app to you – account, profile,
  city, friendships, letters, bats, blocking, sign-in and the emails about your account.
- **Art. 6(1)(f) GDPR (legitimate interests):** security (sessions and logs), dealing with abuse
  (reports, warnings, removing accounts, the hourly limit on friend requests), keeping reports for
  180 days, keeping removed accounts banned for two years from the removal, passing a report to the
  police voluntarily, crash reports, and visits to the web pages and the browser version on GitHub
  Pages (section 7). The interests behind them: a safe app, protecting the people who use it –
  children and young people above all – and evidence for victims.
- **Art. 6(1)(c) GDPR (legal obligation):** where the law requires me to hand data over, for example
  to the police, a public prosecutor or a court, and when I answer your requests about your data
  protection rights.

<!-- TO CHECK (legal): Art. 6(1)(c) GDPR covers only obligations under EU law or the law of an EU
member state (Art. 6(3) GDPR). An obligation under Swiss law, such as an order of a Swiss authority
or a Swiss court, is not one; clarify whether Art. 6(1)(f) GDPR then applies, and reword this point
if need be. -->

## 7. Who receives your data

I do not sell data and do not pass it on for advertising. The only recipients are:

- **Supabase Pte. Ltd. (Singapore).** Supabase runs the database, sign-in, server and logs for me,
  as a processor under Art. 9 FADP and Art. 28 GDPR, on the basis of a data processing agreement.
  Supabase, Inc. (USA) helps with operation and support. My project runs in Supabase's Zurich region
  (Switzerland), on servers of Amazon Web Services. Every request from the app goes first through
  the network of Cloudflare, Inc. (USA), which passes it on to the server. By Supabase's own
  account, the server logs (section 3.9) are kept in data centres in the EU. Supabase uses further
  sub-processors and publishes a list of them:
  https://supabase.com/legal/customer-resources/subprocessor-list. Privacy policy:
  https://supabase.com/privacy
- **Email delivery.** If an email about your account comes at the moment, Supabase itself sends it
  (section 3.10). Once sending is set up, an email delivery service takes that over as my processor;
  which one will then be named here. It receives your email address and the code in the email, and
  keeps a log of what it sent.
- **Microsoft.** Microsoft runs my mailbox (Outlook.com), and so receives what you write to me and
  what I write to you – under its own privacy statement:
  https://privacy.microsoft.com/en-us/privacystatement
- **Apple and Google.** They distribute the test versions (section 3.12), under their own privacy
  policies: https://www.apple.com/legal/privacy/ and https://policies.google.com/privacy
- **GitHub, Inc. (USA).** The web pages {{PRIVACY_POLICY_URL}} and {{SUPPORT_URL}} and the browser
  version of the app are hosted on GitHub Pages. When you open them, GitHub receives your IP
  address, your user agent and the address of the page, as any web server does, and keeps your IP
  address in logs, for the security and operation of the service (legal basis: Art. 6(1)(f) GDPR – a
  web page cannot be delivered without them). With the browser version, this happens when you open
  it or load it again, and when it fetches a picture after that, not at every step inside it. The
  address can then hold the random identifier of a letter or a person, but no name and no email
  address. Your sign-in, your profile and your letters do not go to GitHub: your browser gets those
  straight from Night Courier's server. None of these pages sets cookies or loads anything else from
  other sites. How long GitHub keeps its logs is set by its own privacy statement:
  https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- **The police and other authorities** – only if I pass on a report, with the reported account's
  sign-in data (section 3.7), or the law requires me to hand data over.
- **Other users** see what section 4 describes.

Receiving no data about you: Expo, a service I use to build the app, and GeoNames, where the list of
cities comes from – the list is in Night Courier's database, and GeoNames is never asked.

<!-- TO CHECK:
- Supabase: who the contract is with, what Supabase, Inc. does, where the logs are kept and the list
  of sub-processors (version of 12 October 2026) are known only from search excerpts of 26 December
  2026; the pages themselves could not be opened. That every request goes through Cloudflare shows
  in the headers of the hosted project's answers. Read the contract and the list and keep them as
  PDFs (gdpr-records.md 5.1). That there is a data processing agreement is true: the DPA is part of
  Supabase's Terms of Service and applies without a signature, demonstrably since 25 November 2026
  (5.1); a build with LAUNCH_STATE=live asks for that date as DPA_SINCE (docs/GO-LIVE.md, "Where the
  web pages live"). Whether it has the standard contractual clauses: section 8.
- Email delivery: name the chosen provider (gdpr-records.md 5.1), with where it is based and a link,
  once sending goes through it, and not before: until then it receives nothing. The first two
  sentences above then read: "The emails about your account (section 3.10) are sent by … as my
  processor." In section 4 it then stands beside Supabase, too, among those who see the email
  address. Its data processing agreement comes signed by the provider and needs no signature (5.1).
  If it is based or processes in the USA, name it in section 8 too, with its safeguard, and put how
  long it keeps its sending log into section 9. Deleting an account does not reach that log
  (gdpr-records.md V10), so it then also belongs to what remains: in section 11, on the help page
  and in google-play.md's deletion text, each in both languages. The number in
  assert.equal(page.length, …) in scripts/build-store-pages.test.mjs then grows by one in both
  places.
- Microsoft: whether Microsoft's consumer privacy statement is the right one for a personal
  Outlook.com mailbox.
- GitHub Pages: how long GitHub keeps visitors' IP addresses (if it states a fixed period, write it
  in above); whether GitHub acts as a controller in its own right or as a processor (there is no
  data processing agreement for a free personal account); open and check the link to GitHub's
  privacy statement (it could not be reached on 5 November 2026 and was written in from memory).
  When building the pages, check that they really set no cookies and load nothing from other
  sites: no web fonts, scripts, images, analytics or embeds from elsewhere, and no Jekyll theme that
  fetches such things. Whether GitHub is certified under the Data Privacy Framework: section 8. -->

## 8. The countries your data is processed in

- **Switzerland.** The database is in Zurich (Supabase region eu-central-2), so in the country I
  live in. Keeping it there is not a disclosure abroad for me. For people in the EU and the EEA:
  Switzerland is not in the EU, but the European Commission has found that it offers an adequate
  level of data protection: Decision 2000/518/EC, which remains in force under Art. 45(9) GDPR. In
  its review of January 2024, the Commission found that Switzerland's level of protection is still
  adequate.
- **EU.** By Supabase's own account, the server logs (section 3.9) are kept in data centres in the
  EU. For the countries of the EU, the Federal Council has recognised an adequate level of data
  protection (Art. 16(1) FADP).
- **Singapore and the USA (Supabase).** The company my contract is with, Supabase Pte. Ltd., is
  based in Singapore; Supabase, Inc. and Cloudflare, Inc. (section 7) are US companies. Where staff
  or systems of these companies access data from there, for maintenance or support for example, or a
  Supabase sub-processor processes data there, data goes to these countries. This is safeguarded by
  the European Commission's standard contractual clauses, fixed contract terms that protect data
  going abroad. They are part of the data processing agreement with Supabase, with an addendum for
  Switzerland (Art. 16(2) FADP; for people in the EU and the EEA, Art. 46(2)(c) GDPR). You can ask
  me for a copy of the clauses.
- **USA (Microsoft and GitHub).** Data also goes to Microsoft (my mailbox, section 3.11) and GitHub
  (the web pages and the browser version, section 7); both are US companies. For companies certified
  under the Swiss-US Data Privacy Framework, the Federal Council has recognised an adequate level of
  data protection, in effect since 15 September 2024 (Art. 16(1) FADP). For people in the EU and the
  EEA, as far as the two are certified under the EU-US Data Privacy Framework, the European
  Commission's adequacy decision of 10 July 2023 applies (Implementing Decision (EU) 2023/1795, Art.
  45 GDPR).
- **Apple, Google, Microsoft and GitHub** may also process data in the USA and other countries. How
  they safeguard it is set out in their own privacy policies.

<!-- TO CHECK:
- Supabase: that the DPA has the EU standard contractual clauses (Module Two) and an addendum for
  Switzerland (Schedule 2, with the FDPIC as the authority), and that the logs are kept in the EU,
  is known only from search excerpts of 26 December 2026. Check in the copy kept (gdpr-records.md
  5.1), also whether the addendum has the adjustments with which the FDPIC recognised the clauses
  (Art. 16(2)(d) FADP), and whether they cover sub-processors such as Cloudflare: the paragraph on
  Singapore and the USA, and the offer of a copy, rest on it. Supabase's own impact assessment for
  these transfers: https://supabase.com/downloads/docs/Supabase+TIA+250314.pdf
- EU: the countries recognised are listed in Annex 1 of the Data Protection Ordinance (DPO). That
  all countries of the EU are among them is known from a search excerpt of an FDPIC document (26
  December 2026); look at the list itself. Which country of the EU the logs are kept in is not
  known.
- For Microsoft, GitHub, Inc., Apple, Google and Cloudflare, Inc., look up on
  dataprivacyframework.gov whether they are certified under the Swiss-US Data Privacy Framework
  (and, for the EU, the EU-US Data Privacy Framework), and write the result in here: certified, or
  which contractual safeguard applies instead. For Microsoft (personal Outlook.com mailbox) and
  GitHub (free account) there is no contract I signed myself; if they are not certified, clarify
  with legal advice whether an exception under Art. 17 FADP applies or another service is needed.
- If a Supabase sub-processor (list in section 7) processes data in yet another country, name it
  here, with its safeguard. Cloudflare has data centres in many countries; which ones the requests
  go through is to be checked.
- If I pass a report to police outside Switzerland (section 3.7), that is a disclosure abroad: name
  the country here, with its basis under Art. 17 FADP (gdpr-records.md, sections 2 and 6.23). -->

## 9. How long I keep data

| What                                             | How long                                                                                                                           |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Account, profile, city, bats                     | until you delete your account, or I remove it                                                                                      |
| Copy of the names from sign-up                   | at most one day (section 3.1)                                                                                                      |
| Previous city and time of a move                 | at most two days after the change (section 3.2)                                                                                    |
| Whether a letter has gone to or from you         | as long as your account (section 3.2)                                                                                              |
| Letters                                          | until you or the other person deletes their account, or I remove one of the two; there is no period                                |
| Friendships and requests                         | until ended, declined or withdrawn, or until an account is deleted                                                                 |
| Count of your new friend requests in an hour     | until a daily job deletes it, at the latest two days after that hour began, or with your account (section 3.3)                     |
| Blocks                                           | until you lift them, or until an account is deleted                                                                                |
| Reports                                          | 180 days from the report, even if an account is deleted before then                                                                |
| Reports passed to the police                     | with the police, under their rules; I delete my exported copy after handing it over                                                |
| Account record of a banned, removed account      | two years from the removal, then deleted automatically (section 3.8)                                                               |
| Sessions                                         | until you sign out and the server hears of it, or the account is deleted; otherwise a daily job deletes it once unused for 90 days |
| Sign-in tokens                                   | at most as long as the session                                                                                                     |
| Sign-in log                                      | 30 days; your entries go at once when you delete your account or I delete it at your request (section 3.9)                         |
| A sign-up whose email address is never confirmed | 7 days after the last code sent to confirm it, once confirmation is switched on (section 3.10)                                     |
| Server logs at Supabase                          | one day, then deleted automatically (section 3.9)                                                                                  |
| Database backups                                 | none at present; Supabase's free plan makes none automatically                                                                     |
| Emails to me                                     | as long as I need them for your request                                                                                            |
| List of testers on Google Play                   | until you write to tell me you no longer want to test                                                                              |

<!-- TO CHECK: the server logs' one day and the missing backups are those of the free Supabase plan
(looked up on 26 December 2026, gdpr-records.md V8 and V9; on backups
https://supabase.com/kb/faqs/platform/free-plan-backups). If the project changes plan, or the
operator makes a copy by hand, write the period in here, in section 11, on the help page and in
google-play.md. The row on backups stays even while there are none: the app speaks of them when an
account is deleted, and points to this policy (src/app/(app)/profile.tsx). While Supabase has the
project paused no daily job runs, and the periods above grow by the length of the pause; what the
operator does about it is still to be decided (docs/GO-LIVE.md, "Traps to diarise"). -->

## 10. Children and young people – and their parents

- Night Courier is for people aged **13 and over**. Anyone **under 16** needs the permission of a
  parent or guardian. The house rules say so. I chose 16 because it is the highest age any EU
  country sets under Art. 8 GDPR for agreeing to an online service on one's own. Swiss law sets no
  fixed age; what counts there is whether someone has the capacity of judgement.
- I do not check or store anyone's age. At sign-up, it is only confirmed.
- The app is built so that strangers cannot write to anyone: letters only travel between people who
  have both accepted each other as friends. Someone who knows the exact username can send a friend
  request; it shows only their username and display name, and they can be blocked and reported.
  There are no public profiles, no ads and no tracking. Sexual content involving anyone under 18, or
  sent to anyone under 18, is forbidden. Anyone who breaks that rule should expect me to remove
  their account.
- **What parents can do:** read this policy and the house rules with their child; delete the account
  together with their child ("Your profile" → "Delete my account"); and write to me if they have
  questions, want to report something, or their child has created an account without their
  permission. If a child under 16 has an account without permission, I delete it when the parents
  ask. Before that, I may ask questions to make sure the request really comes from the parents. If I
  learn that someone is younger than 13, I delete their account – without keeping their email
  address banned (section 3.8 is only for accounts removed for breaking the rules).
- Good to know: when an account is deleted, all its letters are gone. Anyone who wants to keep a
  letter – as evidence, for example – should take a screenshot first.

<!-- TO CHECK: whether a parent's permission under 16 must legally be consent under Art. 8 GDPR, or
whether Art. 6(1)(b) GDPR is enough (and what the rules on contracts with minors say, in Switzerland
Art. 19 of the Civil Code on minors with capacity of judgement). This policy deliberately draws no
conclusion. 16 is not an age that a particular country sets for this operator, but the highest
limit under Art. 8 GDPR (Germany among others); the FADP names no age, what counts is the capacity
of judgement (Art. 16 Civil Code). Deleting an account when the parents ask is an operator
decision: confirm it. No one under 13 is admitted, in the USA or anywhere (COPPA concerns children
under 13; whether the rule, with the deletion, is enough: legal check). The account of anyone under
13 is deleted without a ban ("select private.delete_account('<id>');", or the user's own deletion),
not with private.remove_account and not with the dashboard's Delete user; gdpr-records.md 5.4 has
the steps. -->

## 11. Your rights

Under the GDPR you have these rights:

- **Access (Art. 15):** you can find out what data I hold about you, and get a copy.
- **Rectification (Art. 16):** you can change your display name and city yourself, in your profile.
  Your username cannot be changed. For your email address, write to me.
- **Erasure (Art. 17):** you delete your account yourself, in the app: "Your profile" → "Delete my
  account". It happens at once and cannot be undone. It deletes your account, your profile, your
  bats, friendships and blocks, every letter you sent or received – on the other people's side too –
  and your entries in the sign-in log. What remains afterwards: reports (up to 180 days, section
  3.7), server logs (one day, section 3.9), emails between you and me, what Apple or Google hold
  about your test version (section 3.12), and what GitHub logged when you opened the browser version
  (section 7). A suspended account cannot be deleted in the app; then write to me (section 3.8).
- **Restriction (Art. 18):** you can ask me to only store some data for now and not use it otherwise
  – while it is being settled whether it is correct, for example.
- **Data portability (Art. 20):** you can get the data you gave me in a common, machine-readable
  format. There is no export button in the app; write to me.

<!-- TO CHECK (legal): usernames cannot be changed (operator decision of 21 November 2026; the API
roles may update only display_name and city_id on profiles, and the operator does not change one
either). This used to say "For your username or email address, write to me." Whether that holds
against a request to rectify a username (Art. 16 GDPR, Art. 32(1) FADP): one the person chose is
not inaccurate as such. -->

**Under the Swiss FADP** you have similar rights: access (Art. 25 FADP – free of charge, and
normally within 30 days), getting your data handed over or transferred (Art. 28 FADP) and
rectification (Art. 32(1) FADP). You can also demand, in court if need be, that a particular
processing stops, that I do not pass your data on to third parties, or that I delete it (Art. 32(2)
FADP).

**Complaint.** The authority responsible for me is the Federal Data Protection and Information
Commissioner (FDPIC), Feldeggweg 1, 3003 Bern, Switzerland, www.edoeb.admin.ch. You can turn to it
if you think I am breaking the FADP. If you live in the EU or the EEA, you can also complain to a
data protection supervisory authority (Art. 77 GDPR), in particular in the country where you live
or work, or where the infringement took place. In Germany, that is the data protection authority of
your federal state. I would rather you wrote to me first, though.

> **Right to object (Art. 21):** where I process data on the basis of legitimate interests (Art.
> 6(1)(f) GDPR), you can object at any time, on grounds relating to your particular situation. I
> then stop processing that data – unless I can show compelling legitimate grounds that override
> your interests, or the processing is for the establishment, exercise or defence of legal claims.
> That may be the case with a report about a threat, for example.

**How:** write to {{CONTACT_EMAIL}}, ideally from the email address you use for Night Courier – so I
can be sure the request comes from you. Otherwise I will ask. I answer within 30 days. It costs
nothing.

## 12. No automated decisions

There are no automated decisions and no profiling within the meaning of Art. 22 GDPR. The server
does work out automatically how long a bat flies, but that is not a decision about you. Reports,
warnings and removing accounts are decided by me, a human.

## 13. Security

- Every connection between the app and the server is encrypted (HTTPS); the app does not even open
  an unencrypted connection to the server.
- Supabase encrypts the stored data (AES-256).
- Passwords are stored only as a hash.
- The rules on who may see what are enforced by the database itself, not just by the app. Everyone
  can reach only their own data and what section 4 describes.
- The app contains only a public key, which opens no personal data without signing in; it never
  contains the administrative key.
- In the iPhone and Android apps, your sign-in is kept in the keychain or keystore. A browser, a
  phone's browser too, has no such place (section 5); there, only the app's own components run on its
  pages, and they connect to nothing but Night Courier's server.
- Only I have administrative access to the database (and Supabase, as the technical provider).
- Letters are not end-to-end encrypted (section 3.4).

You can help: use a password you use nowhere else, and sign out on devices other people use too.
Should something still go wrong and data fall into the wrong hands, I will report it to the FDPIC
as soon as possible if it is likely to lead to a high risk for the people affected (Art. 24 FADP),
and, as far as people in the EU and the EEA are concerned, to the competent supervisory authority,
as Art. 33 GDPR requires. Where necessary, I will also tell you (Art. 24(4) FADP, Art. 34 GDPR).

<!-- TO CHECK (legal): which supervisory authority in the EU is competent for a notification under
Art. 33 GDPR when the controller has no establishment in the EU - this also depends on whether a
representative under Art. 27 GDPR is designated (comment in section 1). The thresholds differ: Art.
24 FADP requires a report where a high risk is likely, Art. 33 GDPR already unless a risk is
unlikely. -->

## 14. Do you have to provide data?

No law requires you to give me any data. But without an email address, password, username and
display name you cannot create an account, and without a city your bats cannot fly. What you write
in letters is up to you.

## 15. Changes to this policy

I update this policy when the app or the law changes. The current version is always at
{{PRIVACY_POLICY_URL}}, and in the app under "Privacy policy". I will tell you about important
changes in advance, by email for example.

**Effective: {{EFFECTIVE_DATE}}**
