# Google Play Console: what to type in

Everything Night Courier needs in Google Play Console, ready to copy: creating the app, the store
listing in English and German, App access, Ads, the content rating questionnaire, Target audience
and content (and why Google's Families Policy does not apply), the Data safety form, and a note on
the US children's privacy law (COPPA).

Written on 4 November 2026, and brought up to date on 5 November 2026 with the operator's decisions
of that day: a minimum age of 13, an operator who lives in Switzerland as a private individual, and
web pages on GitHub Pages. Brought up to date again on 21 November 2026 against the reviewed code
(commit 187439c): codes instead of links in emails, moves before the first letter, the limit on
friend requests, what stays on the device, and deleting a suspended account; and on 26 December 2026
with what the hosted project showed: what its logs hold and for how long, and that its emails carry
no code yet. Google's help pages could not be opened from the session this was first written in,
only search summaries of them, so the names of fields and some of the rules below come from those
summaries and from earlier knowledge of Play Console. Google renames fields and changes forms often.
Anything marked **to check** has to be confirmed on screen, or in Google's current help, before it
is relied on.

**Personal data stays out of this file.** This repository is public. Where a field needs the
operator's details, this file names a placeholder, and the real value is typed straight into Play
Console (or into the filled-in web pages, which live only in the site repository described below),
never written here:

| Placeholder              | Means                                                                                                                                                                                                                                                                 |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{{OPERATOR_NAME}}`      | The operator's name, which is also the developer name on Google Play                                                                                                                                                                                                  |
| `{{OPERATOR_ADDRESS}}`   | The operator's postal address: hosted privacy policy (section 1) only; the support page points there                                                                                                                                                                  |
| `{{CONTACT_EMAIL}}`      | The contact address: on the support page, which the app's Contact button opens, and in the privacy policy                                                                                                                                                             |
| `{{PRIVACY_POLICY_URL}}` | The hosted privacy policy, also behind the app's Privacy policy button. Live since 10 November 2026: `https://vnznznznz.github.io/night-courier/privacy-policy.de.html` (German, the binding version), with the English version alongside at `privacy-policy.en.html` |
| `{{SUPPORT_URL}}`        | The support page (`support-page.md`): a public https page with the contact route and the deletion steps; no postal address. Also behind the app's Contact button. Live since 10 November 2026: `https://vnznznznz.github.io/night-courier/`                           |
| `{{EFFECTIVE_DATE}}`     | The date of this version of the privacy policy: the day it was last changed and rebuilt, never one still to come                                                                                                                                                      |

The addresses are named here and in the checklist for reference only. Where a text below
is pasted into Play Console or onto a page, it keeps the placeholder, and the address replaces it
as it is typed in.

**Where the web pages live.** The privacy policy and the support page are published with GitHub
Pages, in the operator's user site: a public repository named `vnznznznz.github.io`, live since
10 November 2026, with Night Courier's pages in its folder `night-courier/` (`index.html` from
`support-page.md`, `privacy-policy.de.html` and `privacy-policy.en.html`). The filled-in pages,
with the operator's name and postal address, exist only in that repository, never in this one.
GitHub, Inc. (USA) hosts them and logs visitors' IP addresses; the pages set no cookies and load
nothing from other sites. `app-store.md`, "Where the web pages live", has the details and what is
**to check** about GitHub. In the app, `EXPO_PUBLIC_PRIVACY_POLICY_URL` and
`EXPO_PUBLIC_CONTACT_URL` stay settings of the EAS environment and are not committed (section 8).

Values that are not personal data but must not be committed either, such as the demo account's
sign-in, are written as `<like this>`. They live in the operator's password manager and in Play
Console.

Related: Apple's forms (`app-store.md`), the privacy policy drafts (`privacy-policy.de.md`,
`privacy-policy.en.md`) and the records of processing (`gdpr-records.md`) sit next to this file. The
Data safety answers below, Apple's App Privacy answers and the privacy policy must describe the same
data; change them together.

---

## 0. Internal testing in one table

GO-LIVE's plan for Android is the **internal testing** track: up to 100 testers, added by the email
address of their Google account, no public listing. What that path needs, and what only a wider
track would:

| Item                                               | Internal testing                                                                                                               | Closed, open or production                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Developer account (25 USD once, identity verified) | Needed                                                                                                                         | Needed                                                                                               |
| The app itself (section 1)                         | Needed                                                                                                                         | Needed                                                                                               |
| Store listing texts and graphics (section 2)       | **To check**: testers reach a store page from the opt-in link, so fill it in anyway                                            | Needed                                                                                               |
| Privacy policy URL (section 3)                     | Needed: Google asks for it before Target audience can be completed                                                             | Needed                                                                                               |
| App access, Ads, content rating, Target audience   | **To check** whether an internal release is blocked without them. Fill them in truthfully anyway                               | Needed                                                                                               |
| Data safety form (section 6)                       | **Exempt**: Google's help says apps active only on internal testing tracks do not need to complete it                          | Needed                                                                                               |
| Account deletion web link                          | Asked inside the Data safety form, so not asked while the app is exempt                                                        | Needed, even though deletion is in the app                                                           |
| Families Policy (section 5)                        | Does not apply, since no age group under 13 is declared, unless Google judges the listing to appeal to children (**to check**) | The same, and the declaration is reviewed                                                            |
| Review before testers get a build                  | **To check**: Google describes internal tests as possibly not subject to the usual policy and security reviews                 | Yes                                                                                                  |
| Closed test with at least 12 testers for 14 days   | Not needed                                                                                                                     | Needed before production access, for personal accounts created after 13 November 2023 (**to check**) |

Internal-testing builds do not expire the way TestFlight builds do (GO-LIVE, "Recommended
distribution").

---

## 1. Creating the app

All apps → Create app.

| Field            | Value                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| App name         | `Night Courier` (13 of 30 characters)                                                                               |
| Default language | English (United Kingdom) – en-GB, the spelling the app's own copy uses                                              |
| App or game      | App                                                                                                                 |
| Free or paid     | Free. Google does not let a free app become paid later, which is fine for an app with nothing to sell               |
| Declarations     | The Developer Program Policies and US export laws. Read both before ticking: section 5 depends on the first of them |

The package name is `com.nightcourier.app` (from `app.json`). The first uploaded bundle fixes it for
good; it can never change or be used again.

A personal developer account is identity-verified with the operator's legal name and address. What
Google Play then shows publicly about a personal account, beyond the developer name, is **to check**
in Play Console's account settings. The hosted privacy policy carries the address anyway (section
1); it is the only one of the operator's pages that does.

**EU trader status.** App Store Connect asks for a declaration under the EU Digital Services Act
before an app is distributed in the EU (`app-store.md`, section 7). Whether Play Console asks for
the same, from when, and whether also for an app only on internal testing, is **to check**. If it
does: a private individual running a non-commercial app would normally declare **non-trader**
(**to check**, with advice if in doubt: whether someone is a trader is a question of EU law, not
Google's). If the answer had to be **trader**, Google would show contact details on the store
listing in the EU; which ones (address, phone, email) is **to check**.

---

## 2. Store listing

Grow users → Store presence → Main store listing (**to check** the menu path). Then add German under
Translations, with the German texts below. The app itself is in English only, and the German texts
say so.

### App name (at most 30 characters)

```text
Night Courier
```

### Short description (at most 80 characters)

English (75 characters):

```text
Slow letters between friends, each carried by a bat over the real distance.
```

German (80 characters, exactly the limit):

```text
Langsame Briefe an Freunde, von Fledermäusen über die echte Entfernung getragen.
```

### Full description (at most 4,000 characters)

Adapted from `app-store.md`, section 5, so that the two stores say the same thing. Google's listing
rules discourage text in capitals, so the headings here are in sentence case. Line breaks are
paragraphs.

English:

```text
Night Courier is a slow way to write to your friends. You don't send messages. You send bats.

You keep exactly three bats. Each one carries a single letter, flies the real distance between your city and your friend's, and cannot fly again until it has come home. A letter to someone across town arrives this evening. A letter across a continent takes days. Nothing is ever delivered instantly.

How it works
• Choose your city from a list. Your bats fly from there. There is no GPS: the app never asks for your location.
• Ask someone to be friends by their exact username. Letters only travel between two people who have both said yes.
• Write a letter of up to 2,000 characters and send it with one of your bats. Watch it fly. When it lands, it waits until your friend next opens the app.
• Moving takes a day once a letter has gone to or from you: after you choose a new city, your bats keep flying from the old one for 24 hours. Before your first letter, a new city counts at once.

What it does not have
• No ads, no purchases, no subscriptions. Three bats come with the account, and there is nothing to buy.
• No read receipts, no typing indicators, no online status.
• No public profiles, no feeds, no search for strangers.
• No push notifications. What has landed is there the next time you look.
• No analytics or tracking in the app.

Safety
• Block anyone, at any time. They are not told, though they will see that you are no longer friends. Their letters are hidden from you until you unblock them.
• Report a letter or a person. Reports go to the person who runs Night Courier. The person you report is not told who reported them, unless the law requires it.
• The house rules have no tolerance for harassment, threats, hate, scams, spam or sexual content nobody asked for, and none at all for sexual content involving or sent to anyone under 18.

Your data
• Delete your account at any time from your profile. Your profile, your friendships and every letter you have sent or received go with it, for your friends as well as for you. Reports stay: each is deleted 180 days after it was made.
• Letters are stored on the server so they can be delivered, and stay there until you or your friend deletes their account. They are not end-to-end encrypted. The privacy policy says who can see what, and everything else that is kept and for how long.

Who it is for
Night Courier is a private, non-commercial project for a small circle of friends. You must be at least 13, and if you are under 16 you need a parent's or guardian's permission.

City data: GeoNames (geonames.org), CC BY 4.0.
```

German:

```text
Night Courier ist eine langsame Art, deinen Freunden zu schreiben. Du schickst keine Nachrichten. Du schickst Fledermäuse.

Du hast genau drei Fledermäuse. Jede trägt einen einzigen Brief, fliegt die echte Entfernung zwischen deiner Stadt und der Stadt der Person, der du schreibst, und kann erst wieder losfliegen, wenn sie zurück ist. Ein Brief quer durch die Stadt kommt heute Abend an. Ein Brief über einen Kontinent braucht Tage. Nichts kommt sofort an.

So funktioniert es
• Wähle deine Stadt aus einer Liste. Von dort fliegen deine Fledermäuse los. Es gibt kein GPS: Die App fragt nie nach deinem Standort.
• Schick eine Freundschaftsanfrage über den genauen Benutzernamen. Briefe gehen nur zwischen zwei Menschen, die beide Ja gesagt haben.
• Schreib einen Brief mit bis zu 2.000 Zeichen und schick ihn mit einer deiner Fledermäuse los. Sieh ihr beim Fliegen zu. Wenn sie landet, wartet der Brief, bis die andere Person die App das nächste Mal öffnet.
• Umziehen dauert einen Tag, sobald ein Brief an dich oder von dir ging: Wenn du eine neue Stadt wählst, fliegen deine Fledermäuse noch 24 Stunden lang von der alten los. Vor deinem ersten Brief gilt eine neue Stadt sofort.

Was es nicht gibt
• Keine Werbung, keine Käufe, keine Abos. Drei Fledermäuse gehören zum Konto, und es gibt nichts zu kaufen.
• Keine Lesebestätigungen, keine Tipp-Anzeige, kein Online-Status.
• Keine öffentlichen Profile, keine Feeds, keine Suche nach Fremden.
• Keine Push-Benachrichtigungen. Was gelandet ist, siehst du beim nächsten Öffnen.
• Keine Analyse- oder Tracking-Dienste in der App.

Sicherheit
• Blockiere jeden, jederzeit. Die Person erfährt es nicht, sieht aber, dass ihr keine Freunde mehr seid. Ihre Briefe sind für dich ausgeblendet, bis du die Blockierung aufhebst.
• Melde einen Brief oder eine Person. Meldungen gehen an die Person, die Night Courier betreibt. Die gemeldete Person erfährt nicht, wer sie gemeldet hat, außer das Gesetz verlangt es.
• Die Hausregeln dulden keine Belästigung, keine Drohungen, keinen Hass, keinen Betrug, keinen Spam und keine sexuellen Inhalte, um die niemand gebeten hat – und erst recht keine sexuellen Inhalte, an denen Minderjährige beteiligt sind oder die an Minderjährige gehen.

Deine Daten
• Du kannst dein Konto jederzeit in deinem Profil löschen. Dein Profil, deine Freundschaften und jeder Brief, den du geschickt oder bekommen hast, werden mit gelöscht, bei deinen Freunden genauso wie bei dir. Meldungen bleiben: Jede wird 180 Tage nach der Meldung gelöscht.
• Briefe werden auf dem Server gespeichert, damit sie zugestellt werden können, und bleiben dort, bis du oder die andere Person das Konto löscht. Sie sind nicht Ende-zu-Ende-verschlüsselt. Die Datenschutzerklärung sagt, wer was sehen kann und was sonst wie lange gespeichert wird.

Für wen
Night Courier ist ein privates, nicht-kommerzielles Projekt für einen kleinen Freundeskreis. Du musst mindestens 13 Jahre alt sein. Wenn du unter 16 bist, brauchst du die Erlaubnis eines Elternteils oder einer erziehungsberechtigten Person. Die App selbst ist auf Englisch.

Städtedaten: GeoNames (geonames.org), CC BY 4.0.
```

Every claim in these texts is something the app does today. Before each new track, check them
against the build again, and especially "no analytics or tracking", "not end-to-end encrypted" and
the 180 days. "Not told who reported them, unless the law requires it" is the house rules' own
wording (`src/app/rules.tsx`), and the same as on the App Store. Do not shorten it to "reports
never reach the person you report": if that person asks for their data (Art. 15 GDPR, Art. 25
DSG), they get what a report says about them, without the reporter (`gdpr-records.md`, 5.3).

### Graphics

Sizes as Play Console has asked for them so far; **to check** on screen.

| Asset             | Requirement                                                                 | Source                                                                                             |
| ----------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| App icon          | 512 × 512 PNG, 32-bit, at most 1 MB                                         | Scale `assets/images/icon.png` (1024 × 1024, drawn by `npm run generate:assets`) down to 512 × 512 |
| Feature graphic   | 1024 × 500, JPEG or 24-bit PNG without transparency                         | Does not exist yet. Draw it from the same artwork (bat, moon, night sky)                           |
| Phone screenshots | At least 2, at most 8; 16:9 or 9:16; each side between 320 and 3,840 pixels | Taken on an Android phone with the demo accounts only: no real person's letters, names or city     |
| Tablet sets       | Not needed                                                                  | The app is phone-only in portrait                                                                  |

### Categorisation and contact details

Store settings (**to check** the menu path):

| Field              | Value                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------- |
| App or game        | App                                                                                                        |
| Category           | Communication. Social also exists, but there is no feed, no profile page and nothing public (**to check**) |
| Tags               | Up to five from Google's list, if asked; pick the ones about messaging or letters (**to check** the list)  |
| Email address      | `{{CONTACT_EMAIL}}`. Required, and shown on the store listing (to testers only, while internal)            |
| Phone number       | Leave empty                                                                                                |
| Website            | `{{SUPPORT_URL}}`                                                                                          |
| External marketing | Untick "advertise my app outside of Google Play", or whatever the option is called now (**to check**)      |

---

## 3. App content

Policy and programs → App content (**to check** the menu path). Google wants the privacy policy, App
access and Ads answered before Target audience and content.

### Privacy policy

`{{PRIVACY_POLICY_URL}}`: the German page on GitHub Pages, `privacy-policy.de.html` (binding),
built from `privacy-policy.de.md`, with the English version from `privacy-policy.en.md` alongside.
The placeholders are filled in only in the site repository. Google's requirements for the page, as
far as they are known here: a public URL that is not geofenced and not a PDF, labelled as a privacy
policy, naming the app or the developer as the store listing does, with a contact point and how
data is kept and deleted (**to check** the current list). The drafts cover all of that. The app
links to the same page from sign-up, the house rules and the profile.

### App access

Choose **All or some functionality in my app is restricted**, then add one set of instructions:

| Field                                   | Value                                                            |
| --------------------------------------- | ---------------------------------------------------------------- |
| Instruction name                        | `Demo account`                                                   |
| Username, email address or phone number | `<play reviewer account email>` (see "Preparing the demo" below) |
| Password                                | `<play reviewer account password>`                               |
| Any other information required          | The text below                                                   |

Leave **unticked** the option that lets Android use these credentials for performance and app
compatibility testing (its wording: **to check**). With it, Google's test robots sign in to the
hosted project and send letters and reports from the demo account.

The code by email in the text is for the time when custom SMTP is set up and email confirmation is
on (section 8). Until then no reviewer is to sign up: leave out everything after the first sentence
of "Account deletion".

```text
Night Courier is a private, non-commercial slow-messaging app for a small circle of friends. Nothing is for sale: no purchases, no ads, no analytics, no push notifications.

On the welcome screen, tap "I already have one" and sign in with the account above. It is already friends with "Demo Friend", who has sent it two letters. Both have landed and are under Letters, on the first screen.

Letters are never instant. Each one flies the real distance between the two friends' cities, and never takes less than 20 minutes. A letter you send during the review may not land while you watch, which is why the demo letters were sent in advance.

Report and block: Letters → a letter from Demo Friend → Report this letter, or Block. Or Friends → tap Demo Friend → Block / Report. Your profile → Safety holds Blocked couriers (each can be reported from there too), the house rules (our terms, with a zero-tolerance clause, agreed to at sign-up), Contact and the privacy policy.

Account deletion: Your profile → Delete my account. Please try it with a new account (Create an account, on the welcome screen), so that the demo account stays usable. A new account is confirmed with the 8-digit code emailed to its address: the app asks for it right after Create account, and the code signs the new account in.

Age: Night Courier is for people aged 13 and over; under 16, only with a parent's or guardian's permission. Sign-up asks for this, and the house rules say it. The target audience is declared as 13 and over to match.
```

#### Preparing the demo

The same steps as for Apple (`app-store.md`, "Preparing the demo"), with a second reviewer account
so that one store's reviewer deleting theirs cannot break the other's:

1. Through the app's sign-up on the hosted project: display name `Play Review`, username
   `play_review`, an email address the operator controls and has made for this, and a generated
   password of at least 8 characters, kept in the operator's password manager. Once email
   confirmation is on, type the 8-digit code from the email into the app, which signs the account
   in; until then it is signed in at once. Choose a city near Demo Friend's, so that letters land
   within the hour.
2. As `demo_friend` (made for Apple; if there is none yet, make it first, as step 2 there says),
   send a friend request to `play_review`, and accept it as Play Review.
3. At least a day before it is needed, send two harmless letters from Demo Friend to Play Review.
   Demo Friend has three bats, and a bat flies again only once it is home, so stagger these letters
   with the ones for App Review.
4. Sign out on every device used for this. The sign-in goes only into Play Console.

As for Apple, make the account through the app's sign-up: one made in the dashboard and left
unconfirmed cannot sign in, and the daily tidy-up deletes it after a week.

Afterwards, resolve any test reports with `resolution = 'play review test'` (GO-LIVE, "Handling a
report"). If the reviewer blocked Demo Friend, unblock in Your profile → Blocked couriers and become
friends again; if they deleted the account, make it again from step 1. A session left unused for 90
days is ended by the daily tidy-up, so a demo account not used for that long simply signs in again.

**Pre-launch reports:** Google's robots may install builds and explore them (Testing → Pre-launch
report). Whether that happens on internal testing is **to check**. If it does, turn pre-launch
reports off in their settings: a robot that taps Create an account would make real accounts on the
hosted project (with email confirmation on, unconfirmed ones, which the daily tidy-up deletes a
week after the last code sent to them). Delete any that appear.

### Ads

**No, my app does not contain ads.** There is no ad SDK, `MONETISATION_ENABLED` is `false` and
tested, and the README's rules forbid advertising.

### Advertising ID

If asked whether the app uses an advertising ID: **No**. No library in the app reads one. **To check**
on the first build, in Play Console's App bundle explorer: that the merged manifest has no
`com.google.android.gms.permission.AD_ID`, and which permissions it does request.

The app itself needs only `INTERNET`. The Android template that `expo prebuild` uses
(`node_modules/expo/template.tgz`, SDK 57) also lists `SYSTEM_ALERT_WINDOW`, `VIBRATE`,
`READ_EXTERNAL_STORAGE` and `WRITE_EXTERNAL_STORAGE` (the last two only up to Android 12L), and
`expo-file-system`, which `expo` depends on, adds the two storage permissions again. Two more come
in where the generated manifest cannot show them: `expo-secure-store` pulls in
`androidx.biometric:biometric:1.1.0`, whose own manifest declares `USE_BIOMETRIC` and
`USE_FINGERPRINT`, and Gradle merges a library's manifest into the app's only when the app is
built. The app never uses biometrics (`requireAuthentication` appears nowhere in `src/`). **Done:**
`app.json` lists all six under `android.blockedPermissions` (the first four since commit
191bc50), and `src/tests/app-config.test.ts` fails if that list changes or `android.permissions`
appears. Expo writes each of them into the app's manifest with `tools:node="remove"`, which takes
it out of the merged manifest too, whichever library asked for it
(`npx expo config --type introspect` shows `INTERNET` and the six removals). One other permission
is expected to stay: `com.nightcourier.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`, which
`androidx.core` declares under every app's own name. It is private to the app (protection level
`signature`), opens nothing to anyone, and must not be blocked. So the merged manifest should keep
`INTERNET` and that one. **To check** on the first build, in App bundle explorer: that it does,
that no other library has added a permission of its own, and that the build still runs. (The two
biometric permissions and the app's own one were traced through the libraries' sources, not seen
in a build: no Android build has been made yet.) The app never asks for any permission at run
time.

### The other declarations

| Declaration                    | Answer                                                                      |
| ------------------------------ | --------------------------------------------------------------------------- |
| Content rating                 | Section 4                                                                   |
| Target audience and content    | Section 5                                                                   |
| Data safety                    | Section 6                                                                   |
| News app                       | No                                                                          |
| Government app                 | No                                                                          |
| Financial features             | None                                                                        |
| Health                         | No health features                                                          |
| COVID-19 apps (if still asked) | No                                                                          |
| Permission declarations        | None expected (**to check** against the built manifest; see Advertising ID) |

---

## 4. Content rating

The questionnaire is IARC's, and it rates the app's own content and features. What users write in a
letter is covered by the question about users interacting, and by the house rules, block and report
that come with it.

1. **Email address:** `{{CONTACT_EMAIL}}`. IARC sends the rating certificate there.
2. **Category:** the one for communication apps. The list has held entries such as "Social
   Networking, Forums, Blogs, and UGC Sharing" and "Utility, Productivity, Communication, or Other"
   (**to check** the current names). Night Courier is one-to-one letters between friends, with no
   feed and nothing published, so communication fits better than social networking.
3. **Questions:**

| Topic                                                             | Answer  | Why                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Violence, including cartoon or fantasy violence                   | No      | None in the app's own words or pictures. The bats only fly.                                                                                                                                                                                                                              |
| Fear or horror                                                    | No      | A cartoon bat under a moon is not horror.                                                                                                                                                                                                                                                |
| Sexuality or nudity                                               | No      | None. The house rules forbid sexual content involving or sent to anyone under 18, and unwanted sexual messages to anyone.                                                                                                                                                                |
| Language: profanity, crude humour                                 | No      | The app's own copy has none.                                                                                                                                                                                                                                                             |
| Controlled substances: drugs, alcohol, tobacco                    | No      | None.                                                                                                                                                                                                                                                                                    |
| Gambling, simulated gambling, contests, loot boxes                | No      | Nothing to win, buy or compete for. Three bats come with every account.                                                                                                                                                                                                                  |
| Users can interact or exchange content (text, images, voice)      | **Yes** | Letters: text between two accepted friends. No images, no voice.                                                                                                                                                                                                                         |
| The app shares the user's current physical location with others   | No      | The app never determines a location and asks for no location permission. The user picks a city from a list, and friends see that city. **To check**: if IARC's wording turns out to cover a self-chosen home city, answer Yes; that adds "Shares Location", which would still be honest. |
| Users can buy digital goods                                       | No      | Nothing to buy.                                                                                                                                                                                                                                                                          |
| Unrestricted internet access; web browser or search engine        | No      | No in-app browser. The two links (Contact, Privacy policy) open fixed addresses in the mail app or the system browser.                                                                                                                                                                   |
| Swastikas or other symbols unconstitutional in Germany (if asked) | No      | None.                                                                                                                                                                                                                                                                                    |
| User content is moderated before others see it (if asked)         | No      | Letters are not checked before they land. The filtering is friendship-gating, report and block, and the operator acts on reports.                                                                                                                                                        |
| News or educational content                                       | No      |                                                                                                                                                                                                                                                                                          |

**The rating this should give:** no content descriptors, and the interactive element "Users
Interact". Most systems should then come out at their lowest tiers (for example PEGI 3, ESRB
Everyone). The USK, since the 2021 reform of the German Youth Protection Act, also weighs risks of
use such as contact with others, and may add a notice such as "Chats" or a higher age. All **to
check**: record what the certificate actually says here.

The content rating describes content; it is not the minimum age. The house rules' minimum of 13
is declared separately, as the target audience (section 5). Google Play has no equivalent of
Apple's "Override to Higher Age Rating" (**to check**); a rating can only be appealed through the
link in IARC's certificate email.

---

## 5. Target audience and content, and the Families Policy

### The answers

- **Target age groups:** tick **13–15, 16–17 and 18 and over**. Nothing under 13: not 5 and under,
  not 6–8, not 9–12.
- Why: the house rules admit no one under 13, and anyone under 16 only with a parent's or
  guardian's permission (`MINIMUM_AGE` and `PARENTAL_PERMISSION_UNDER` in
  `src/constants/config.ts`; sign-up asks for "I am 13 or older"). Play Console has offered the
  groups 5 and under, 6–8, 9–12, 13–15, 16–17, 18 and over (**to check** on screen), so 13–15
  starts exactly at the minimum age, and the declaration says what the app's own terms say. Google
  treats misrepresenting the target audience as a policy violation.
- With no age group under 13 ticked, **Google's Families Policy does not apply** to the app as
  declared. It could come back only if Google judged the store listing to appeal to children
  anyway (**to check**: how Google decides that, and what it then asks for).
- **"Could your store listing unintentionally appeal to children?"** Play Console asks this when no
  group under 13 is ticked (**to check**). Answer it truthfully. The texts in section 2 speak to
  friends writing letters and say the app is for 13 and over. The icon, though, is a cartoon bat
  under a moon, and Google says imagery that looks aimed at children can change its view of the
  audience: draw the feature graphic and choose the screenshots with that in mind. The answer
  given, and anything Google said about it: **not recorded yet**; write it here.
- Teacher Approved or any other programme for children, if offered: do not opt in.
- Ads: none, so Google's rules for ads to children (Families Self-Certified Ads SDKs, a neutral age
  screen before ads) would not arise even if the Families Policy did apply.

### The decision of 5 November 2026

Until 5 November 2026 the minimum age was 12. Play's age groups have no bracket that starts at 12,
so the declaration had to include 9–12, and with an age group under 13 ticked the app fell under
the Families Policy, as an app for a mixed audience of children and older users. Of the policy's
requirements, three could not be met without building something new: the rules for social
features, which apply to child users (under 13). They ask for an in-app reminder to be safe online
before child users exchange free-form information, an adult action before they exchange personal
information, and a way for adults to manage the social features. The options were to build those
three pieces, to raise the minimum age to 13, or to stay on internal testing with 12.

**Decision: the minimum age is 13** (the operator, 5 November 2026; `src/constants/config.ts`, the
house rules and sign-up follow it). So:

- The target audience is 13–15, 16–17 and 18 and over, and the Families Policy does not apply
  (above).
- The three social-feature pieces are not built, and none is planned. Nor are the age question
  and the stored age flag they would have needed: sign-up still only asks for the "13 or older"
  confirmation, and stores nothing (privacy policy, section 3.13).
- Both stores now show the same age: Apple's rating is overridden to 13+, which is exactly the
  minimum age (`app-store.md`, "Age rating").

If Google ever judged the listing to appeal to children, the Families Policy would apply after all,
and with it the three social-feature rules, which the app does not meet. The first answer would
then be to change the listing, not the app. Building the pieces would need a neutral age question
at sign-up, an age flag stored with the account, and adult steps and settings for flagged
accounts: new personal data about children, and a change to the privacy policy and
`gdpr-records.md` with it.

One question stays open, **to check** in the full policy text: whether Google's "child" anywhere
means a country's own age rather than under 13. The age of 16 is the highest any EU country sets
under Art. 8 GDPR for agreeing to an online service on one's own (Germany among them), and it is
why the house rules ask for a parent's or guardian's permission under 16. Swiss law sets no fixed
age; what counts there is the capacity of judgement (Urteilsfähigkeit).

### On internal testing

- The Developer Program Policies apply to every app on Google Play, whatever its track, and the
  target audience declaration with them. Internal testing may change how much Google checks before
  testers install (**to check**), not what has to be true: declare 13 and over there too.
- Invite no Android tester under 13, and anyone under 16 only with a parent's or guardian's
  permission, as the house rules say.
- A tester aged 13 to 15 may have a Google account supervised through Family Link, where Google's
  own minimum age for an unsupervised account in their country is higher (**to check** for
  Switzerland and Germany); a parent then approves app installs. Whether a supervised account can
  join an internal test at all is **to check**. Do not rely on that approval as the parent's
  permission the house rules ask for.

---

## 6. Data safety

While Night Courier is only on internal testing it is **exempt**: Google's help says apps active
only on internal testing tracks do not need to complete the form, and that apps on closed, open or
production tracks must. The answers are prepared here so that moving to another track does not
start from nothing. If Play Console lets the form be filled in now, do it.

The rules these answers follow, from Google's help as summarised (**to check** the wording):

- **Collected** means sent off the device. Data that is only processed on the device is not
  collected.
- An IP address also counts by what is worked out from it: a place is location data, an identifier
  is an ID (Google's developer guide, read on 26 December 2026:
  <https://developer.android.com/privacy-and-security/declare-data-use>).
- Data **processed ephemerally** (held only in memory, for no longer than it takes to answer the
  request in real time) is still declared, and marked as ephemeral. Whether Google then leaves it
  out of the public section, or shows it with that note, is **to check**.
- **Shared** means transferred to a third party. Not counted as sharing: transfers to service
  providers that process data on the developer's behalf, transfers for legal purposes (Google's
  examples: a legal obligation or a government request), transfers that follow an action the user
  started and expects, and anonymous data.
- What Google Play or Apple collect themselves (Android vitals, tester lists, TestFlight data) is
  theirs to disclose (**to check** for Android vitals).

### The questions before the data types

| Question                                                                                  | Answer                                                                | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Does your app collect or share any of the required user data types?                       | **Yes**                                                               |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Is all of the user data collected by your app encrypted in transit?                       | **Yes**                                                               | The app talks only to the Supabase project, over HTTPS. `src/lib/env.ts` refuses any URL that is not https, except local and private-network addresses, which a build for testers never has. The two links open in other apps.                                                                                                                                                                                                                                                                                                                        |
| Which methods of account creation does your app support?                                  | Username and password (**to check** the option's name)                | Sign-up and sign-in are email address and password; once email confirmation is on, the address is confirmed with a code from an email. No third-party sign-in, no anonymous accounts.                                                                                                                                                                                                                                                                                                                                                                 |
| Delete account URL                                                                        | `{{SUPPORT_URL}}`, with the text in "The account deletion page" below | Google wants a web link even when deletion is in the app, so that someone who has uninstalled it can still ask.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Can users ask for some or all of their data to be deleted without deleting their account? | **Yes**, if the support page says so (the text below does)            | By writing to `{{CONTACT_EMAIL}}`. The law gives the right anyway (the GDPR for people in the EU, Art. 17, with its exceptions; the Swiss DSG, which binds the operator, Art. 32), and the deletion page below says how. What can go without the account, by the operator in SQL: for example sign-in log entries or sessions. Single letters are not deleted on request (privacy policy 3.4), and the deletion page says so; the email address, username and display name cannot go while the account exists. Answer No if the page does not say it. |
| Independent security review (optional)                                                    | No                                                                    | None has been done.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

### Every data type, answered

**Required or optional:** a type is optional only where someone can use everything Night Courier is
for without it. Shared is **No** for every type, as answered for internal testing; see "Why nothing
is shared" below, which has to be settled before any other track.

| Category                 | Data type                                                              | Collected | Ephemeral | Required or optional | Purposes                                                                                 | What it is, from the data inventory                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------- | --------- | --------- | -------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Location                 | Approximate location                                                   | **Yes**   | No        | Required             | App functionality                                                                        | The city chosen from a list; during a move, which takes a day once a letter has gone to or from the account, the previous city and the time of the move; each letter's origin and destination city. Google's definition (an area of at least 3 km², "such as the city a user is in") fits a chosen city. Supabase's logs also hold, for a day, the rough area (town, region, country) worked out from the IP address. That changes no answer: by the rule above it would be this type, which is declared already; the app does not send it, and nobody uses it.                                                                                                                                    |
| Location                 | Precise location                                                       | No        |           |                      |                                                                                          | No GPS, no location permission.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Personal info            | Name                                                                   | **Yes**   | No        | Required             | App functionality; Account management; Fraud prevention, security, and compliance        | The display name, which friends, correspondents and anyone the user sends a request to see. The copy typed at sign-up is removed from the auth record within a day. A report keeps it as it was. The username is declared under User IDs only, as in Apple's label (`app-store.md`).                                                                                                                                                                                                                                                                                                                                                                                                               |
| Personal info            | Email address                                                          | **Yes**   | No        | Required             | Account management; Developer communications; Fraud prevention, security, and compliance | Sign-in; the codes, sent by email, that confirm the address and set a new password; the operator's email about a report (a warning, or to the reporter after a threat), notice of an important change to the privacy policy (its section 15), and keeping a removed account from signing up again (two years from the removal). Never shown to other users.                                                                                                                                                                                                                                                                                                                                        |
| Personal info            | User IDs                                                               | **Yes**   | No        | Required             | App functionality; Account management; Fraud prevention, security, and compliance        | The account id (UUID) and the username. Other users see the username only through a friendship, a request, a letter or a block; the id reaches their app too, which does not show it (privacy policy 4). Blocks and reports hold ids; a report keeps the username as it was.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Personal info            | Address; Phone number                                                  | No        |           |                      |                                                                                          | Never asked for.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Personal info            | Race and ethnicity; Political or religious beliefs; Sexual orientation | No        |           |                      |                                                                                          | Never asked for. Letters are free text and may hold anything; they are declared as messages (**to check** that this is how Google wants free text handled).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Personal info            | Other info                                                             | No        |           |                      |                                                                                          | Age is never stored: the sign-up toggle stays on the device. The password is stored only as a bcrypt hash, for sign-in (**to check** whether Google expects credentials declared anywhere).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Financial info           | All types                                                              | No        |           |                      |                                                                                          | Nothing to buy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Health and fitness       | All types                                                              | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Messages                 | Emails; SMS or MMS                                                     | No        |           |                      |                                                                                          | The app reads and sends no email or SMS. Account emails come from Supabase or the mail provider.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Messages                 | Other in-app messages                                                  | **Yes**   | No        | Required             | App functionality; Fraud prevention, security, and compliance                            | Letters: the text (up to 2,000 characters), sender, recipient, bat, cities, distance, and when it was sent, landed and opened (the last shown only to its recipient). Plain text on the server, not end-to-end encrypted. A reported letter is copied into its report.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Photos and videos        | All types                                                              | No        |           |                      |                                                                                          | The app has no images. Avatars are not built.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Audio files              | All types                                                              | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Files and docs           | Files and docs                                                         | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Calendar                 | Calendar events                                                        | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Contacts                 | Contacts                                                               | **Yes**   | No        | Required             | App functionality; Fraud prevention, security, and compliance                            | The friend list, friend requests and blocks: the social graph inside the app, which Google's definition includes. The phone's address book is never read.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| App activity             | App interactions                                                       | **Yes**   | No        | Required             | App functionality; Account management; Fraud prevention, security, and compliance        | No analytics, but the server keeps: sign-in times and sessions (a session unused for 90 days is deleted); a session refresh about once an hour while the app is open, so a record of when it was in use; when each letter was opened; when each bat left or came home; the sign-in log (30 days); whether a letter has ever gone to or from the account, which decides whether a move counts at once (until the account is deleted); how many new friend requests the account made in the current hour, for the limit of 20 (deleted by the daily tidy-up once that hour began more than a day ago, at the latest two days after it began). That Google wants these last two here is **to check**. |
| App activity             | In-app search history                                                  | **Yes**   | **Yes**   | Required             | App functionality                                                                        | What is typed into the city search, and the username in a friend request. Answered and not stored; both travel in request bodies, not in the URLs the server logs record. A friend request that succeeds is stored, as Contacts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| App activity             | Installed apps                                                         | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| App activity             | Other user-generated content                                           | **Yes**   | No        | Optional             | Fraud prevention, security, and compliance                                               | Reports: the reason, the reporter's note (up to 500 characters), and the names as they were. Kept 180 days, even after either account is deleted.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| App activity             | Other actions                                                          | No        |           |                      |                                                                                          | Blocks and reports are declared above.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Web browsing             | Web browsing history                                                   | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| App info and performance | Crash logs                                                             | No        |           |                      |                                                                                          | No crash reporting in the app. Android vitals are Google's.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| App info and performance | Diagnostics                                                            | **Yes**   | No        | Required             | App functionality; Fraud prevention, security, and compliance                            | The IP address and user agent stored with every sign-in session, and Supabase's logs, kept for one day: per request the time, IP address, the rough area and network operator worked out from it, technical details of the connection, user agent, account and session id, and the address called (with the account id and, when a city is saved, the id of the city the bats leave from, or that no letter has gone yet); the email on auth events; and the database's error messages (one holds the username, if it was taken at sign-up).                                                                                                                                                       |
| App info and performance | Other app performance data                                             | No        |           |                      |                                                                                          |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Device or other IDs      | Device or other IDs                                                    | No        |           |                      |                                                                                          | No advertising ID, no Android ID, no push token, no installation id. **To check** whether Google counts the IP address as an identifier here, or the TLS fingerprint in Supabase's logs, which tells one kind of app and system from another, not one phone from another; both are declared under Diagnostics.                                                                                                                                                                                                                                                                                                                                                                                     |

The purposes never include Analytics, Advertising or marketing, or Personalisation. Developer
communications appears only for the email address: the operator writes to users from their own
mailbox when a report or a change to the privacy policy calls for it, never with news or
marketing.

Not declared, because it stays on the device and so is not collected: the session, encrypted with
the Android Keystore, and beside it, only while a code from an email has not yet done its work, a
note of what the code is for – the address, and after a sign-up the username and name typed, never
the password (`src/features/auth/unfinished.ts`). Letters started and not sent, and the last choice
of "Also block", are held in memory only, until the app is closed or the person signs out.

### Why nothing is shared

- **Supabase** (database, sign-in, server, logs), with the companies it uses for that, such as
  Cloudflare, and, once custom SMTP is set up, the **email provider** (Resend) process data on the
  operator's behalf: service providers.
- **Other users** see letters, names and a city because the user befriended them and wrote to them:
  an action the user started and expects.
- **The police** may receive an exported report, and after a threat the reported account's
  sign-in records with it: its sessions (IP address, user agent, times) and its sign-in log
  entries (GO-LIVE, "Handling a report"; privacy policy 3.7). Google's legal-purposes exception
  names a legal obligation or a government request; a referral the operator makes of their own
  accord, about a threat say, is less clearly covered: **to check**. For internal testing the
  answer stays **No**: the app is exempt from the form there. **Before any closed, open or
  production track** this has to be decided: either confirm that the exception covers a voluntary
  referral, or use the fallback and declare **Shared**, for Fraud prevention, security, and
  compliance, for the data types the police may receive: Other in-app messages, Other
  user-generated content, Name, User IDs, App interactions and Diagnostics. The fallback matches
  privacy policy section 7, which names the police as a recipient, and would be honest either way.
  **Decision:** not taken yet; write it here, and in section 9, when it is.
- **Microsoft** hosts the operator's mailbox, through which the operator's emails to users (a
  warning, a notice) go. Google's form is about what the app collects and passes on; whether mail
  the operator writes from a consumer mailbox counts as sharing with Microsoft is **to check**. The
  privacy policy names Microsoft (section 7) either way. Mail a user writes through Contact is sent
  by their own mail app, not by Night Courier.
- **GitHub** hosts the web pages (the privacy policy, the support page and the browser version of
  the app). It receives the IP
  address of anyone who opens them in a browser, as any web host does; that is not data the app
  collects or passes on (**to check** that Google sees it the same way). The privacy policy names
  GitHub as the host of the web pages.
- No advertising, analytics or data broker receives anything.

### What the public section should then show

- **Data shared:** no data shared with third parties, as answered for internal testing. Before any
  other track, the police question above may change this to the six types of the fallback.
- **Data collected:** Location (approximate location); Personal info (name, email address, user
  IDs); Messages (other in-app messages); Contacts; App activity (app interactions, other
  user-generated content); App info and performance (diagnostics). In-app search history too,
  unless Google leaves ephemeral data out (**to check**).
- **Security practices:** data is encrypted in transit; you can request that data be deleted.

Answer again before shipping any build that changes what is collected: crash reporting, analytics,
push notifications, avatars, an age flag (section 5, only if the Families Policy ever applied after
all), or a mail provider that keeps more. The browser version of the app (GO-LIVE, "The browser
version") changes none of the answers here: they are about the app on Google Play, and the server
keeps the same of both.

### The account deletion page

The Delete account URL points here. Google's requirements for the page, as far as they are known
here: it names the app and the developer as the store listing does, shows the steps prominently,
and says what is deleted, what is kept and for how long (**to check** the current list). The page
at `{{SUPPORT_URL}}` (`https://vnznznznz.github.io/night-courier/`, the site repository's
`night-courier/index.html`, live since 10 November 2026) is built from `support-page.md`, whose
"Deleting your account" section
must say the same as the text below, with the placeholders filled in only in the site repository;
keep both in step with the privacy policy's section 9.

English:

```text
Deleting your Night Courier account

Night Courier is a private app run by {{OPERATOR_NAME}}.

In the app
1. Open Night Courier and sign in.
2. Tap Your profile.
3. Tap Delete my account, then Delete.
Your account is deleted at once, and for good.

Without the app
Write to {{CONTACT_EMAIL}} from the email address of your account, and ask for your account to be deleted. If you write from another address, I will ask you to confirm from that one. I delete the account within a month at the latest and tell you when it is done.

What is deleted
Your account and sign-in, your profile (username, display name and city), your bats, your friendships and friend requests, your blocks, and every letter you have sent or received, for the people you wrote with as well as for you.

What is kept, and for how long
• Reports. A report about you keeps your names as they were and any letter of yours it is about; a report you made keeps what you wrote in it. Each report is deleted 180 days after it was made. If I passed a report to the police, they keep their copy under their own rules.
• The sign-in log at Supabase, the app's hosting provider (sign-up and sign-in events, with your email address). A daily job deletes every entry once it is 30 days old; when you delete your account in the app, or I delete it at your request, yours go at once.
• Server logs at Supabase, for one day; then Supabase deletes them automatically.
• Emails between you and me, as long as I need them for what you asked.
• If I removed an account for breaking the house rules, its sign-in, email address included, stays banned for two years from the removal so that it cannot simply sign up again, and is then deleted automatically.
• If you test the Android version: your Google account's email address on my tester list in Google Play Console, until you tell me you have stopped testing. Asking me to delete your account counts. What Google itself keeps follows Google's own terms.
• What GitHub logged when you opened the browser version of the app: your IP address. How long it keeps that is set by its own privacy statement.

Deleting only some of your data
Write to {{CONTACT_EMAIL}} and say what you would like deleted. I will tell you what I can delete while your account stays, and why, if something cannot go. Single letters cannot be deleted on their own: a letter goes only when your account or the other person's is deleted.

Privacy policy: {{PRIVACY_POLICY_URL}}
```

German:

```text
Dein Night-Courier-Konto löschen

Night Courier ist eine private App von {{OPERATOR_NAME}}.

In der App
1. Öffne Night Courier und melde dich an.
2. Tippe auf „Your profile“.
3. Tippe auf „Delete my account“ und dann auf „Delete“.
Dein Konto ist dann sofort und endgültig gelöscht.

Ohne die App
Schreib an {{CONTACT_EMAIL}}, von der E-Mail-Adresse deines Kontos, und bitte darum, dein Konto zu löschen. Schreibst du von einer anderen Adresse, bitte ich dich, es von der Adresse deines Kontos zu bestätigen. Ich lösche das Konto spätestens innerhalb eines Monats und sage dir Bescheid, wenn es erledigt ist.

Was gelöscht wird
Dein Konto und deine Anmeldung, dein Profil (Benutzername, Anzeigename und Stadt), deine Fledermäuse, deine Freundschaften und Anfragen, deine Blockierungen und jeder Brief, den du geschickt oder bekommen hast – bei den Menschen, mit denen du geschrieben hast, genauso wie bei dir.

Was bleibt, und wie lange
• Meldungen. Eine Meldung über dich behält deine Namen, so wie sie damals waren, und einen Brief von dir, um den es geht; eine Meldung von dir behält, was du hineingeschrieben hast. Jede Meldung wird 180 Tage, nachdem sie gemacht wurde, gelöscht. Habe ich eine Meldung an die Polizei gegeben, bewahrt die Polizei ihre Kopie nach ihren eigenen Regeln auf.
• Das Anmeldeprotokoll bei Supabase, dem Hosting-Anbieter der App (Registrierung und Anmeldungen, mit deiner E-Mail-Adresse). Ein täglicher Auftrag löscht jeden Eintrag, sobald er 30 Tage alt ist; löschst du dein Konto in der App oder lösche ich es auf deine Bitte, sind deine sofort weg.
• Server-Protokolle bei Supabase, einen Tag lang; dann löscht Supabase sie automatisch.
• E-Mails zwischen dir und mir, solange ich sie für dein Anliegen brauche.
• Habe ich ein Konto wegen Verstößen gegen die Hausregeln entfernt, bleibt seine Anmeldung samt E-Mail-Adresse zwei Jahre ab dem Entfernen gesperrt, damit es sich nicht einfach neu anmeldet, und wird dann automatisch gelöscht.
• Wenn du die Android-Version testest: die E-Mail-Adresse deines Google-Kontos auf meiner Testerliste in der Google Play Console, bis du mir schreibst, dass du nicht mehr testest. Die Bitte, dein Konto zu löschen, zählt dazu. Was Google selbst speichert, regeln Googles eigene Bestimmungen.
• Was GitHub protokolliert hat, als du die Version der App für den Browser geöffnet hast: deine IP-Adresse. Wie lange es sie aufbewahrt, regeln seine eigenen Datenschutzbestimmungen.

Nur einen Teil deiner Daten löschen
Schreib an {{CONTACT_EMAIL}}, was gelöscht werden soll. Ich sage dir, was ich löschen kann, während dein Konto bleibt, und warum, wenn etwas nicht gehen sollte. Einen einzelnen Brief kann ich nicht für sich löschen: Ein Brief verschwindet erst, wenn dein Konto oder das der anderen Person gelöscht wird.

Datenschutzerklärung: {{PRIVACY_POLICY_URL}}
```

The "kept" list follows the code as of the housekeeping migration
(`20261104120000_privacy_housekeeping.sql`, up to commit acd4efe): sign-in records 30 days and
deleted with the account (by the app's own deletion, and by `private.delete_account` when the
operator deletes it on request), removed accounts banned for `private.ban_period()`, two years from the
removal, and then deleted by the tidy-up. Sessions are not on the list because they go with the
account, both in the app and when the operator deletes it at someone's request
(`private.delete_account`, `gdpr-records.md` 5.4); a removed account's
sessions are deleted by the tidy-up once unused for 90 days, like any others (privacy policy 3.8).
Nor are the count of new friend requests and whether a letter has gone to or from the account:
both go with the profile, as the account goes (`gdpr-records.md` V2 and V3). The single-letter
sentence follows privacy policy 3.4: there is no per-letter deletion, by the user or on request.
"In the app" holds for every account but a suspended one, whose deletion the database refuses
(`gdpr-records.md` V7): its owner writes, as under "Without the app", and the operator decides.
The line on server logs names the free plan's one day, by Supabase's documentation (looked up on 26
December 2026). That plan makes no automatic backups, so none are named; a paid plan would change
both, and a copy the operator makes by hand is a backup too.
When any of that changes, change this list, `support-page.md`, the privacy policy (sections 3.4,
3.7, 3.8, 3.9, 9 and 11) and `gdpr-records.md` together.

---

## 7. US COPPA, for an app not offered in the US

A short note, not legal advice.

- **What it is.** The Children's Online Privacy Protection Act, and the FTC's COPPA Rule, a US law.
  It applies to operators of websites and online services directed to children under 13, and to
  operators who know they collect personal information from a child under 13. Before collecting it
  they need, among other things, verifiable consent from a parent. An email address, a username and
  letters would all count as personal information (**to check** the exact definitions).
- **Why it probably does not reach Night Courier.** The FTC applies COPPA to operators outside the
  US whose service is directed to children in the US or who knowingly collect from children in the
  US (**to check**). Night Courier is neither: it is not listed in any store, it is meant for the
  operator's friends, it is not offered in the US, and since 5 November 2026 it admits no one under
  13, in any country. COPPA's definition of an operator also refers to commercial purposes; whether
  a non-commercial private individual is one at all is **to check**.
- **Why it still matters.**
  - Google's Families Policy names COPPA among the laws an app that targets children must comply
    with. With the target audience declared as 13 and over, that policy does not apply (section 5).
  - On internal testing the operator invites every tester by email, so knows who they are. Whether
    Play's country availability applies to internal tests at all is **to check**.
  - TestFlight's public link works for anyone who has it, and can be passed on. Whether App Store
    Connect can limit TestFlight to some countries is **to check**. Someone under 13 in the US who
    gets the link and confirms the age anyway would be a user under 13 in the US.
- **What to do.** Invite no one under 13, in the US or anywhere: the house rules admit no one
  younger. Do not post the TestFlight link where it could reach children. If the operator learns
  that an account belongs to someone under 13, wherever they live, delete it without a ban
  (`select private.delete_account('<id>');` as in `gdpr-records.md` 5.4 - not
  `private.remove_account`, and not the dashboard's Delete user): the two-year ban is only
  for accounts removed for breaking the rules (privacy policy 3.8). For a child in the US, COPPA
  would also require a parent's verifiable consent, which the app has no way to collect. Build
  nothing for COPPA unless the app is ever offered in the US.

---

## 8. Checklist before the first internal test

- [ ] Play Console developer account (personal, 25 USD once) created and identity-verified.
      Verify its contact email and phone, and sign in at least every 180 days (GO-LIVE, "Traps to
      diarise").
- [x] Hosted Supabase project set up on 26 December 2026 (GO-LIVE, "Setting up the hosted project")
      and tried there the same day with test accounts, report and suspension included, in a browser
      build and not yet on a phone. What is still open there stands in GO-LIVE, "The shortest path
      to friends using it", step 1.
- [ ] The daily tidy-up seen to run by itself: its first run is due on 27 December 2026, at 04:43
      UTC (GO-LIVE, "Setting up the hosted project", step 4, last check). The periods in section 6
      rest on it.
- [ ] The sign-in log switched on in the dashboard (the same section, step 2). Section 6 describes
      it, in the Data safety answers and in the deletion page's text, and so does the privacy policy
      (3.7 to 3.9, 9 and 11); until it is on, they describe a log that is not there. If it stays
      off, strike it in all of them: the comment under the policy's section 3.9 says where.
- [ ] Custom SMTP and email confirmation on before anyone outside the circle of friends signs up, a
      reviewer of Google's included. Put off by the operator on 26 December 2026, for want of a
      domain; an internal test among friends need not wait for it, once they have been told what
      GO-LIVE, "The shortest path to friends using it", step 4, says. With both on, try a sign-up
      and "I forgot my password" with the code emails on a device, as `app-store.md`, section 7,
      describes. Then change the privacy policies and the help page and rebuild the pages, as
      GO-LIVE, "Before a second person can sign up: custom SMTP", steps 3 and 6, says.
- [x] Supabase DPA in force: it is part of Supabase's Terms of Service, needs no signature, and has
      demonstrably applied since 25 November 2026 (`gdpr-records.md` 5.1); a build with
      `LAUNCH_STATE=live` asks for that date as `DPA_SINCE` (GO-LIVE, "Where the web pages live").
      That it holds the safeguard for Singapore and the USA that the privacy policy's section 8
      names, the standard contractual clauses, is known only from search excerpts of 26 December
      2026 and still **to check** in the contract itself (5.1). Until Night Courier starts, every
      page carries the notice that it has not.
- [x] Privacy policy published on GitHub Pages at `{{PRIVACY_POLICY_URL}}`
      (`https://vnznznznz.github.io/night-courier/privacy-policy.de.html`, the English version
      alongside) since 10 November 2026, with the placeholders filled in only in the site
      repository `vnznznznz.github.io`, never in this one, and the database's location named as
      Switzerland. It is the only page with the postal address.
- [ ] The pages rebuilt with `LAUNCH_STATE=live`, `DPA_SINCE=2026-11-25` and the day's date as
      `EFFECTIVE_DATE`, just before anyone but the operator gets an account, a reviewer included,
      once the list in GO-LIVE, "Where the web pages live", is met; the check there then prints 0
      three times. Until then every rebuild uses `LAUNCH_STATE=before-launch`.
- [x] Support page live at `{{SUPPORT_URL}}` (`https://vnznznznz.github.io/night-courier/`, from
      `support-page.md`) since 10 November 2026, with the account deletion text (section 6), and
      without the postal address: it points to the privacy policy for that. Rebuild it whenever
      that text changes (a test holds its list of what is kept to the same words here and there).
- [ ] The EU trader declaration, if Play Console asks for one (section 1): non-trader expected,
      **to check**.
- [ ] App created (section 1), store listing in English and German, icon, feature graphic and
      screenshots (section 2).
- [ ] App content answered: privacy policy, App access, Ads, Advertising ID, the other declarations
      (section 3), content rating (section 4), Target audience (section 5).
- [x] The Families Policy decision taken (section 5): the minimum age was raised to 13 on
      5 November 2026, so the target audience is 13–15, 16–17 and 18 and over, and the Families
      Policy does not apply.
- [ ] In Target audience, the answer to "Could your store listing unintentionally appeal to
      children?" (if asked) given truthfully, and recorded in section 5.
- [ ] Data safety filled in if Play Console allows it (section 6). Required before any other track,
      and so is the decision on sharing with the police ("Why nothing is shared").
- [ ] Pre-launch reports off if they run on internal testing, and the credentials option in App
      access unticked (section 3).
- [ ] First Android App Bundle built with EAS. `eas.json` does not exist yet (GO-LIVE, D). The EAS
      environment has `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` for the hosted
      project, `EXPO_PUBLIC_CONTACT_URL` (the support page, `{{SUPPORT_URL}}`) and
      `EXPO_PUBLIC_PRIVACY_POLICY_URL` (`{{PRIVACY_POLICY_URL}}`): settings of the EAS
      environment, never committed.
- [x] `android.blockedPermissions` in `app.json` for `SYSTEM_ALERT_WINDOW`, `VIBRATE`,
      `READ_EXTERNAL_STORAGE` and `WRITE_EXTERNAL_STORAGE` (section 3, Advertising ID; commit
      191bc50), and for `USE_BIOMETRIC` and `USE_FINGERPRINT`, which `expo-secure-store` brings in
      through `androidx.biometric`. Guarded by `src/tests/app-config.test.ts`.
- [ ] On the first build, the merged manifest checked in App bundle explorer: `INTERNET` and the
      app's own `com.nightcourier.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`, nothing else, no
      `AD_ID`.
- [ ] Internal testing: a tester list (at most 100 Google account email addresses), kept only in
      Play Console, and the opt-in link sent to those people. No one under 13, and anyone under 16
      only with a parent's or guardian's permission. Take testers off the list when they stop
      (privacy policy, section 3.12).
- [ ] The Play demo account ready (section 3), in case Google reviews.

---

## 9. Still to check

Collected from above, so none is lost:

1. Which of the store listing, App access, Ads, content rating and Target audience an internal
   release needs before it can roll out, and whether internal releases are reviewed at all.
2. That apps only on internal testing are still exempt from the Data safety form.
3. The closed-testing rule for production access of new personal accounts (12 testers, 14 days).
4. What Google Play shows publicly about a personal developer account.
5. Menu paths and field names throughout: store listing, store settings, App content, the App
   access credentials option, external marketing, pre-launch reports.
6. Graphic sizes, the category (Communication or Social) and tags.
7. Google's current privacy policy requirements, and the account deletion page requirements.
8. Whether pre-launch reports run on internal testing, and turning them off.
9. The built app's permissions: that the merged manifest keeps only `INTERNET` and the app's own
   `com.nightcourier.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` now that `app.json` blocks the
   other six, that no library adds one of its own, and that there is no `AD_ID` permission; that
   blocking them breaks nothing.
10. The IARC category names, the exact questions, and whether a self-chosen city counts as "shares
    location". The ratings the certificate gives, especially the USK's. That a rating cannot be
    overridden upwards.
11. Play's age groups as shown on screen, whether "appeals to children" is asked, and what follows
    from a Yes.
12. Whether the Families Policy can still reach an app whose target audience is 13 and over: how
    Google decides that a listing appeals to children, and what it then asks for; and whether
    "child" ever means a country's own age rather than under 13.
13. Whether Play Console asks for an EU Digital Services Act trader declaration, also for an app
    only on internal testing, and which contact details it would show for a trader.
14. Google's minimum age for an unsupervised account in Switzerland and in Germany, and whether
    Family Link-supervised accounts can join internal tests.
15. The Data safety definitions: ephemeral processing and whether it shows in the public section,
    the sharing exceptions, how free text, passwords, IP addresses and TLS fingerprints are
    treated, Android vitals, whether a voluntary referral to the police (with the account's sign-in
    records) counts as sharing, whether the operator's mail through a Microsoft consumer mailbox
    does, and that GitHub Pages' visitor logs are outside the form. The police
    question has to be decided before any track beyond internal testing (section 6, "Why nothing
    is shared"): either the exception is confirmed, or the six types are declared Shared for Fraud
    prevention, security, and compliance. Decision: not taken yet.
16. The option name for "username and password" account creation.
17. COPPA: the definitions, its reach to foreign operators, the commercial-purposes question,
    country limits for Play internal tests and for TestFlight.
18. That App interactions is where Google wants whether a letter has gone to or from the account,
    and the count of new friend requests in the current hour (section 6).
19. That the contract with Supabase has the standard contractual clauses for Singapore and the USA
    that the privacy policy names in its section 8 (section 8 here; `gdpr-records.md` 5.1).
