# Verzeichnis von Verarbeitungstätigkeiten – Night Courier

Das Verzeichnis, das der Betreiber als Verantwortlicher für sich selbst führt: nach dem Schweizer
Datenschutzgesetz das Verzeichnis der Bearbeitungstätigkeiten (Art. 12 DSG), zugleich das
Verzeichnis nach Art. 30 Abs. 1 DSGVO. Dazu die technischen und organisatorischen Maßnahmen (TOM),
die der Code tatsächlich umsetzt (Art. 8 DSG, Art. 32 DSGVO), die bekannten Lücken, und eine
Checkliste dessen, was der Betreiber selbst erledigen muss.

**Welches Recht.** Der Betreiber lebt in der Schweiz und betreibt Night Courier als Privatperson,
nicht als Unternehmen (festgehalten am 5. November 2026; die erste Fassung war geschrieben, als
lebte er in Deutschland). Für ihn gilt das revidierte DSG, in Kraft seit dem 1. September 2023. Die
DSGVO gilt zusätzlich für die Daten von Menschen in der EU und im EWR, weil die App ihnen angeboten
wird (Art. 3 Abs. 2 lit. a DSGVO). Die Rechtsgrundlagen unten sind deshalb die der DSGVO (Art. 6);
wo das DSG anders ist, steht es kurz dabei. Artikel ohne Gesetz sind solche der DSGVO. Hinweise auf
das deutsche BDSG stehen nur noch als „zu prüfen“: Sie waren für einen Betreiber in Deutschland
geschrieben, und ob das BDSG für einen Verantwortlichen in der Schweiz überhaupt gilt (§ 1 Abs. 4
BDSG), ist eine Frage für rechtlichen Rat (6.21).

**Stand:** 27. Dezember 2026 (erste Fassung vom 4. November 2026). **Grundlage:** der Datenbestand,
wie ihn der Code ergibt – die Migrationen unter `supabase/migrations`, die App unter `src/`,
`supabase/config.toml` – geprüft am lokalen Stack (Postgres 17, GoTrue v2.197.0). Die Kontolöschung
wurde dort in einer Transaktion getestet, die anschließend zurückgerollt wurde. Eingeschlossen ist
die Migration `20261104120000_privacy_housekeeping.sql` (täglicher Auftrag `tidy-up`, der jeden
Schritt an einer Tabelle von Supabase für sich absichert und die übersprungenen zurückgibt;
`private.remove_account`; Ende unbenutzter Sitzungen nach 90 Tagen), die Schlüsselbund-Einstellung
aus `src/lib/secure-storage.ts`, die gesperrten Android-Berechtigungen in `app.json` und das Runbook
in `docs/GO-LIVE.md` (Commits 67562f9, 3a343b0, 611813b, 665924d, acd4efe und 191bc50). Nach der
Durchsicht des ganzen Projekts am 21. November 2026 gegen den Code bis Commit 187439c nachgeführt:
die Migrationen bis `20261121160000_confirmation_clears_password.sql` (gesperrte Konten, die Grenze
für Freundschaftsanfragen, Umzüge vor dem ersten Brief, das Passwort beim Bestätigen einer Adresse)
und die App mit Codes statt Links in den E-Mails und einem Merkzettel im Schlüsselbund; danach bis
Commit 93c70c3 mit `20261121180000_tidy_up_ages.sql`, das festlegt, ab wann der tägliche Auftrag
zählt (Änderungsverlauf am Ende). Was am 26. Dezember 2026 auf dem gehosteten Projekt zu sehen war
(Postgres 17, GoTrue v2.200.0), steht an seiner Stelle mit diesem Datum.

**Persönliche Daten stehen nicht in dieser Datei.** Dieses Repository ist öffentlich. Wo das
Verzeichnis Angaben zum Betreiber braucht, steht ein Platzhalter: `{{OPERATOR_NAME}}`,
`{{OPERATOR_ADDRESS}}`, `{{CONTACT_EMAIL}}`, `{{EFFECTIVE_DATE}}`, `{{PRIVACY_POLICY_URL}}`,
`{{SUPPORT_URL}}`. Das ausgefüllte Exemplar gehört nicht hierher, sondern in die eigenen Unterlagen
des Betreibers. Art. 30 Abs. 3 DSGVO verlangt die Schriftform, wobei elektronisch genügt; nach Art.
30 Abs. 4 ist das Verzeichnis der Aufsichtsbehörde auf Anfrage vorzulegen.

**„zu prüfen“** markiert jede Angabe, die nicht sicher ist: weil sie vom gehosteten Supabase-Tarif,
von einem gewählten, aber noch nicht eingerichteten Dienst (Resend) oder von einer Entscheidung des
Betreibers abhängt, oder weil die Rechtslage hier nicht abschließend geklärt ist. Abschnitt 6
sammelt alle.

Zusammen ändern: dieses Verzeichnis, die Datenschutzerklärung (`privacy-policy.de.md`, verbindlich,
und `privacy-policy.en.md`) und die Store-Formulare (`app-store.md`, Abschnitt 3; `google-play.md`,
Abschnitt 6). Alle vier müssen dieselben Daten beschreiben.

### Muss es dieses Verzeichnis geben?

**Nach dem DSG:** Art. 12 DSG verlangt das Verzeichnis. Art. 12 Abs. 5 DSG mit Art. 24 der
Datenschutzverordnung (DSV) befreit Unternehmen mit weniger als 250 Beschäftigten und natürliche
Personen davon, es sei denn, es werden umfangreich besonders schützenswerte Personendaten
bearbeitet oder es findet ein Profiling mit hohem Risiko statt (Wortlaut zu prüfen). Night Courier
fragt nach keinen besonders schützenswerten Daten, Briefe können aber welche enthalten; ob das
„umfangreich“ ist: zu prüfen. Das Verzeichnis trotzdem zu führen, ist gute Praxis, und es erfüllt
zugleich Art. 30 DSGVO.

**Nach der DSGVO**, für die Daten von Menschen in der EU: Art. 30 Abs. 5 DSGVO nimmt Unternehmen
und Einrichtungen mit weniger als 250 Beschäftigten aus – aber nicht, wenn die Verarbeitung ein
Risiko für die Rechte und Freiheiten der Betroffenen birgt, **nicht nur gelegentlich** erfolgt oder
besondere Kategorien nach Art. 9 Abs. 1 bzw. Daten nach Art. 10 einschließt. Night Courier
verarbeitet laufend, also nicht nur gelegentlich; nach dem Wortlaut greift die Ausnahme deshalb
nicht. Ob eine Privatperson überhaupt „Einrichtung“ im Sinne von Abs. 5 ist: zu prüfen.

Unabhängig davon ist das Verzeichnis der einfachste Weg, die Rechenschaftspflicht (Art. 5 Abs. 2)
zu erfüllen, und die Grundlage für jede Auskunft und jede Meldung einer Datenpanne.

---

## 1. Verantwortlicher (Art. 12 Abs. 2 DSG, Art. 30 Abs. 1 lit. a)

| Angabe                              | Eintrag                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verantwortlicher                    | `{{OPERATOR_NAME}}`, Privatperson mit Wohnsitz in der Schweiz. Keine Firma, keine Einnahmen                                                                                                                                                                                                                                                                                                                                                                                                       |
| Anwendbares Recht                   | Für den Betreiber das DSG (revidiert, in Kraft seit 1. September 2023). Für die Daten von Menschen in der EU und im EWR zusätzlich die DSGVO, weil die App ihnen angeboten wird (Art. 3 Abs. 2 lit. a DSGVO)                                                                                                                                                                                                                                                                                      |
| Anschrift                           | `{{OPERATOR_ADDRESS}}`. Öffentlich nur in der gehosteten Datenschutzerklärung, Abschnitt 1; die Kontaktseite nennt den Betreiber und verweist für die Anschrift dorthin. Ausgefüllt steht sie nur im Repository der Webseiten (V13), nie in diesem                                                                                                                                                                                                                                                |
| E-Mail                              | `{{CONTACT_EMAIL}}` (steht auf der Kontaktseite, die „Contact“ in der App öffnet, und in der Datenschutzerklärung)                                                                                                                                                                                                                                                                                                                                                                                |
| Kontaktseite                        | `{{SUPPORT_URL}}`: `https://vnznznznz.github.io/night-courier/`, online seit dem 10. November 2026 (V13)                                                                                                                                                                                                                                                                                                                                                                                          |
| Datenschutzerklärung                | `{{PRIVACY_POLICY_URL}}`: `https://vnznznznz.github.io/night-courier/privacy-policy.de.html` (verbindlich; die englische Fassung daneben), online seit dem 10. November 2026, Stand `{{EFFECTIVE_DATE}}`                                                                                                                                                                                                                                                                                          |
| Gemeinsam Verantwortliche (Art. 26) | Keine                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Vertreter in der Union (Art. 27)    | **Zu prüfen.** Der Betreiber hat keine Niederlassung in der EU. Wer dann Menschen in der EU etwas anbietet, muss grundsätzlich schriftlich einen Vertreter in der EU benennen. Die Ausnahme in Art. 27 Abs. 2 lit. a (nur gelegentliche Verarbeitung, ohne umfangreiche Verarbeitung besonderer Kategorien, voraussichtlich ohne Risiko) passt für einen laufenden Briefdienst vermutlich nicht. Rechtlichen Rat einholen (6.22). Bis dahin ist keiner benannt                                    |
| Datenschutzbeauftragter             | Keiner benannt. Nach dem DSG ist ein Datenschutzberater für private Verantwortliche freiwillig (Art. 10 DSG). Nach Art. 37 Abs. 1 DSGVO nicht erforderlich (keine umfangreiche Verarbeitung als Kerntätigkeit). Hier stand früher § 38 BDSG (ein Datenschutzbeauftragter ab 20 Personen, oder immer, wenn eine Datenschutz-Folgenabschätzung nötig ist), geschrieben für einen Betreiber in Deutschland; ob das BDSG für einen Verantwortlichen in der Schweiz überhaupt gilt: zu prüfen (6.21)   |
| Zuständige Aufsichtsbehörde         | Für den Betreiber: der Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB), Feldeggweg 1, 3003 Bern, www.edoeb.admin.ch. Den Meldeweg für Datenpannen dort nachsehen und im privaten Exemplar eintragen (zu prüfen). Menschen in der EU und im EWR können sich außerdem bei der Behörde beschweren, wo sie wohnen (Art. 77 DSGVO). Welche Behörde in der EU eine Meldung nach Art. 33 bekommt, solange es keine Niederlassung und keinen Vertreter in der EU gibt: zu prüfen (6.22) |

---

## 2. Empfänger und Länder im Überblick (Art. 12 Abs. 2 DSG, Art. 30 Abs. 1 lit. d und e)

Die Datenbank liegt in der Schweiz, im Land des Betreibers. Sie dort zu speichern, ist für ihn keine
Bekanntgabe ins Ausland. Ins Ausland gehen Daten dort, wo ein Empfänger im Ausland sitzt, von dort
zugreift oder dort speichert: Der Vertrag besteht mit der Supabase Pte. Ltd. in Singapur, die
Supabase, Inc. in den USA hilft bei Betrieb und Support, jede Anfrage an das Projekt geht zuerst
durch das Netz der Cloudflare, Inc. (USA), und die Server-Protokolle liegen nach Supabases Angabe in
der EU. Nach dem DSG ist das zulässig, wenn der Bundesrat dem Staat ein angemessenes
Datenschutzniveau bescheinigt hat (Art. 16 Abs. 1 DSG; die Liste steht im Anhang 1 der DSV) – für
die Staaten der EU gilt das (zu prüfen), für die USA seit dem 15. September 2024 für Unternehmen,
die nach dem Swiss-US Data Privacy Framework zertifiziert sind, für Singapur nicht (zu prüfen) –,
sonst mit Garantien wie Standardvertragsklauseln (Art. 16 Abs. 2 DSG) oder in den Ausnahmen von Art.
17 DSG. Für die Daten von Menschen in der EU ist die Schweiz ein Drittland mit
Angemessenheitsbeschluss der EU-Kommission (Entscheidung 2000/518/EG, fortgeltend nach Art. 45 Abs.
9 DSGVO; bei der Überprüfung im Januar 2024 bestätigt). Ob die einzelnen US-Unternehmen zertifiziert
sind: zu prüfen (5.1).

Was hier über Supabases Gesellschaften, seine Klauseln und den Ort der Protokolle steht, stammt aus
Auszügen seiner eigenen Seiten, die eine Websuche am 26. Dezember 2026 zeigte
([FAQ zu Datenstandort und Übermittlungen](https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq),
[DPA](https://supabase.com/legal/customer-resources/data-processing-addendum)); die Seiten selbst
waren nicht zu öffnen. Es ist im Vertrag nachzulesen (5.1). Dass Cloudflare vor dem Projekt steht,
zeigten an diesem Tag dessen eigene Antworten.

| Empfänger                                                                                                                            | Rolle                                                                | Was er bekommt                                                                                                                                                                                      | Wo                                                                                                                                                                             | Grundlage für das Ausland                                                                                                                                                                                                                                                                                                               | Stand                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Supabase Pte. Ltd. (Singapur), der Vertragspartner; Supabase, Inc. (USA) hilft bei Betrieb und Support                               | Auftragsbearbeiter (Art. 9 DSG), Auftragsverarbeiter (Art. 28 DSGVO) | Alles in der Datenbank, Anmeldung (GoTrue), API-Gateway, Protokolle, heute auch den Mailversand; Sicherungen, wenn es welche gibt (V9)                                                              | Projekt in `eu-central-2` (Zürich, Schweiz) auf Amazon Web Services; die Protokolle nach Supabases Angabe in Rechenzentren in der EU; Zugriff aus Singapur und den USA möglich | Schweiz: für den Betreiber keine Bekanntgabe ins Ausland; für Menschen in der EU der Angemessenheitsbeschluss (siehe oben). Singapur und USA: die Standardvertragsklauseln der EU im DPA (Modul 2), mit einem Zusatz für die Schweiz (Art. 16 Abs. 2 DSG; Art. 46 Abs. 2 lit. c DSGVO); nach Suchauszügen, im Vertrag nachzulesen (5.1) | DPA gilt nachweislich seit dem 25. November 2026 (Abschnitt 5.1)                                                          |
| Unterauftragsverarbeiter von Supabase, darunter Cloudflare, Inc. (USA) und Amazon Web Services                                       | Unterauftragsverarbeiter                                             | Cloudflare: jede Anfrage an das Projekt und jede Antwort, weil sie durch sein Netz gehen; Amazon Web Services: die Datenbank; die übrigen je nach Dienst                                            | Cloudflare: USA und Rechenzentren in vielen Ländern (zu prüfen); Datenbank: Zürich; die übrigen: zu prüfen                                                                     | Wie bei Supabase: die Standardvertragsklauseln, die Supabase nach seinem DPA weitergibt (zu prüfen)                                                                                                                                                                                                                                     | Liste auf supabase.com lesen (Fassung vom 12. Oktober 2026; Abschnitt 5.1)                                                |
| E-Mail-Versanddienst                                                                                                                 | Auftragsverarbeiter                                                  | Empfängeradresse, die E-Mail mit dem Code, Versandprotokoll                                                                                                                                         | Zu prüfen                                                                                                                                                                      | Zu prüfen                                                                                                                                                                                                                                                                                                                               | Gewählt, noch nicht eingerichtet; erhält noch nichts (Abschnitt 5.1)                                                      |
| Microsoft (Outlook.com-Postfach `{{CONTACT_EMAIL}}`)                                                                                 | Zu prüfen: Verbraucherdienst, vermutlich kein AV-Vertrag             | Was Nutzer, Eltern und andere dem Betreiber schreiben, und was er ihnen schreibt                                                                                                                    | Zu prüfen (auch USA)                                                                                                                                                           | Zu prüfen: nach DSG das Swiss-US Data Privacy Framework, für Menschen in der EU das EU-US Data Privacy Framework (Durchführungsbeschluss (EU) 2023/1795), falls Microsoft dafür zertifiziert ist                                                                                                                                        | In Gebrauch                                                                                                               |
| Apple (App Store Connect, TestFlight, Beta App Review)                                                                               | Zu prüfen: eigener Verantwortlicher                                  | Apple-Konten der Tester, Installations-, Sitzungs- und Absturzdaten, Feedback, die Anmeldung des Demo-Kontos                                                                                        | Zu prüfen (auch USA)                                                                                                                                                           | Nach Apples eigenen Bestimmungen                                                                                                                                                                                                                                                                                                        | Ab der ersten TestFlight-Version                                                                                          |
| Google (Play Console, interner Test)                                                                                                 | Zu prüfen: eigener Verantwortlicher                                  | Testerliste mit E-Mail-Adressen der Google-Konten, Android-vitals                                                                                                                                   | Zu prüfen (auch USA)                                                                                                                                                           | Nach Googles eigenen Bestimmungen                                                                                                                                                                                                                                                                                                       | Ab dem ersten internen Test                                                                                               |
| GitHub, Inc. (USA), GitHub Pages: die Webseiten `{{PRIVACY_POLICY_URL}}` und `{{SUPPORT_URL}}` und die Browser-Version der App (V13) | Zu prüfen: eigener Verantwortlicher oder Auftragsbearbeiter          | IP-Adresse und User-Agent der Besucher und die aufgerufene Adresse; GitHub protokolliert die IP-Adressen für Sicherheit und Betrieb. Nichts aus dem Konto: das holt der Browser direkt bei Supabase | USA (zu prüfen, wo ausgeliefert und protokolliert wird)                                                                                                                        | Zu prüfen: das Swiss-US bzw. EU-US Data Privacy Framework, falls GitHub zertifiziert ist; sonst klären, was trägt (5.1)                                                                                                                                                                                                                 | In Gebrauch seit dem 10. November 2026 (Repository `vnznznznz.github.io`), die Browser-Version seit dem 27. Dezember 2026 |
| Polizei, Staatsanwaltschaft, Gerichte                                                                                                | Empfänger im Einzelfall                                              | Eine exportierte Meldung; nach einer Drohung dazu Sitzungen und Anmeldeprotokoll des gemeldeten Kontos (V6)                                                                                         | Schweiz; zu prüfen, ob es die Polizei im Land der bedrohten Person sein muss                                                                                                   | Geht eine Meldung an eine Polizei außerhalb der Schweiz, ist das eine Bekanntgabe ins Ausland (Art. 16 und 17 DSG): zu prüfen                                                                                                                                                                                                           | Nur bei Bedarf                                                                                                            |
| Andere Nutzer                                                                                                                        | Empfänger im Rahmen der App-Funktionen (Art. 4 Nr. 9)                | Was V2 bis V5 beschreiben: Namen, Stadt, Briefe                                                                                                                                                     | –                                                                                                                                                                              | –                                                                                                                                                                                                                                                                                                                                       | –                                                                                                                         |

Keine Nutzerdaten erhalten: **Expo** (EAS Build bekommt zur Build-Zeit nur den Quellcode und die
`EXPO_PUBLIC_*`-Werte; zur Laufzeit gibt es keinen Kontakt, kein expo-updates, kein Push; ob Expo
Go in der Entwicklung etwas erhält: zu prüfen), **GeoNames** (die Städteliste wurde einmal in eine
Migration übernommen und liegt in der Datenbank; zur Laufzeit wird GeoNames nie gefragt) und
**GitHub als Ort dieses Repositorys und der CI** (beide enthalten nur erfundene Testdaten). Als
Anbieter der Webseiten und der Browser-Version steht GitHub oben in der Tabelle.

---

## 3. Die Verarbeitungstätigkeiten (Art. 12 Abs. 2 DSG, Art. 30 Abs. 1 lit. b bis g)

Für alle Einträge gilt, sofern nicht anders angegeben:

- **Betroffene Nutzer** sind registrierte Personen ab 13 Jahren, darunter Minderjährige: nach den
  Hausregeln von 13 bis 15 mit der Erlaubnis der Eltern oder anderer Erziehungsberechtigter, ab 16
  ohne sie (`MINIMUM_AGE` und `PARENTAL_PERMISSION_UNDER` in `src/constants/config.ts`, entschieden
  am 5. November 2026; vorher 12). Die 16 ist die höchste Grenze, die ein EU-Land nach Art. 8 DSGVO
  dafür setzt, dass man einem Online-Dienst selbst zustimmen kann (unter anderem Deutschland); das
  Schweizer Recht kennt keine feste Grenze, dort kommt es auf die Urteilsfähigkeit an. Das Alter
  wird weder geprüft noch gespeichert; es können also auch Jüngere darunter sein, deren Konto der
  Betreiber löscht, ohne Sperre, sobald er davon erfährt (Datenschutzerklärung 10; 5.4). Niemand
  unter 13 wird zugelassen, in den USA wie anderswo.
- **Speicherort** ist das Supabase-Projekt in Zürich, also im Land des Betreibers: nach dem DSG
  keine Bekanntgabe ins Ausland; für die Daten von Menschen in der EU ein Drittland mit
  Angemessenheitsbeschluss. **Ausland:** Supabase in Singapur und den USA
  (Standardvertragsklauseln), Cloudflare (USA) vor der API und die Server-Protokolle in der EU, wie
  in Abschnitt 2.
- **Rechtsgrundlagen** sind nicht Teil von Art. 30, stehen hier aber, damit Verzeichnis und
  Datenschutzerklärung (Abschnitt 6 dort) nicht auseinanderlaufen. Es sind die der DSGVO. Das DSG
  verlangt nicht für jede Bearbeitung eine Rechtsgrundlage, sondern dass seine Grundsätze
  eingehalten werden (Art. 6 DSG); eine Rechtfertigung (Art. 31 DSG) braucht es erst, wo eine
  Bearbeitung die Persönlichkeit verletzt (Art. 30 DSG). Ob das so stehen bleiben kann: zu prüfen,
  wie in der Datenschutzerklärung (Abschnitt 1 dort). Ob bei Nutzern unter 16 Art. 6 Abs. 1 lit. b
  DSGVO trägt oder eine Einwilligung nach Art. 8 nötig ist, und was das Recht der Verträge mit
  Minderjährigen dazu sagt (in der Schweiz die Urteilsfähigkeit, Art. 16 und 19 ZGB): zu prüfen.
  Weder dieses Verzeichnis noch die Datenschutzerklärung ziehen daraus einen Schluss.
- **TOM:** Abschnitt 4.

### V1 Nutzerkonto, Anmeldung und Sitzungen

- **Zweck:** ein Konto anlegen und seine E-Mail-Adresse mit einem Code bestätigen, anmelden,
  angemeldet bleiben, das Passwort mit einem Code neu setzen, das Konto löschen.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO. Dass die App die Sitzung auf dem Gerät speichert,
  ist für den gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG; geschrieben für
  einen Betreiber in Deutschland – ob das TDDDG oder eine entsprechende Regel für einen Anbieter in
  der Schweiz gilt: zu prüfen). Ebenso der Merkzettel daneben, solange ein Code aus einer E-Mail
  nicht getan hat, wofür er war (Daten unten): Ohne ihn öffnete eine App, die dazwischen
  geschlossen wurde, das Konto, bevor es eingerichtet ist (zu prüfen wie der Satz davor).
- **Betroffene:** Nutzer. Außerdem Personen, deren E-Mail-Adresse jemand anderes ohne ihr Wissen
  registriert hat: Die E-Mail-Bestätigung ist zurzeit aus (`supabase/config.toml`). Ist sie an,
  bleibt eine solche Registrierung unbestätigt, und der tägliche Auftrag löscht sie sieben Tage
  nach dem letzten Code, der ihre Adresse bestätigen sollte (4.5). Ebenso ein Konto, das die
  Anmeldung per Code des Anmeldeservers (`/auth/v1/otp`, von der App nie benutzt) für eine Adresse
  ohne Konto anlegt, mit dem Benutzernamen des Aufrufers oder einem erzeugten: Es wird behandelt wie
  eine solche Registrierung (Entscheidung des Betreibers). Registriert sich die Person, der die
  Adresse gehört, vorher selbst und gibt den Code
  aus der E-Mail ein, macht die App das Konto zu ihrem: Es bekommt das Passwort und den
  Anzeigenamen, die sie eingegeben hat; trug es einen anderen Benutzernamen, löscht die App es und
  legt es mit ihren Angaben neu an, mit einem neuen Code. Bestätigt erst der Code zum Zurücksetzen
  eines Passworts ein solches Konto, löscht die App es, und die Person kann sich selbst
  registrieren (`src/features/auth/auth-context.tsx`, `finishSignUp` und `verifyResetCode`). Geht
  die Antwort auf ihren Code verloren, nachdem er die Adresse bestätigt hat, richtet die App das
  Konto nicht ein: Es bleibt ohne Passwort, mit Benutzernamen und Anzeigenamen der früheren
  Registrierung, und gehört der Person so, sobald sie mit „I forgot my password“ ein Passwort
  setzt. Die App sagt ihr, dass sie es im Profil löschen und sich neu registrieren kann, wenn es
  Namen zeigt, die sie nicht gewählt hat (`NAMES_NOT_CHOSEN`); so hat es der Betreiber entschieden.
- **Daten:**
  - E-Mail-Adresse: `auth.users.email`; Kopien in `auth.identities.identity_data` und dessen
    berechneter Spalte `email`, in `auth.one_time_tokens.relates_to`, solange ein Code zum
    Bestätigen oder Zurücksetzen offen ist, und im `email`-Claim jedes Zugangs-Tokens. Eine
    weitere schreibt GoTrue bei der Registrierung in `auth.users.raw_user_meta_data` (`email`, am
    lokalen Stack gesehen), und damit in das `user_metadata` jedes Zugangs-Tokens. Ändert der
    Betreiber die Adresse eines Kontos, bleibt dort die alte stehen (Lücke L12).
  - Passwort nur als bcrypt-Hash (`auth.users.encrypted_password`). Das Passwort selbst gibt es nur
    im Formular und in der TLS-Anfrage an GoTrue. Wird eine Adresse bestätigt, der ein Code zum
    Bestätigen geschickt worden war, leert die Datenbank den Hash in derselben Anweisung (Trigger
    `users_confirmation_clears_password`, Migration
    `20261121160000_confirmation_clears_password.sql`): Kein Passwort aus der Zeit vor der
    Bestätigung meldet danach mehr an. Die App setzt gleich danach das Passwort, das die Person
    eingegeben hat – bei der Registrierung, beim Anmelden oder als neues Passwort. Bestätigt der
    Betreiber ein solches Konto von Hand, leert das den Hash ebenso, und die Person setzt mit „I
    forgot my password“ ein neues; nur ein Passwort, das er mit der Admin-API setzt – im selben
    Aufruf oder in einem davor –, bliebe, und das nutzt er nicht (GO-LIVE, Ende von „Before a
    second person can sign up“). Ist die Bestätigung aus, wird kein Code geschickt, und der Hash
    bleibt.
  - Eine Kopie von Benutzername und Anzeigename bei der Registrierung
    (`auth.users.raw_user_meta_data`, eine weitere in `auth.identities.identity_data`). Aus ihr
    entsteht das Profil (`handle_new_user()`); danach entfernt der tägliche Auftrag
    `private.tidy_up()` beide Namen aus beiden Stellen, spätestens einen Tag nach der Registrierung.
    Bis dahin stehen sie auch im `user_metadata` der Zugangs-Tokens. Mehr als 4.096 Bytes solcher
    Angaben nimmt die Datenbank nicht an: Eine Registrierung, die mehr mitschickt, wird ganz
    abgewiesen, und über die Grenze wachsen lassen sie sich danach auch nicht (Trigger
    `users_limit_sign_up_details`, `20261114120006_sign_up_details_limit.sql`). Andere Angaben,
    die eine Registrierung an der App vorbei mitschickt, entfernt der Auftrag nicht: Sie bleiben,
    bis zu dieser Grenze, so lange wie das Konto, und mit ihnen in jedem Zugangs-Token (Lücke L13).
  - Kontodatensatz: Nutzer-ID (UUID), `created_at`, `updated_at`, `last_sign_in_at`,
    `email_confirmed_at` (bei abgeschalteter Bestätigung automatisch gesetzt), Token für
    Bestätigung, Zurücksetzen und E-Mail-Wechsel mit ihren `*_sent_at`, `banned_until`,
    `raw_app_meta_data` (Anbieter `email`).
  - Anmeldeidentität (`auth.identities`): `identity_data` mit `sub`, `email`, `email_verified`,
    Anbieter, Zeitpunkte.
  - Sitzungen (`auth.sessions`), eine je Anmeldung: IP-Adresse, User-Agent, `created_at`,
    `updated_at`, `refreshed_at`, `not_after`, `aal`.
  - Refresh-Token (`auth.refresh_tokens`): Bei jeder Erneuerung entsteht eine neue Zeile. Der
    Zugangs-Token gilt 3600 Sekunden, die Rotation ist an, und die App erneuert nur im Vordergrund –
    die Zeilen ergeben also ein Protokoll, wann die App benutzt wurde.
  - Codes aus E-Mails (V10): zum Bestätigen der Adresse `confirmation_token` und
    `confirmation_sent_at`, für ein neues Passwort `recovery_token` und `recovery_sent_at`; je
    offenem Code eine Zeile in `auth.one_time_tokens` (`token_hash`, `token_type`, `relates_to` =
    E-Mail-Adresse, `created_at`). `auth.flow_state` (PKCE) bekommt von der App keine Zeilen: Sie
    nutzt den impliziten Ablauf von supabase-js (`flowType: 'implicit'` in `src/lib/supabase.ts`),
    denn die E-Mails aus den Vorlagen der App tragen nur einen Code und keinen Link (in der
    Durchsicht am lokalen Stack gezählt: keine neue Zeile je Code).
  - Auf dem Gerät: die Sitzung (Zugangs-Token mit Nutzer-ID und E-Mail-Adresse, bis zur ersten
    Erneuerung nach dem Aufräumen auch die Namen von der Registrierung; Refresh-Token; Nutzerobjekt)
    unter dem Eintrag `night-courier.session`, im iOS-Schlüsselbund bzw. verschlüsselt mit dem
    Android-Keystore, über `expo-secure-store`, in Stücken von höchstens 1600 Zeichen. Daneben ein
    Merkzettel unter `night-courier.unfinished` (`src/features/auth/unfinished.ts`), den die App
    schreibt, bevor sie einen Code aus einer E-Mail prüft: wofür der Code ist (Registrierung,
    Anmeldung oder neues Passwort), die E-Mail-Adresse und nach einer Registrierung Benutzername und
    Anzeigename, wie eingegeben; nie das Passwort. Hat der Code die Person angemeldet und wird die
    App geschlossen, bevor getan ist, wofür er war, führt der Merkzettel sie beim nächsten Start
    zurück auf den Bildschirm, der nach dem Code fragte, statt ins Konto. Antworten des Servers soll
    das Gerät nicht aufheben: Jede Anfrage trägt `Cache-Control: no-store` (`platformFetch` in
    `src/lib/guarded-fetch.ts`). Android hält sich daran (im Quelltext von OkHttp nachgelesen); ob
    auch das iPhone, ist zu prüfen (6.14). Cookies nimmt die App nicht an und schickt keine
    (`credentials: 'omit'`, an derselben Stelle): Mit jeder Antwort des Projekts kommt eines von
    Cloudflare (`__cf_bm`, eine halbe Stunde gültig; am 27. Dezember 2026 gesehen), und das `fetch`
    von Expo würde es sonst auf dem Handy behalten (im Quelltext nachgelesen).
  - Im Browser (V13): dieselben zwei Einträge im `localStorage` der Adresse
    `https://vnznznznz.github.io`, im Klartext (4.1, Lücke L10), und nur im Arbeitsspeicher, wo der
    Browser den Speicher verweigert (`browserStorage` in `src/lib/session-store.ts`). Sonst nichts:
    Antworten des Servers behält der Browser nicht (`cache: 'no-store'`, an derselben Stelle;
    vorher, in den Versuchen bis zum 27. Dezember 2026, lag dort das eigene Profil, auch nach dem
    Abmelden). Was jemand in ein mehrzeiliges Feld tippt, schreibt Chromium selbst in die Datei, aus
    der es seine Tabs wiederherstellt (die einzeiligen standen in den Versuchen nicht darin: Name,
    E-Mail-Adresse, Passwort); ein Brief und die Notiz einer Meldung bleiben ihr fern
    (`autocomplete="off"` am Formular um das Feld, `src/components/text-field.tsx`; vorher lagen
    Briefe dort, gesendet oder nicht, auch nach dem Abmelden). Firefox achtet nur auf das Feld
    selbst und behält sie womöglich (im Quelltext nachgelesen, nicht ausprobiert). In den Adressen
    der Seiten, also auch im Verlauf, stehen nur Kennungen von Briefen und Personen
    (`src/lib/handover.ts`, geprüft in `src/tests/addresses.test.ts`). Was die App beim Abmelden
    löscht, steht in den Dateien von Chromium noch, bis es sie selbst aufräumt (am 27. Dezember 2026
    gesehen: Sitzung mit E-Mail-Adresse und Namen im Protokoll seines Speichers); verhindern kann
    das keine Webseite. Hat der Server von der Abmeldung gehört, ist die Sitzung dort beendet; sonst
    gilt sie längstens, bis `tidy_up` sie nach 90 Tagen ohne Benutzung löscht. Löscht dagegen die
    Person die Daten der Seite oder der Browser von selbst, erfährt der Server nichts: Die Sitzung
    bleibt dort bis zu 90 Tage (4.5).
  - **Nicht** erhoben: das Alter. Der Schalter „I am 13 or older“ bleibt im Formular und wird nie
    gesendet.
- **Empfänger:** Supabase. Keine Funktion gibt einem anderen Nutzer die E-Mail-Adresse heraus.
- **Löschfristen:**
  - Kontolöschung in der App (`delete_own_account()`): Die Zeile in `auth.users` wird gelöscht;
    Identitäten, Sitzungen, Refresh-Token und Einmal-Token folgen per Kaskade (lokal geprüft:
    `users` 1→0, `identities` 1→0, `sessions` 3→0, `refresh_tokens` 3→0). Die Einträge des Kontos
    im Anmeldeprotokoll löscht die Funktion gleich mit (V8).
  - Abmelden beendet die Sitzungen der Person auf allen Geräten (supabase-js `signOut()`,
    Voreinstellung `global`). Am lokalen Stack geprüft, am 4. und noch einmal am 14. November 2026,
    und am 26. Dezember 2026 auf dem gehosteten Projekt gesehen: GoTrue löscht dabei alle Sitzungen
    des Kontos, und mit ihnen die Refresh-Token. Erreicht die Abmeldung den Server nicht, sagt die
    App ihm das Ende der Sitzung dieses Geräts bei der nächsten Anmeldung dort, für sich allein
    (Bereich `local`, `owedToServer`), solange sie nicht geschlossen wurde; sonst, und für die
    Sitzungen der anderen Geräte, bleiben sie, bis die 90 Tage unten greifen. Ein Zugangs-Token,
    den ein anderes Gerät schon hält, gilt an der Datenbank-API trotzdem weiter, bis er abläuft,
    also höchstens 3600 Sekunden: Dort sieht nichts nach der Sitzung (am 17. November 2026 am
    lokalen Stack gezeigt, mit einem signierten Token ohne Sitzung; GoTrue selbst lehnt ihn ab).
    Die Datenschutzerklärung sagt deshalb „höchstens eine Stunde“ (3.9).
  - **Unbenutzte Sitzungen:** Der tägliche Auftrag `tidy_up` löscht eine Sitzung, deren
    `updated_at` älter als 90 Tage ist (`private.idle_session_lifetime()`), mit ihren
    Refresh-Token. GoTrue setzt `updated_at` bei jeder Erneuerung, also etwa stündlich, solange die
    App offen ist; 90 Tage ohne Öffnen beenden die Sitzung, die App verlangt dann eine neue
    Anmeldung (lokal gegen GoTrue geprüft, Commit 665924d). Eine Sitzung, die benutzt wird, hat
    weiterhin **keine Höchstdauer** (`config.toml` hat keinen Abschnitt `[auth.sessions]`; das wäre
    eine Einstellung bezahlter Tarife; Lücke L1).
  - Refresh-Token bleiben höchstens so lange wie ihre Sitzung. GoTrues eigenes Aufräumen ersetzter
    Token nach 24 Stunden läuft nur, wenn `GOTRUE_DB_CLEANUP_ENABLED` gesetzt ist; der Standard ist
    aus (im GoTrue-Programm v2.197.0 nachgesehen: `cleanup_enabled`, `default:"false"`), lokal ist
    es aus, gehostet: zu prüfen. Ist es aus, wächst die Kette einer benutzten Sitzung um etwa eine
    Zeile je Stunde Nutzung, solange die Sitzung lebt (Lücke L8).
  - Einmal-Token: bis sie benutzt oder ersetzt sind, spätestens mit dem Konto. Ob abgelaufene Token
    bereinigt werden: zu prüfen.
  - Auf dem Gerät: Die Sitzung entfernt die App beim Abmelden, auch wenn der Server nicht
    erreichbar ist; sie wartet höchstens fünf Sekunden auf ihn (`SERVER_SIGN_OUT_WAIT_MS`). Nach
    der Kontolöschung entfernt sie sie, ohne den Server zu fragen, sobald sie weiß, dass das Konto
    weg ist; geht die Antwort auf die Löschung verloren und ist auch der Server nicht zu fragen,
    bleibt sie angemeldet, bis sie es erfahren kann. Eine Sitzung, die sie losgelassen hat, ohne
    dass der Server die Abmeldung binnen fünf Sekunden bestätigte, und die eines gelöschten Kontos
    hält sie im Arbeitsspeicher, längstens bis die App geschlossen wird, nie gespeichert (`letGo`,
    `owedToServer`): um eine Erneuerung dieser Sitzung, die danach noch ankommt, zu beenden statt zu
    übernehmen, und um dem Server eine Abmeldung, die er nicht gehört hat, bei der nächsten
    Anmeldung zu sagen. Den Merkzettel vergisst sie, sobald getan ist, wofür der Code war, wenn das
    Konto gelöscht wird, bei jedem Abmelden, vor jeder Anmeldung und Registrierung (die Prüfung
    eines Codes schreibt danach ihren eigenen) und beim Start, wenn zu seiner Adresse keine Sitzung
    gespeichert ist. Auf iOS liegen die Einträge mit `WHEN_UNLOCKED_THIS_DEVICE_ONLY`
    (`KEYCHAIN_OPTIONS`): nicht in Backups für ein anderes Gerät, kein Umzug auf ein neues iPhone.
    Ob sie das Löschen der App überleben: zu prüfen. Auf Android sind sie von Auto Backup und
    Geräteübertragung ausgenommen.
  - Gesperrte Konten: V7.
- **Quelle:** `supabase/config.toml`; `supabase/templates/`; `src/features/auth/auth-context.tsx`;
  `src/features/auth/unfinished.ts`; `src/lib/supabase.ts`; `src/lib/session-store.ts`;
  `src/lib/secure-storage.ts`; `src/app/sign-up.tsx`;
  `supabase/migrations/20261104120000_privacy_housekeeping.sql` (`delete_own_account`, `tidy_up`),
  `20261114120006_sign_up_details_limit.sql`, `20261121160000_confirmation_clears_password.sql`,
  `20261121180000_tidy_up_ages.sql` (`tidy_up`, wie es heute ist).

### V2 Profil und Stadt

- **Zweck:** einen Kurier für seine Freunde erkennbar machen; Freunde über den genauen Benutzernamen
  finden; die Flugzeit auf dem Server berechnen; verhindern, dass sich jemand für einen kurzen Flug
  die Stadt eines Freundes „leiht“: Sobald ein Brief an den Kurier oder von ihm ging, gilt eine neue
  Stadt erst nach 24 Stunden. Vorher gilt sie sofort, denn es gibt noch keinen Flug, der sich
  verkürzen ließe.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO.
- **Betroffene:** Nutzer.
- **Daten:** `public.profiles`: `id` (UUID), `username`, `display_name`, `city_id`,
  `settled_city_id`, `city_changed_at`, `has_corresponded`, `created_at`, `updated_at`.
  - `display_name`: 1 bis 40 Zeichen reiner Text, mit etwas darin, das man sieht (zwei
    Check-Constraints, `20261114120005_visible_names.sql`).
  - `has_corresponded`: ob je ein Brief an den Kurier oder von ihm ging – abgeschickt, unterwegs
    oder gelandet. `send_message` setzt es beim ersten Brief für beide und nimmt es nie zurück; es
    überdauert die Briefe, auch wenn sie mit dem Konto eines Freundes verschwinden. Bis es gesetzt
    ist, gilt ein Umzug sofort (`private.settle_city`), und `settled_city_id` und `city_changed_at`
    werden gar nicht erst gefüllt.
  - `updated_at` ist die letzte Änderung der Zeile, nicht nur eine durch die Person selbst: Es
    ändert sich auch, wenn der erste Brief `has_corresponded` setzt – auch der erste Brief eines
    Freundes an sie –, und wenn der tägliche Auftrag einen abgeschlossenen Umzug leert.
  - Die Spalte `avatar_url` gibt es, sie wird aber nie beschrieben: Es gibt dafür weder ein Recht
    noch eine Oberfläche.
  - Die Städte selbst sind Referenzdaten aus GeoNames (`public.cities`), keine Personendaten.
    Teilen sich zwei Städte eines Landes den Namen, unterscheidet sie `cities.qualifier` („near
    Augsburg“), wo die App eine Stadt nennt.
- **Wer was sieht:**
  - Benutzername: jeder, mit dem eine Freundschaftszeile besteht (offen in beide Richtungen oder
    angenommen), Korrespondenten, und wer die Person blockiert hat (`list_blocked`). Dass ein
    Benutzername existiert, kann jeder Angemeldete über die genaue Suche in `request_friend`
    bestätigen. Begrenzt ist das nur dadurch, dass ein Treffer der Person eine Anfrage mit dem
    Anzeigenamen des Fragenden vorlegt und als eine der höchstens 20 neuen Anfragen je Konto und
    Stunde zählt (V3); Fehlversuche zählen nicht. Ob ein Benutzername vergeben ist, verrät auch
    eine Registrierung, ohne Konto (Lücke L11).
  - Anzeigename: angenommene Freunde, Personen, denen die Person eine Anfrage geschickt hat, und
    Korrespondenten. Briefe zeigen immer den aktuellen Namen, auch ehemaligen Freunden auf alten
    Briefen. Wer die Person blockiert hat, sieht nur noch den Benutzernamen.
  - Stadt mit Land, Entfernung und Flugzeit: angenommene Freunde (`list_friends`).
  - `has_corresponded`: nur die Person selbst, in ihrer eigenen Profilzeile; die App sagt damit
    beim Wählen einer Stadt, ob der Wechsel sofort gilt oder einen Tag braucht.
  - Nutzer-ID: Freunde, Anfragende, Angefragte, Korrespondenten, Blockierende. Angezeigt wird sie
    nirgends.
- **Empfänger:** Supabase; andere Nutzer wie oben.
- **Löschfristen:** mit dem Konto (Kaskade, lokal geprüft). Der Benutzername ist danach sofort
  wieder frei. Nach einem Stadtwechsel leert der tägliche Auftrag `settled_city_id` (die vorherige
  Stadt) und `city_changed_at`, sobald die 24 Stunden vorbei sind, also spätestens zwei Tage nach
  dem Wechsel. `has_corresponded` bleibt, bis das Konto gelöscht wird. Kopien in Meldungen: V6.
- **Quelle:** `20260815120000_profiles.sql`, `20261031120000_least_privilege.sql`,
  `20261031120200_flight.sql`, `20261031120300_friendships.sql`, `20261102120000_safety.sql`,
  `20261104120000_privacy_housekeeping.sql`, `20261114120000_suspended_accounts.sql`,
  `20261114120001_friend_requests.sql`, `20261114120005_visible_names.sql`,
  `20261121120002_city_qualifiers.sql`, `20261121120003_moves_before_the_first_letter.sql`;
  `src/features/profile/use-profile.ts`.

### V3 Freundschaften und Anfragen

- **Zweck:** Briefe gibt es nur zwischen Freunden. Damit niemand mit Anfragen überschüttet wird und
  kein Konto reihenweise Benutzernamen bestätigen kann, stellt ein Konto höchstens 20 neue Anfragen
  in der Stunde.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO. Für die Zählung der Anfragen Art. 6 Abs. 1
  lit. f DSGVO – berechtigtes Interesse, die anderen Nutzer vor massenhaften Anfragen zu schützen,
  wie beim Umgang mit Missbrauch (V6); zu prüfen.
- **Betroffene:** Nutzer.
- **Daten:**
  - `public.friendships`: `requester_id`, `addressee_id`, `status`, `created_at` (wann angefragt),
    `accepted_at`.
  - `private.friend_request_counts`, je Konto höchstens eine Zeile: `courier_id`, `hour_began_at`
    (wann die gezählte Stunde begann) und `requests` (wie viele neue Anfragen darin). Wen das Konto
    gefragt hat, steht dort nicht. Gezählt wird jede neue Anfrage, gleich was aus ihr wird –
    angenommen, abgelehnt oder zurückgezogen. Nicht gezählt werden erneutes Fragen, eine Anfrage an
    einen Freund, die Antwort auf eine Anfrage der anderen Person und ein abgewiesener Aufruf. Ist
    die Grenze erreicht, weist `request_friend` jeden Aufruf ab, bevor es den Benutzernamen
    nachschlägt.
- **Wer was sieht:** beide Beteiligten (`list_friends`, oder die eigenen Zeilen direkt). Die Zählung
  kann keine API-Rolle lesen; die App erfährt nur die Abweisung („That is a lot of requests in a
  short time. Try again in an hour.“).
- **Empfänger:** Supabase; die andere Person.
- **Löschfristen:** Die Zeile in `friendships` wird gelöscht, wenn eine Anfrage abgelehnt oder
  zurückgezogen, eine Freundschaft beendet oder durch eine Blockierung aufgelöst wird, oder mit
  einem der beiden Konten. Eine offene Anfrage läuft nie ab (Lücke L4). Die Zählung geht mit dem
  Konto (Kaskade vom Profil); sonst löscht der tägliche Auftrag eine Zeile, deren Stunde mehr als
  einen Tag zurückliegt, also spätestens zwei Tage nach deren Beginn. Eine neue Anfrage nach Ablauf
  der Stunde beginnt die Zählung in derselben Zeile von vorn.
- **Quelle:** `20261031120300_friendships.sql`, `20261102120000_safety.sql`,
  `20261114120001_friend_requests.sql`, `20261121180000_tidy_up_ages.sql` (`tidy_up`),
  `20261114120008_courier_gate.sql` (`request_friend`); `src/lib/rpc-error.ts`.

### V4 Briefe und Fledermäuse (Zustellung)

- **Zweck:** Briefe zustellen; die Regel „genau drei Fledermäuse“ durchsetzen; die Zustellzeit auf
  dem Server festlegen.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO.
- **Betroffene:** Absender und Empfänger; Dritte, über die in einem Brief geschrieben wird.
- **Daten:**
  - `public.messages`: `body` (1 bis 2000 Zeichen Freitext, mit etwas darin, das man sieht),
    `sender_id`, `recipient_id`, `bat_id`, `origin_city_id`, `destination_city_id` (so, wie die
    Städte beim Absenden waren), `distance_km`, `sent_at`, `deliver_at`, `delivered_at`,
    `opened_at`, `client_ref`.
  - Der erste Brief zwischen zwei Kurieren setzt bei beiden `has_corresponded` im Profil (V2).
  - `public.bats`: `owner_id`, `slot`, `status`, `updated_at` (wann eine Fledermaus losflog oder
    heimkam).
  - Der Freitext kann alles enthalten, auch besondere Kategorien nach Art. 9 Abs. 1 (Gesundheit,
    Glaube, …). Der Betreiber fragt nicht danach und wertet Briefe nicht aus. Ob und auf welche
    Ausnahme nach Art. 9 Abs. 2 sich die Speicherung und Zustellung solcher Inhalte stützen muss: zu
    prüfen.
- **Wer was sieht:**
  - Absender: immer Text, Empfänger, Städte, Zeiten und ob der Brief gelandet ist; nie
    `opened_at`.
  - Empfänger: erst nach der Landung (Text, Absender, Startstadt, Zeiten, das eigene `opened_at`),
    und nicht, solange er den Absender blockiert hat.
  - Fledermäuse: nur ihr Besitzer, über `get_roost`, das zu einer fliegenden Fledermaus auch den
    Empfänger und die Zeiten zeigt.
  - Betreiber und Supabase können jeden Brief im Dashboard im Klartext lesen. Es gibt keine
    Ende-zu-Ende-Verschlüsselung (Lücke L6). Die Zusage, nur gemeldete Briefe zu lesen, ist noch
    nicht beschlossen (Datenschutzerklärung, PRÜFEN-Hinweis).
- **Empfänger:** Supabase; der jeweilige Korrespondent.
- **Löschfristen:**
  - Ein Brief bleibt, solange beide Konten bestehen. Niemand kann einen einzelnen Brief löschen, und
    es gibt keine Frist (Lücke L2).
  - Löscht einer der beiden sein Konto oder entfernt der Betreiber eines, ist der Brief bei beiden
    weg (Kaskade; lokal geprüft 2→0). Ein noch fliegender Brief gibt dabei seine Fledermaus frei.
  - Die Kopie eines gemeldeten Briefs in der Meldung: V6.
  - Fledermäuse: mit dem Konto. `release_bat` schreibt `now()` in `updated_at` und hält damit den
    Zeitpunkt fest, zu dem die andere Person ihr Konto gelöscht hat; kein Client kann das lesen.
- **Verarbeitung im Hintergrund:** Der pg_cron-Job `deliver-due-messages` läuft jede Minute und
  stellt fällige Briefe zu.
- **Quelle:** `20261031120100_bats.sql`, `20261031120400_messages.sql`,
  `20261031120500_delivery_schedule.sql`, `20261031120600_reading.sql`,
  `20261102120000_safety.sql`, `20261114120003_sending.sql`, `20261114120005_visible_names.sql`,
  `20261121120003_moves_before_the_first_letter.sql` (`send_message`).

### V5 Blockieren

- **Zweck:** Schutz vor Nachrichten, die jemand nicht will (auch Apples Guideline 1.2).
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO (Funktion der App) und lit. f (Schutz vor
  unerwünschten Nachrichten).
- **Betroffene:** Blockierende und Blockierte.
- **Daten:** `public.blocks`: `blocker_id`, `blocked_id`, `created_at`.
- **Wer was sieht:** nur die blockierende Person, über `list_blocked` (Nutzer-ID, Benutzername,
  Zeitpunkt). Die blockierte Person wird nie benachrichtigt.
- **Empfänger:** Supabase.
- **Löschfristen:** bis die Blockierung aufgehoben oder eines der beiden Konten gelöscht wird
  (Kaskade).
- **Quelle:** `20261102120000_safety.sql`.

### V6 Meldungen und Moderation

- **Zweck:** Missbrauch bearbeiten: Meldungen lesen, Verwarnungen per E-Mail schicken, Konten
  entfernen (V7), Beweise aufbewahren, die ein Opfer brauchen könnte, und in schweren Fällen eine
  Meldung an die Polizei geben. Auch Apples Guideline 1.2.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse, Missbrauch zu verhindern
  und zu bearbeiten, die Nutzer und besonders die Minderjährigen unter ihnen zu schützen und Beweise
  zu sichern. Art. 6 Abs. 1 lit. c, wenn ein Gesetz zur Herausgabe verpflichtet. Für die freiwillige
  Weitergabe an die Polizei, die die Daten zu einem anderen Zweck verwendet als dem, zu dem sie
  erhoben wurden: ob neben lit. f die Vereinbarkeitsprüfung nach Art. 6 Abs. 4 DSGVO heranzuziehen
  ist, und nach dem DSG, ob die Weitergabe mit dem erkennbaren Zweck vereinbar ist (Art. 6 Abs. 3
  DSG) oder ein überwiegendes Interesse sie rechtfertigt (Art. 31 DSG): zu prüfen (die
  Datenschutzerklärung nennt die Weitergabe schon als Zweck, 3.7). Hier stand früher § 24 Abs. 1 Nr.
  1 BDSG, geschrieben für einen Betreiber in Deutschland (6.21). Dass eine Meldung die Löschung
  eines Kontos bis zu 180 Tage überdauert, stützt sich auf Art. 17 Abs. 3 lit. e (Geltendmachung,
  Ausübung oder Verteidigung von Rechtsansprüchen) und das berechtigte Interesse
  (`docs/ARCHITECTURE.md`, „A report keeps a copy“); zu prüfen.
- **Betroffene:** die meldende und die gemeldete Person; Dritte, die im gemeldeten Brief vorkommen.
- **Daten:**
  - `public.reports`: `reporter_id`, `reported_id`, `message_id`, `reason` (aus einer festen Liste),
    `note` (Freitext der meldenden Person, höchstens 500 Zeichen), `reported_username` und
    `reported_display_name` (so, wie sie zum Zeitpunkt der Meldung waren), bei einem Brief
    `letter_body` und `letter_sent_at`, `created_at`, `resolved_at`, `resolution` (Freitext des
    Betreibers).
  - Eine Meldung kann den Vorwurf einer Straftat enthalten, etwa einer Drohung. Ob das Daten über
    Straftaten nach Art. 10 DSGVO sind: zu prüfen.
  - Verwarnungen: E-Mails an die Adresse des Kontos, aus dem Postfach des Betreibers (V11).
  - Bei einer Drohung (GO-LIVE, „Handling a report“, „A threat“): eine E-Mail an die meldende
    Person, dass das andere Konto in einer Woche entfernt wird und wie sie vorher an die Briefe
    kommt – wer beim Melden blockiert hat (die Voreinstellung), muss die Blockierung zuerst
    aufheben, sonst sind die Briefe ausgeblendet; und, soll die Polizei die Meldung bekommen, ein
    Export der Sitzungen (`created_at`, `refreshed_at`, IP-Adresse, User-Agent) und der Einträge
    im Anmeldeprotokoll (Zeit, Ereignis, gegebenenfalls IP-Adresse) des gemeldeten Kontos.
- **Wer was sieht:** nur der Betreiber, im Supabase-Dashboard. Keine API-Rolle kann die Tabelle
  lesen, auch die meldende Person nicht. Die gemeldete Person erfährt nicht, wer gemeldet hat; weil
  ein Brief nur einen Empfänger hat, kann sie es aber ahnen.
- **Empfänger:** Supabase; im Einzelfall die Polizei (exportierte Meldung, nach einer Drohung mit
  den Anmeldedaten des gemeldeten Kontos).
- **Grenzen im Code:** höchstens 20 Meldungen je meldender Person und Tag; je meldender Person
  höchstens eine offene Meldung zu einem Brief und eine offene Meldung zu einer Person
  (`reports_letter_once`, `reports_courier_once`). Gemeldet werden kann auch eine Person, mit der
  die meldende nie befreundet war, denn auch eine fremde Person kann eine Anfrage unter einem
  beleidigenden Namen schicken (Entscheidung des Betreibers). Wegwerfkonten können die
  Warteschlange damit füllen, mit Meldungen über jede Person, deren Nutzer-ID sie kennen.
- **Löschfristen:**
  - 180 Tage nach `created_at`, erledigt oder nicht: Der pg_cron-Job `forget-old-reports` läuft
    stündlich (`17 * * * *`) und ruft `private.forget_old_reports()` auf.
  - Löscht eine der beiden Personen vorher ihr Konto, werden `reporter_id` bzw. `reported_id` auf
    `null` gesetzt; Brieftext, Namen und Notiz bleiben bis zum Ablauf der 180 Tage.
  - Eine an die Polizei gegebene Kopie liegt außerhalb des Systems und bleibt dort nach den Regeln
    der Polizei. Der Betreiber löscht seine eigene Exportkopie, auch die der Anmeldedaten, nach der
    Übergabe (GO-LIVE, „Handling a report“).
  - Auch Meldungen, die mit „no action“ erledigt wurden, bleiben die vollen 180 Tage.
- **Hinweise:** `resolution` ist freier Text ohne Regeln: sachlich halten, nichts über die meldende
  Person hineinschreiben. Eine Benachrichtigung über neue Meldungen (GO-LIVE schlägt einen Webhook
  mit E-Mail vor) bleibt ohne Inhalt – „eine neue Meldung wartet“, sonst nichts –, wie GO-LIVE es
  verlangt; sonst landeten Brieftext und Notiz im Postfach, außerhalb der 180-Tage-Löschung.
- **Quelle:** `20261102120000_safety.sql`; `docs/GO-LIVE.md`, „Handling a report“;
  `src/app/(app)/profile.tsx` (Hinweis im Löschdialog).

### V7 Sperre entfernter Konten

- **Zweck:** verhindern, dass sich eine Person, deren Konto wegen Verstößen gegen die Hausregeln
  entfernt wurde, mit derselben E-Mail-Adresse gleich neu anmeldet.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse, alle anderen vor dieser
  Person zu schützen.
- **Betroffene:** Nutzer, deren Konto wegen Verstößen gegen die Hausregeln entfernt wurde. Ein
  Konto, das aus einem anderen Grund gelöscht wird – von der Person selbst, auf Bitte der Eltern,
  wegen einer fremden E-Mail-Adresse oder weil jemand jünger als 13 ist –, hinterlässt keine Sperre
  (5.4; Datenschutzerklärung 3.8).
- **Wie:** Der Betreiber entfernt ein Konto mit `select private.remove_account('<reported_id>')`
  (GO-LIVE, „Handling a report“). Die Funktion sperrt die Anmeldung für genau
  `private.ban_period()` – zwei Jahre ab dem Entfernen – und löscht das Profil, mit ihm
  Fledermäuse, Freundschaften, Blockierungen und alle Briefe auf beiden Seiten. Über die API ist sie
  nicht aufrufbar. Bei einer Drohung sperrt er zuerst nur vorläufig
  (`banned_until = now() + private.ban_period()`): Das Konto besteht dann noch, mit Profil und
  Briefen. Er schreibt der meldenden Person, exportiert gegebenenfalls die Anmeldedaten für die
  Polizei (V6) und entfernt das Konto eine Woche später mit `remove_account`, das die Sperre neu
  setzt; die zwei Jahre laufen also ab dem Entfernen (5.6).
- **Was eine Sperre bewirkt,** die vorläufige wie die nach dem Entfernen
  (`20261114120000_suspended_accounts.sql`): Die Datenbank weist ab da jede Anfrage des Kontos ab
  (`private.caller()`, Hinweis `account_suspended`), auch das Ändern von Name und Stadt (Trigger
  `profiles_refuse_suspended`) und die Löschung des eigenen Kontos – sie nähme die Briefe, die die
  meldende Person eine Woche lang kopieren können soll, und nach dem Entfernen die gesperrte
  Anmeldung selbst. Ein gesperrtes Konto löscht nur der Betreiber (5.4). Bis sein Zugangs-Token
  abläuft, höchstens eine Stunde, kann es noch lesen, was ihm selbst gehört oder öffentlich ist: die
  eigene Profilzeile, die eigenen Freundschaftszeilen ohne Namen, die Städteliste. Dann lehnt GoTrue
  die Erneuerung ab, und die App meldet das Gerät ab. Bis dahin zeigt sie einen Hinweis mit „Sign
  out“ und „Contact“ („This account has been suspended. To ask why, write to the person who runs
  Night Courier.“), danach einmal auf dem Willkommensbildschirm. Eine Anmeldung beantwortet sie wie
  ein falsches Passwort und einen Code, etwa nach „I forgot my password“, wie einen falschen Code,
  damit niemand, der nur die Adresse kennt, erfährt, dass es dazu ein Konto gibt und was aus ihm
  wurde: Der Anmeldeserver sieht nach der Sperre, bevor er Passwort oder Code ansieht (am 26.
  Dezember 2026 am gehosteten Projekt mit einem Code gesehen, den niemand bekommen hatte). Wer ihn
  an der App vorbei fragt, erfährt es also (L11). Wer die Sperre nicht auf seinem Gerät gelesen hat,
  erfährt sie auf Nachfrage vom Betreiber (V11). Freunde können dem Konto weiter schreiben, denn
  eine Abweisung verriete ihnen die Sperre (Entscheidung des Betreibers); ihre Briefe landen und
  bleiben, bis das Konto entfernt wird.
- **Daten während der Sperre:** Der Datensatz in `auth.users` bleibt stehen – E-Mail-Adresse,
  Passwort-Hash, die Zeitpunkte aus V1, `banned_until` –, dazu die Identität (ohne die Namen, die
  `tidy_up` entfernt). Die Sitzungen mit IP-Adresse und User-Agent bleiben, bis sie 90 Tage nicht
  benutzt wurden; ein gesperrtes Konto kann sie nicht mehr erneuern (lokal geprüft), sie gehen also
  spätestens rund 91 Tage nach der Sperre (V1; Lücke L7). Dass eine abgelehnte Erneuerung nicht als
  Benutzung zählt, ist am 14. November 2026 am lokalen Stack gesehen: Eine Erneuerung, die GoTrue
  wegen der Sperre ablehnt, ändert weder `updated_at` noch `refreshed_at` der Sitzung, die 90 Tage
  laufen also ab der letzten echten Benutzung; ebenso am 26. Dezember 2026 auf dem gehosteten
  Projekt. Die Einträge im Anmeldeprotokoll lässt `remove_account` bewusst stehen, weil sie nach
  einer Drohung das sind, was man der Polizei geben kann; sie gehen nach 30 Tagen (V8).
- **Löschfrist:** **zwei Jahre ab dem Entfernen**, die Entscheidung des Betreibers
  (Datenschutzerklärung 3.8). Ist die Sperre abgelaufen, löscht der tägliche Auftrag `tidy_up` den
  Anmeldedatensatz, und mit ihm per Kaskade Identität und Sitzungen. Das gilt nur, solange niemand
  von Hand länger sperrt.

### V8 Anmeldeprotokoll und Server-Protokolle

- **Zweck:** Betrieb, Sicherheit, Erkennen von Angriffen und Missbrauch, Fehlersuche.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO, soweit es um die Anmeldung geht; sonst lit. f.
- **Betroffene:** Nutzer; jeder, der eine Anfrage an den Server schickt.
- **Daten:**
  - Anmeldeprotokoll (`auth.audit_log_entries`): je Ereignis (`user_signedup`, `login`, `logout`,
    Token-Ereignisse, Anforderung eines Codes zum Bestätigen der Adresse oder für ein neues
    Passwort, eine weitere Registrierung derselben Adresse, Passwortänderung) `actor_id` (UUID),
    `actor_username` (= E-Mail-Adresse), `traits`, `ip_address`, `created_at`. Lokal ist
    `ip_address` in jeder Zeile leer, während `auth.sessions` die IP-Adresse hat (zuletzt gesehen
    am 14. November 2026), und nach dem Quelltext des Auth-Servers (Stand 22. Dezember 2026) bleibt
    es bei allem leer, was diese App auslöst; auf dem gehosteten Projekt: zu prüfen. Dort wird das
    Protokoll erst geschrieben, wenn der Betreiber es im Dashboard einschaltet (GO-LIVE, „Setting up
    the hosted project“, Schritt 2); bis dahin ist die Tabelle leer.
  - Supabase-Protokolle (Logs Explorer), wie sie am 26. Dezember 2026 auf dem gehosteten Projekt
    aussahen. Gateway: Zeit, IP-Adresse, die ungefähre Gegend (Ort, Region, Land) und der
    Netzanbieter, die sich aus ihr ergeben, technische Merkmale der Verbindung (TLS-Fingerabdruck,
    eine Wertung für automatische Anfragen), User-Agent, Referer, die Client-Kennung der App,
    Methode und volle Adresse der Anfrage, Nutzer-ID und Sitzungs-ID, Status. In der Adresse steht
    bei Profilabfragen die eigene Nutzer-ID (`/rest/v1/profiles?...&id=eq.<uuid>`), beim Speichern
    einer Stadt dazu die Bedingung, unter der gespeichert wird: die Nummer der Stadt, von der die
    Fledermäuse gerade losfliegen, mit einem Zeitpunkt, oder dass noch kein Brief ging. Koordinaten
    und eine Postleitzahl zur Gegend standen in keiner der 381 Zeilen dieses Tages. Auth:
    E-Mail-Adresse, Nutzer-ID, IP-Adresse, Pfad, Grant-Typ, jede verschickte E-Mail. Postgres und
    PostgREST: Fehlermeldungen und Anweisungen ohne Parameter.
  - Brieftexte, Notizen und Benutzernamen gehen in POST-Bodies, nie in URLs. Postgres protokolliert
    keine Parameter (`log_parameter_max_length_on_error = 0`). Die DETAIL-Zeile zu einer
    Unique-Verletzung enthält aber den Wert: Wählt jemand bei der Registrierung einen vergebenen
    Benutzernamen, steht er im Protokoll (dort gesehen). Und eine Anweisung, die scheitert, steht
    mit ihrem Text darin, auch eine des Betreibers mit dem, was er eingesetzt hat, etwa einer
    E-Mail-Adresse. Brieftexte, Notizen, Anzeigenamen und Passwörter standen in keinem der
    Protokolle; danach wurde gesucht.
- **Empfänger:** Supabase.
- **Löschfristen:**
  - Anmeldeprotokoll: **30 Tage** (`private.sign_in_record_retention()`). Der tägliche Auftrag
    `tidy_up` (pg_cron-Job `tidy-up`, `43 4 * * *`) löscht ältere Einträge. `delete_own_account()`
    löscht die Einträge des Kontos sofort mit, erkannt an `payload->>'actor_id'`, und ebenso
    `private.delete_account`, mit dem der Betreiber ein Konto auf Anfrage löscht (5.4). Einträge,
    die eine Person ohne diese ID nennen, gab es am lokalen Stack nur dort, wo der Betreiber
    selbst über das Dashboard oder die Admin-API etwas an dem Konto getan hatte (`user_signedup`,
    `user_modified`, `user_deleted`, mit `actor_username` = `service_role`); sie nennen die
    Person in `traits` (`user_id`, `user_email`) und gehen mit der Anweisung in 5.4, Schritt 3,
    sonst erst nach den 30 Tagen. `private.remove_account` lässt alle Einträge bewusst stehen
    (V7). Die Tabelle selbst hat keine Nutzer-ID-Spalte und keinen Fremdschlüssel, und GoTrue
    räumt sie nicht auf.
  - **Vorbehalt:** Verlöre die Rolle `postgres` ihr `DELETE`-Recht auf `auth.audit_log_entries`
    (lokal und auf dem gehosteten Projekt hat sie es, dort gesehen am 26. Dezember 2026),
    überspringen beide Funktionen diesen Schritt ohne Fehler: `tidy_up` nennt ihn dann in seinem
    Ergebnis (`sign-in log: …`, 4.5), `delete_own_account()` meldet nichts.
    `select private.tidy_up();` (GO-LIVE, „Setting up the hosted project“, Schritt 4, hat den
    Befehl) muss eine leere Liste ergeben (`[]`; psql zeigt dieselbe leere Liste als `{}`; 5.2), und
    das tat es dort am selben Tag. Frühestens 31 Tage, nachdem das Protokoll eingeschaltet wurde,
    zusätzlich prüfen, dass kein Eintrag älter ist als 31 Tage, der Auftrag also auch täglich läuft
    (Lücke L8); 5.2 hat die Abfrage dafür. Vorher kann kein Eintrag so alt sein, und eine 0 zeigt
    nichts.
  - Server-Protokolle: nach dem Supabase-Tarif; im kostenlosen Tarif ein Tag
    ([Supabase-Dokumentation](https://supabase.com/docs/guides/observability/logs), nachgesehen
    am 26. Dezember 2026 über eine Websuche). Gespeichert werden sie nach Supabases Angabe in
    Rechenzentren in der EU (Abschnitt 2). Die Kontolöschung erreicht sie nicht.
- **Quelle:** lokale Prüfung (`\d auth.audit_log_entries`, Docker-Protokolle von `supabase_kong` und
  `supabase_auth`); die Protokolle des gehosteten Projekts, über Supabases Management-API gelesen
  (26. Dezember 2026, mit Testkonten); `20261104120000_privacy_housekeeping.sql`;
  `src/features/profile/use-profile.ts`; `src/features/messages/messages.ts`.

### V9 Datensicherungen

- **Zweck:** Wiederherstellung nach einem Ausfall (Verfügbarkeit, Art. 32 Abs. 1 lit. b und c).
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO.
- **Betroffene und Daten:** alle in V1 bis V8, soweit in der Datenbank.
- **Empfänger:** Supabase.
- **Löschfristen:** nach dem Tarif. Der kostenlose, den das Projekt hat, macht keine automatischen
  Sicherungen (Lücke L14), der Pro-Tarif tägliche, die sieben Tage bleiben
  ([Supabase-FAQ](https://supabase.com/kb/faqs/platform/free-plan-backups), nachgesehen am 26.
  Dezember 2026 über eine Websuche). Gelöschte Zeilen, auch gelöschte Konten, bleiben in einer
  Sicherung, bis sie überschrieben wird.
- **Hinweis:** Wird je eine Sicherung zurückgespielt, sind seitdem gelöschte Konten und Briefe
  wieder da und müssen erneut gelöscht werden. Wie der Betreiber erkennt, welche das sind: zu
  prüfen.

### V10 E-Mails zum Konto

- **Zweck:** einen Code schicken, mit dem die Person in der App ein neues Passwort setzt („I forgot
  my password“), und, sobald die Bestätigung eingeschaltet ist, einen Code zum Bestätigen der
  E-Mail-Adresse nach der Registrierung, auf Wunsch noch einmal („Send the code again“). **Bis
  eigenes SMTP eingerichtet ist, kommt keiner dieser Codes per E-Mail**; einen für ein neues
  Passwort macht der Betreiber von Hand (unten). Die übrigen E-Mails, die GoTrue schicken kann – zur
  Anmeldung per Code, zum Adresswechsel, zur Einladung, zur
  erneuten Bestätigung vor einer Änderung –, gibt es nur bei direkter Nutzung der API oder, die
  Einladung, durch den Betreiber; die App hat dafür keine Oberfläche. In den Vorlagen der App tragen
  auch sie nur einen Code. Hinweise, die GoTrue von sich aus schicken kann (geändertes Passwort,
  geänderte Adresse und andere; `[auth.email.notification]`), schaltet `supabase/config.toml` nicht
  ein, und auf dem gehosteten Projekt waren am 26. Dezember 2026 alle aus. Wird je einer
  eingeschaltet, gehört er hierher, mit einer Vorlage der App ohne Link.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO.
- **Betroffene:** Nutzer; bei falsch eingegebener oder fremder Adresse deren Inhaber.
- **Daten:** Empfängeradresse; ein Code aus acht Ziffern, der einen Tag gilt; nur der neueste zählt,
  und jeder wirkt einmal (`otp_length` und `otp_expiry` in `supabase/config.toml`, vom gehosteten
  Projekt am 26. Dezember 2026 übernommen). Die E-Mails der App enthalten keinen Link (alle sechs
  Vorlagen in `supabase/templates`, geprüft von `src/tests/email-codes.test.ts`). Die zum
  Adresswechsel nennt die alte und die neue Adresse.
- **Supabases eigene E-Mails, bis es eigenes SMTP gibt.** Das gehostete Projekt nimmt die Vorlagen
  der App erst dann; bis dahin verschickt Supabase eigene Texte mit einem Link und ohne Code. Nach
  seiner Dokumentation gehen sie nur an Mitglieder der Supabase-Organisation. Sicher ist das nicht:
  Am 26. Dezember 2026 nahm das Projekt eine Anforderung für eine fremde Adresse an, und sein
  Protokoll führt die E-Mail als verschickt; ob sie ankam, ist nicht gesehen. Der Link meldet an,
  wer ihn öffnet. Bis zu diesem Tag führte er auf das URL-Schema der App zurück, seither auf die
  Hilfeseite (`site_url` in `supabase/config.toml`; die Liste weiterer Adressen ist leer): Sie führt
  kein Skript aus, und was hinter dem `#` steht, geht nicht an ihren Server, bleibt aber in
  Adresszeile und Verlauf des Browsers. An eine Adresse auf dem Gerät selbst (`127.0.0.1`) lässt der
  Anmeldeserver einen Link mit jedem Schema führen (dort gesehen): Wer die E-Mail-Adresse einer
  Person kennt, kann ihr einen schicken lassen, der eine andere App öffnet. Niemand soll einen
  solchen Link deshalb öffnen; das sagen die Datenschutzerklärung (3.10) und die Hilfeseite.
- **Ein Code von Hand.** Wer das Passwort vergessen hat, schreibt solange dem Betreiber (V11). Er
  klärt, wer fragt, macht mit der Anweisung aus GO-LIVE („A forgotten password, while there is no
  email“) einen Code und gibt ihn am Telefon oder in einer neuen E-Mail an die Adresse des Kontos
  weiter. Der Code wirkt einmal und ist innerhalb eines Tages zu benutzen; die Datenbank speichert
  nur einen Hash davon.
- **Empfänger:** heute der eingebaute Mailversand von Supabase (zwei E-Mails pro Stunde, nach seiner
  Dokumentation nur an Adressen des Projektteams); später ein eigener SMTP-Anbieter als
  Auftragsverarbeiter (gewählt, noch nicht eingerichtet: 5.1); der Postfachanbieter des Empfängers.
- **Löschfristen:** Versandprotokolle nach dem jeweiligen Anbieter (zu prüfen); das Postfach des
  Empfängers liegt außerhalb. Die Kontolöschung erreicht beides nicht. Der Code in einer E-Mail ist
  nach einem Tag wertlos, ein von Hand gemachter spätestens nach zwei, weil seine Zeit einen Tag in
  der Zukunft liegt (GO-LIVE); ebenso, sobald ein neuerer geschickt oder er benutzt wurde.
- **Quelle:** `supabase/config.toml`; `supabase/templates/`; `docs/GO-LIVE.md`, „Before a second
  person can sign up“ und „A forgotten password, while there is no email“;
  `src/features/auth/auth-context.tsx`.

### V11 Kontakt, Support und Anfragen von Betroffenen

- **Zweck:** Fragen beantworten, bei einem vergessenen Passwort helfen, solange kein Code per E-Mail
  kommt (V10), Ergänzungen zu Meldungen entgegennehmen, Anfragen nach Art. 15 bis 21 DSGVO und Art.
  25, 28 und 32 DSG bearbeiten, Anfragen von Eltern, Verwarnungen nach einer
  Meldung, die Nachricht an die meldende Person nach einer Drohung (V6), Hinweise auf wichtige
  Änderungen der Datenschutzerklärung (dort Abschnitt 15).
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO, wenn es um das Konto geht; lit. c bei Anfragen zu
  Betroffenenrechten; sonst lit. f.
- **Betroffene:** Nutzer, Eltern und andere Erziehungsberechtigte, sonstige Absender.
- **Daten:** E-Mail-Adresse, Name, falls angegeben, Inhalt der Nachricht, gegebenenfalls Angaben zur
  Identität.
- **Speicherort:** das Postfach `{{CONTACT_EMAIL}}` bei Microsoft (Outlook.com), und der
  Postfachanbieter des Absenders.
- **Empfänger:** Microsoft.
- **Ausland:** zu prüfen (Microsoft verarbeitet auch in den USA; Swiss-US bzw. EU-US Data Privacy
  Framework, falls Microsoft zertifiziert ist; Abschnitt 2).
- **Löschfristen:** **noch nicht festgelegt.** Vorschlag: sechs Monate, nachdem das Anliegen erledigt
  ist. Ein kurzer Nachweis über erledigte Betroffenenanfragen (Datum von Eingang und Antwort, ohne
  die herausgegebenen Daten) kann länger bleiben; wie lange: zu prüfen. Entscheidung des Betreibers,
  dann in die Datenschutzerklärung (3.11) übernehmen.

### V12 Verteilung der Testversionen und App-Prüfung

- **Zweck:** die App an eingeladene Tester verteilen (iPhone: TestFlight, externe Gruppe mit
  öffentlichem Link; Android: interner Test bei Google Play), Abstürze finden, Apples Beta App
  Review (und gegebenenfalls Googles Prüfung) ermöglichen.
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO; für Absturzberichte lit. f.
- **Betroffene:** Tester; Prüfer von Apple und Google, die das Demo-Konto benutzen.
- **Daten:**
  - Apple: was der Betreiber in App Store Connect über Tester mit öffentlichem Link sieht (zu
    prüfen); Installations- und Sitzungsdaten; Absturzberichte und Feedback (Text und Screenshots,
    auf denen Briefe zu sehen sein können) mit Gerätemodell und iOS-Version (genaue Felder: zu
    prüfen); die Anmeldung des Demo-Kontos für Beta App Review.
  - Google: die Testerliste mit den E-Mail-Adressen der Google-Konten, die der Betreiber in der Play
    Console führt; Android-vitals (Abstürze und hängende App-Fenster mit Gerätemodell und
    Android-Version). Ob Pre-Launch-Berichte im internen Test laufen und dabei Konten im gehosteten
    Projekt anlegen: zu prüfen, und dann abschalten (`google-play.md`, Abschnitt 3).
  - Die Demo-Konten sind erfunden und laufen über Adressen des Betreibers.
- **Speicherort:** App Store Connect (Apple), Play Console (Google).
- **Empfänger:** Apple, Google (Rolle: zu prüfen).
- **Ausland:** nach den Bestimmungen von Apple und Google (auch USA; Abschnitt 2).
- **Löschfristen:** Eine Adresse kommt von der Testerliste, wenn die Person nicht mehr testet
  (Datenschutzerklärung 3.12). TestFlight-Versionen laufen nach 90 Tagen ab. Feedback-Screenshots
  mit Briefen nach der Auswertung löschen, soweit App Store Connect das erlaubt (zu prüfen). Fristen
  bei Apple und Google: zu prüfen.

### V13 Webseiten: Datenschutzerklärung, Kontakt und die Browser-Version der App

- **Zweck:** die Datenschutzerklärung, die Kontaktseite und die Anleitung zum Löschen des Kontos
  öffentlich bereitstellen (verlangt von Apple, Google, Art. 19 DSG und Art. 13 DSGVO); seit dem 27.
  Dezember 2026 auch die App selbst, als Seite im Browser, zunächst nur für den Betreiber
  (GO-LIVE, „The browser version“).
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO – ohne IP-Adresse lässt sich eine Webseite nicht
  ausliefern (wie Datenschutzerklärung 6 und 7). Dass es die Seiten gibt, verlangen Art. 19 DSG und
  Art. 13 DSGVO; ob für die Protokolle zusätzlich lit. c trägt: zu prüfen (Art. 6 Abs. 3 DSGVO
  erfasst nur Pflichten aus dem Recht der EU oder eines Mitgliedstaats).
- **Betroffene:** Besucher der Seiten; bei der Browser-Version sind das auch Nutzer.
- **Wo:** GitHub Pages, als Nutzer-Site: ein öffentliches Repository `vnznznznz.github.io`,
  erreichbar unter `https://vnznznznz.github.io/`, online seit dem 10. November 2026 (wie die
  Seiten gebaut werden, und mit welchem `LAUNCH_STATE`: GO-LIVE, „Where the web pages live“). Night
  Courier liegt im
  Ordner `night-courier/`: `index.html` (aus `support-page.md`, `{{SUPPORT_URL}}`),
  `privacy-policy.de.html` (verbindlich, `{{PRIVACY_POLICY_URL}}`) und `privacy-policy.en.html`.
  Die ausgefüllten Seiten mit Name und Anschrift liegen nur dort, nie in diesem Repository. Auch das
  Repository der Webseiten ist öffentlich, und git behält jede frühere Fassung: Eine einmal dort
  eingetragene Anschrift bleibt in der Geschichte lesbar. Die Browser-Version liegt daneben in
  `night-courier/app/`, mit `404.html` an der Wurzel für Adressen, zu denen es keine Datei gibt; sie
  enthält die Adresse des Supabase-Projekts und den öffentlichen Schlüssel (4.3), sonst nichts über
  den Betreiber oder Nutzer.
- **Daten:** IP-Adresse, die GitHub für Sicherheit und Betrieb protokolliert; User-Agent,
  Zeitpunkt und aufgerufene Seite, soweit GitHub sie festhält (genaue Felder: zu prüfen). Die Seiten
  selbst setzen keine Cookies und laden nichts von anderen Websites; beim Bauen prüfen, dass es so
  bleibt (keine Web-Schriften, Skripte, Analyse oder Einbettungen von fremden Adressen, auch kein
  Theme, das so etwas nachlädt). Der Bau selbst weist eine Seite ab, die etwas von anderswo laden
  würde, und sagt, was er fand; und er schreibt die Seiten mit Name und Anschrift nie in dieses
  Repository (`scripts/build-store-pages.mjs`; GO-LIVE, „Where the web pages live“). Bei der
  Browser-Version erfährt GitHub beim Öffnen und beim Neuladen die Adresse der Seite, in der die
  zufällige Kennung eines Briefs oder einer Person stehen kann, nie ein Name; Schritte innerhalb der
  App fragen nur Supabase, bis auf ein Bild, das der erste Bildschirm mit einem Zurück-Pfeil von
  GitHub nachlädt, ohne die Adresse der Seite zu nennen. Auch sie setzt keine Cookies, und sie lädt
  nichts von anderswo; das Zweite erzwingt die Inhaltsregel in jeder Seite (4.1). Was der Browser
  speichert: V1.
- **Empfänger:** GitHub, Inc. (USA). Ob GitHub für GitHub Pages eigener Verantwortlicher oder
  Auftragsbearbeiter ist und es dafür einen Vertrag gibt, wie lange GitHub die IP-Adressen
  aufbewahrt und ob GitHub nach dem Swiss-US bzw. EU-US Data Privacy Framework zertifiziert ist: zu
  prüfen (5.1).
- **Ausland:** USA (Abschnitt 2).
- **Löschfristen:** nach GitHubs eigenen Bestimmungen (zu prüfen). Die Kontolöschung in der App
  erreicht diese Protokolle nicht.

---

## 4. Technische und organisatorische Maßnahmen (Art. 8 DSG; Art. 30 Abs. 1 lit. g, Art. 32 DSGVO)

Nur, was der Code und die Konfiguration tatsächlich umsetzen, mit der Stelle, an der es steht. Was
fehlt, steht in 4.8.

### 4.1 Verschlüsselung

- **Auf dem Transportweg:** Die App spricht nur mit dem Supabase-Projekt, über HTTPS; im Browser
  kommen ihre Seiten dazu, die GitHub ebenfalls über HTTPS ausliefert (V13).
  `src/lib/env.ts` verweigert den Start mit einer Adresse, die nicht `https` ist; unverschlüsseltes
  `http` lässt es nur für lokale und private Netzadressen zu, die eine Version für Tester nie hat.
- **Gespeicherte Daten:** Supabase verschlüsselt die Datenträger (AES-256) standardmäßig (GO-LIVE,
  „What to do now“); in Supabases Sicherheitsunterlagen oder im DPA bestätigen: zu prüfen. Für
  direkte Verbindungen zur Datenbank erzwingt das gehostete Projekt keine Verschlüsselung (Supabases
  Voreinstellung, gesehen am 26. Dezember 2026). Die App benutzt keine solche Verbindung;
  einschalten lässt es sich in den Einstellungen der Datenbank (Weg zu prüfen).
- **Passwörter:** nur als bcrypt-Hash (GoTrue); zwischen 8 Zeichen und 72 Bytes lang, wie der
  Anmeldeserver des gehosteten Projekts zählt (ein Buchstabe wie ä ist ein Zeichen und zwei Bytes),
  und die App sagt es vor dem Senden (`config.toml`, `src/features/auth/validation.ts`). Eine Regel
  zu Zeichenarten gibt es nicht, es zählt vor allem
  die Länge (Entscheidung des Betreibers); eine Prüfung gegen bekannte geleakte Passwörter gäbe es
  im gehosteten Projekt erst in einem bezahlten Tarif. Wird eine Adresse bestätigt, der ein Code
  zum Bestätigen geschickt worden war, leert die Datenbank den Hash, bis die App das Passwort der
  Person setzt (V1).
- **Auf dem Gerät:** Die Sitzung liegt im iOS-Schlüsselbund bzw. verschlüsselt mit dem
  Android-Keystore (`expo-secure-store`, `src/lib/secure-storage.ts`), nie in AsyncStorage, ebenso
  der Merkzettel zu einem Code aus einer E-Mail (V1). Auf iOS mit `WHEN_UNLOCKED_THIS_DEVICE_ONLY`:
  nur auf diesem Gerät und nur entsperrt lesbar, nicht in Backups für ein anderes iPhone (ein Test
  prüft, dass jeder Aufruf diese Option mitgibt). Auf
  Android ist sie von Auto Backup und der Geräteübertragung ausgenommen (Config-Plugin von
  `expo-secure-store`). Das Plugin läuft mit `faceIDPermission: false`, weil die App keine
  Biometrie nutzt (`app.json`).
- **Im Browser** gibt es keinen Schlüsselbund: Sitzung und Merkzettel liegen im `localStorage`, im
  Klartext, lesbar für jedes Skript derselben Adresse und für jeden, der den Browser benutzen kann
  (Lücke L10). Dagegen steht in jeder Seite der App eine Inhaltsregel (CSP, von
  `scripts/build-web-app.mjs` eingesetzt): Skripte nur von der eigenen Adresse, Verbindungen nur zum
  Supabase-Projekt. Die Adresse gehört dem Betreiber allein (`github.io` steht auf der Public Suffix
  List, andere Seiten dort teilen den Speicher nicht). Auf der Hilfeseite und der
  Datenschutzerklärung läuft kein Skript, auf der 404-Seite der Adresse nur kurze, die in der Seite
  selbst stehen und die ihre Inhaltsregel einzeln nennt, und dann das der App.
- **Bewusst nicht:** Ende-zu-Ende-Verschlüsselung der Briefe. Das ist offen gelegt
  (Datenschutzerklärung 3.4, Store-Texte).

### 4.2 Zugriffskontrolle in der Datenbank

- **Row Level Security mit `force`** auf allen sieben Tabellen in `public`: `profiles`, `cities`,
  `bats`, `friendships`, `messages`, `blocks`, `reports`. `force` gilt auch für den Eigentümer der
  Tabelle.
- **`messages`, `bats`, `blocks` und `reports`** haben keine Rechte und keine Policies für die
  API-Rollen. Gelesen und geschrieben wird nur über `SECURITY DEFINER`-Funktionen, die genau das
  zurückgeben, was eine Seite sehen darf: Der Empfänger sieht vor der Landung nichts, nicht einmal,
  dass eine Fledermaus kommt; der Absender sieht nie `opened_at`; `reports` kann keine API-Rolle
  lesen.
- **`profiles`:** lesen nur die eigene Zeile; ändern nur die Spalten `display_name` und `city_id`.
  Der Benutzername ist damit unveränderlich, und `has_corresponded` setzt nur `send_message`. Ein
  gesperrtes Konto kann auch Name und Stadt nicht mehr ändern (Trigger `profiles_refuse_suspended`,
  V7).
- **`friendships`:** lesen nur die eigenen Zeilen.
- **Gesperrte Konten:** Jede Funktion, die ein Client aufrufen kann, außer der Städtesuche, fragt
  zuerst `private.caller()`, und das weist ein gesperrtes Konto sofort ab, nicht erst, wenn sein
  Zugangs-Token abläuft (V7).
- **Geringste Rechte:** `20261031120000_least_privilege.sql` entzieht die Standardrechte, die
  Supabase sonst jeder neuen Tabelle und Funktion gibt, und gewährt nur, was die App braucht. Das
  Schema `private` ist für die API-Rollen nicht erreichbar, auch nicht die Zählung der
  Freundschaftsanfragen darin (V3). `privileges.db.test.mjs` listet jedes Recht jeder API-Rolle auf
  jeder Tabelle und Funktion; eine neue Tabelle oder Funktion lässt den Test fehlschlagen, bis
  jemand über ihre Rechte entschieden hat.
- **`search_path = ''`** in jeder Funktion, mit voll qualifizierten Namen; bei `SECURITY DEFINER`
  verhindert das, dass ein Aufrufer Objekte unterschiebt.
- **`delete_own_account()` nimmt keine Argumente:** Es gibt keine ID, die man fälschen könnte; die
  Funktion löscht immer nur den Aufrufer.
- **Regeln auf dem Server:** Zustellzeit, drei Fledermäuse, Briefe nur unter Freunden, eine neue
  Stadt erst nach 24 Stunden, sobald ein Brief an den Kurier oder von ihm ging, Längen- und
  Meldegrenzen, höchstens 20 neue Freundschaftsanfragen je Konto und Stunde, ein Anzeigename mit
  etwas darin, das man sieht, höchstens 4.096 Bytes Angaben bei der Registrierung – alles in
  Postgres, nicht in der App.

### 4.3 Anmeldung, Schlüssel und Verwaltungszugang

- Die App enthält nur den öffentlichen Schlüssel (anon bzw. publishable), der ohne Anmeldung keine
  persönlichen Daten öffnet. `src/lib/env.ts` verweigert den Start mit einem Service-Role- oder
  Secret-Schlüssel (Präfix `sb_secret_`, oder `role: service_role` in einem alten JWT).
- Zugangs-Token gelten 3600 Sekunden; Rotation der Refresh-Token mit 10 Sekunden
  Wiederverwendungsfenster (`config.toml`).
- Anonyme Anmeldung und manuelles Verknüpfen von Identitäten sind aus. Ein Wechsel der E-Mail-Adresse
  muss auf der alten und der neuen Adresse bestätigt werden (`double_confirm_changes`);
  `secure_password_change` ist an.
- In den Vorlagen der App trägt jede E-Mail, die GoTrue zum Bestätigen, Zurücksetzen, Anmelden,
  Adresswechsel, Einladen oder erneuten Bestätigen schickt, einen Code aus acht Ziffern und keinen
  Link (V10). Ein Link brachte über das URL-Schema der App eine ganze Anmeldung mit, für jede App
  auf dem Telefon, die auf das Schema hört. Das gehostete Projekt nimmt die Vorlagen erst mit
  eigenem SMTP; bis dahin führt der Link in Supabases eigenen E-Mails auf die Hilfeseite und zu
  keiner App (`supabase/config.toml`; was davon offen bleibt: V10, Lücke L3). Die App nutzt den
  impliziten Ablauf von
  supabase-js, nicht PKCE (`src/lib/supabase.ts`).
- Wird eine Adresse bestätigt, der ein Code zum Bestätigen geschickt worden war, nimmt die
  Datenbank dem Konto in derselben Anweisung das Passwort (V1): Wer sich vor der Person, der die
  Adresse gehört, mit ihr registriert hat, meldet sich mit seinem Passwort danach nicht mehr an. Bis
  die App das Konto eingerichtet hat, hält sie die Person auf dem Bildschirm mit dem Code; nach
  einer Registrierung löscht „Start over“ dort das Konto.
- Verwaltungszugang (Supabase-Dashboard, SQL) hat nur der Betreiber. Der persönliche Access Token
  für die Einrichtung wird danach widerrufen (GO-LIVE, „Setting up the hosted project“).
  Zwei-Faktor-Anmeldung für alle Verwaltungskonten: noch offen (Abschnitt 5.2).

### 4.4 Datensparsamkeit und datenschutzfreundliche Voreinstellungen (Art. 25)

- Keine Werbung, keine Analyse, kein Tracking, keine Push-Nachrichten, keine Absturz-SDKs; keine
  Geräte- oder Werbe-IDs, keine Push-Token. Kein SDK außer supabase-js nimmt Verbindung auf;
  Realtime wird nicht benutzt.
- Das Alter wird nicht gespeichert. Kein GPS: Die Stadt kommt aus einer Liste, die Suche läuft auf
  dem Server, und die App erfährt nie Koordinaten.
- Keine Lesebestätigungen, keine Tipp-Anzeige, kein Online-Status. `opened_at` sieht nur der
  Empfänger.
- Keine Suche nach Fremden und keine öffentlichen Profile: Anfragen nur über den genauen
  Benutzernamen, höchstens 20 neue je Konto und Stunde (V3). Wer blockiert hat, sieht den
  Anzeigenamen der blockierten Person nicht mehr.
- Auf dem Gerät nur die Sitzung und, solange ein Code aus einer E-Mail nicht getan hat, wofür er
  war, der Merkzettel dazu (V1). Briefe, angefangene Briefe, Freundeslisten, Notizen zu Meldungen
  und die zuletzt gewählte Einstellung von „Also block“ hält die App nur im Speicher, und mit dem
  Schließen der App sind sie weg (was ein Browser von getipptem Text selbst behält: V1); angefangene
  Briefe und „Also block“ je angemeldeter Person, und beim Abmelden ebenso. Nur im Speicher ist auch
  eine Sitzung, die beim Abmelden losgelassen wurde, ohne dass der Server die Abmeldung rechtzeitig
  bestätigte, und die eines gelöschten Kontos (V1).
- Was eine Registrierung an Angaben mitschicken kann, begrenzt die Datenbank auf 4.096 Bytes (V1).
- Inhalte in POST-Bodies statt in URLs, keine Parameter in den Postgres-Protokollen (V8). Auch die
  Adressen der Seiten im Browser tragen nur Kennungen, keine Namen und keine E-Mail-Adresse (V1,
  V13).
- Auf Android fordert die App nur die Berechtigung `INTERNET` an: `app.json` sperrt
  `SYSTEM_ALERT_WINDOW`, `VIBRATE`, `READ_EXTERNAL_STORAGE` und `WRITE_EXTERNAL_STORAGE`, die Expos
  Vorlage und `expo-file-system` sonst ins Manifest brächten (Commit 191bc50), und `USE_BIOMETRIC`
  und `USE_FINGERPRINT`, die `expo-secure-store` über `androidx.biometric` mitbringt – die App
  nutzt nichts davon. Im fertigen Manifest bleibt daneben voraussichtlich nur
  `com.nightcourier.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` aus `androidx.core`: eine
  Berechtigung der App an sich selbst, die niemandem sonst etwas erlaubt. Zu prüfen am ersten
  Build (google-play.md, Abschnitt 3). `src/tests/app-config.test.ts` schlägt
  fehl, wenn sich diese Zeilen ändern, ebenso bei Face ID (4.1).
- Kontakt- und Datenschutz-Links kommen aus der Build-Konfiguration (`src/lib/links.ts`); Angaben
  zum Betreiber stehen weder im Code noch im Repository.

### 4.5 Löschung und Fristen, technisch umgesetzt

- **Kontolöschung in der App** (`delete_own_account()`, Apple 5.1.1(v), Art. 17): löscht den
  Anmeldedatensatz; per Kaskade folgen Profil, Fledermäuse, Freundschaften, Blockierungen, die
  Zählung der Freundschaftsanfragen und alle Briefe auf beiden Seiten, danach die Einträge des
  Kontos im Anmeldeprotokoll. Die Funktion sperrt vorher alle betroffenen Zeilen in fester
  Reihenfolge (`private.lock_courier_rows`), damit gleichzeitige Löschungen aufeinander warten,
  statt sich gegenseitig festzufahren (Deadlock); ein Trigger gibt einem Freund die Fledermaus
  zurück, deren Brief noch flog. Ein gesperrtes oder entferntes Konto weist sie ab (V7).
- **Entfernen durch den Betreiber** (`private.remove_account`): löscht dasselbe und sperrt die
  Anmeldung für genau `private.ban_period()` (zwei Jahre ab dem Entfernen).
- **Löschen durch den Betreiber auf Anfrage** (`private.delete_account`, 5.4): löscht wie die
  Kontolöschung in der App, mit denselben Sperren in derselben Reihenfolge und samt den Einträgen
  des Kontos im Anmeldeprotokoll, und sperrt nichts. Der Knopf „Delete user“ im Dashboard tut
  das nicht und wird dafür nicht benutzt.
- **Täglicher Auftrag** `private.tidy_up()` (pg_cron-Job `tidy-up`, `43 4 * * *`, UTC): löscht
  zuerst samt Profil eine Registrierung, deren E-Mail-Adresse 7 Tage nach dem letzten Code zur
  Bestätigung (`auth.users.confirmation_sent_at`; ohne Code: nach der Registrierung) noch nicht
  bestätigt ist (`private.unconfirmed_sign_up_lifetime()`). Wer am siebten Tag einen neuen Code
  anfordert, hat dessen Tag, und vor dem Löschen fragt der Auftrag noch einmal nach. Solange die
  Bestätigung aus ist, findet er Konten, die der Betreiber von Hand angelegt hat, ohne die Adresse
  zu bestätigen (im Dashboard oder über die Admin-API), und löscht auch sie nach dieser Woche;
  anmelden kann sich ein solches Konto nicht. Dann löscht er den Anmeldedatensatz eines entfernten
  Kontos, sobald die Sperre abgelaufen ist; Einträge im Anmeldeprotokoll nach 30 Tagen; Sitzungen,
  die 90 Tage nicht benutzt wurden, mit ihren Refresh-Token; er entfernt die Namen von der
  Registrierung aus `auth.users` und `auth.identities`; leert die vorherige Stadt nach einem
  abgeschlossenen Umzug; löscht die Zählung der Freundschaftsanfragen eines Kontos, deren Stunde
  mehr als einen Tag zurückliegt; und behält das Laufprotokoll von pg_cron (`cron.job_run_details`)
  eine Woche, auch einen Lauf, den ein Neustart abgebrochen hat: eine Woche ab seinem Beginn. Ein
  Lauf, der vor seinem Beginn abgebrochen wurde, hat keine Zeit; er geht, sobald ein später
  nummerierter Lauf vor mehr als einer Woche begann (`20261121180000_tidy_up_ages.sql`).
- **Was bei fehlenden Rechten passiert:** Jeder Schritt an einer Tabelle von Supabase
  (`auth.audit_log_entries`, `auth.users`, `auth.identities`, `auth.sessions`,
  `cron.job_run_details`) steht für sich: Fehlt das Recht oder die Tabelle, wird er übersprungen,
  die anderen laufen weiter, und `tidy_up` gibt die übersprungenen Schritte mit Grund zurück, etwa
  `sign-in log: permission denied for table audit_log_entries`. Ein leeres Ergebnis – eine leere
  Liste, `[]`, in psql `{}` – heißt:
  Jeder Schritt lief. Bricht Postgres einen Schritt ab, weil er und eine Anfrage aufeinander
  warteten (Deadlock), wird nur dieser Schritt zurückgerollt, im Ergebnis genannt
  (`…: deadlock detected`) und in der nächsten Nacht nachgeholt; die Zählung der
  Freundschaftsanfragen übergeht eine Zeile, die gerade gebraucht wird, und wartet nie. Jeder
  andere Fehler bricht den ganzen Lauf ab. Ein übersprungener Schritt ist kein Fehler; der Lauf
  steht in `cron.job_run_details` deshalb trotzdem auf `succeeded`, und was fehlt, zeigt der
  Aufruf von Hand (5.2, 5.7) und sonst nur eine Warnung im Server-Protokoll
  (`the tidy-up left out: …`). Geprüft in den Datenbanktests (`housekeeping.db.test.mjs`) mit
  einer Rolle, die `auth.users` nicht anfassen darf: Die übrigen Schritte laufen, die drei an
  `auth.users` (unbestätigte Registrierungen und abgelaufene Sperren löschen, Namen entfernen)
  stehen im Ergebnis. Am lokalen Stack ergibt der Aufruf als `postgres` `{}` (Commit acd4efe).
  `delete_own_account()` überspringt das Löschen im Anmeldeprotokoll ebenso, aber ohne es zu
  melden (V8).
- **Meldungen:** Löschung nach 180 Tagen durch den stündlichen pg_cron-Job `forget-old-reports`;
  bei Kontolöschung `on delete set null`.
- **GoTrue:** löscht Sitzungen selbst nur nach `not_after`, das ohne Höchstdauer nie gesetzt ist;
  unbenutzte Sitzungen löscht deshalb `tidy_up` (V1). Ersetzte Refresh-Token löscht GoTrue nur, wenn
  sein Aufräumen eingeschaltet ist (V1, Lücke L8).
- **Gerät:** Die Sitzung wird beim Abmelden entfernt, auch wenn der Server nicht antwortet (die
  App wartet höchstens fünf Sekunden auf ihn), und nach der Kontolöschung, sobald die App weiß,
  dass das Konto weg ist (V1). Den Merkzettel zu einem Code vergisst sie, sobald getan ist, wofür
  der Code war, und bei jedem Abmelden (V1).

### 4.6 Integrität und Belastbarkeit

- Die Datenbank erzwingt die Regeln mit Constraints (`slot between 1 and 3`,
  `unique (owner_id, slot)`), Sperren (`private.lock_pair` für Anfragen und Blockierungen; je eine
  Sperre für das Zählen von Meldungen und von Freundschaftsanfragen; eine Sperre je Kurier, mit der
  jedes Schreiben, das einen Kurier nennt, auf das Ende seines Kontos wartet,
  `20261114120008_courier_gate.sql`) und wiederholbarem Senden (`client_ref`).
- Tests: Jest; Datenbanktests, die die echten Migrationen in PGlite abspielen; Nebenläufigkeitstests
  gegen ein echtes Postgres in der CI. `npm run verify` läuft in der CI bei jedem Push; vor jedem
  Commit soll es laut README laufen, ein Hook erzwingt das nicht.
- Verfügbarkeit: durch Supabase. Automatische Sicherungen macht der kostenlose Tarif keine (V9,
  Lücke L14), und ein Projekt mit zu wenig Aktivität kann er pausieren (6.9).

### 4.7 Organisatorisch

- Nur der Betreiber verwaltet den Dienst. Meldungen sieht er mindestens einmal am Tag durch (GO-LIVE,
  „Handling a report“, mit dem Ablauf je nach Schwere).
- Angaben zum Betreiber, Zugangsdaten und Demo-Anmeldungen stehen nie im öffentlichen Repository;
  Demo-Konten sind erfunden.
- Exporte für die Polizei werden nach der Übergabe gelöscht.

### 4.8 Bekannte Lücken

Was der Code heute noch nicht leistet, mit dem jeweils naheliegenden Weg. Jede Behebung ändert
dieses Verzeichnis, die Datenschutzerklärung und die Store-Formulare mit.

| Nr. | Lücke                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Möglicher Weg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| L1  | Eine benutzte Sitzung läuft nie ab; eine unbenutzte bleibt mit IP-Adresse und User-Agent bis zu 91 Tage (ein verlorenes Handy also bis dahin)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Höchstdauer unter `[auth.sessions]` in `config.toml`, sobald der Tarif das erlaubt (eine Einstellung bezahlter Tarife; zu prüfen). Bis dahin: abmelden, oder den Betreiber bitten, die Sitzungen zu löschen                                                                                                                                                                                                                                                                                         |
| L2  | Briefe bleiben unbegrenzt, und niemand kann einen einzelnen löschen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Ob eine Frist oder eine Löschfunktion nötig ist (Speicherbegrenzung, Art. 5 Abs. 1 lit. e): zu prüfen. Bis dahin steht es offen in der Datenschutzerklärung                                                                                                                                                                                                                                                                                                                                         |
| L3  | E-Mail-Bestätigung aus: fremde Adressen können registriert werden; nach einem Tippfehler hilft bei einem vergessenen Passwort nur noch der Betreiber (5.4, „Berichtigung“); bis es eigenes SMTP gibt, kommt auch sonst kein Code per E-Mail, und Supabases eigene E-Mails tragen einen Link, der anmeldet, wer ihn öffnet (V10); kein Adresswechsel in der App                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Eigenes SMTP, dann Bestätigung an (GO-LIVE), bevor sich jemand außerhalb des Freundeskreises registriert, auch ein Prüfer von Apple oder Google. Bis dahin macht der Betreiber einen Code von Hand (V10). Die App ist dafür fertig: Bestätigen und ein neues Passwort gehen mit einem Code aus der E-Mail (V1, V10)                                                                                                                                                                                 |
| L4  | Offene Freundschaftsanfragen laufen nie ab                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Frist erwägen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| L5  | Keine Selbstauskunft und kein Export in der App                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Abfrage in Abschnitt 5.3                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| L6  | Betreiber und Supabase können jeden Brief im Klartext lesen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Die Zusage beschließen, nur gemeldete Briefe zu lesen; offen gelegt ist es schon                                                                                                                                                                                                                                                                                                                                                                                                                    |
| L7  | Während einer Sperre bleiben neben der E-Mail-Adresse auch Passwort-Hash und Zeitpunkte zwei Jahre ab dem Entfernen stehen, die Sitzungen mit IP-Adresse und User-Agent bis zu rund 91 Tage                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Beim Entfernen auch die Sitzungen löschen (5.6), bei einer Drohung erst nach dem Export für die Polizei (GO-LIVE, „A threat“); einen anderen Grund, sie stehen zu lassen, gibt es dann nicht mehr. Dann die Datenschutzerklärung (3.8) mit ändern. Entscheidung des Betreibers                                                                                                                                                                                                                      |
| L8  | Das gehostete Projekt erlaubt `tidy_up` jeden Schritt (leere Liste am 26. Dezember 2026). Fehlte je ein Recht, würde nur dieser Schritt übersprungen und im Ergebnis genannt (4.5); der tägliche Lauf meldet trotzdem `succeeded`, und die Datenschutzerklärung stimmte an dieser Stelle nicht. Das Anmeldeprotokoll schreibt das Projekt erst, wenn der Betreiber es im Dashboard einschaltet (V8). Ob GoTrue ersetzte Refresh-Token aufräumt, ist offen; wenn nicht, wächst die Kette einer benutzten Sitzung um etwa eine Zeile je Stunde Nutzung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `select private.tidy_up();` monatlich von Hand (zum ersten Mal am 26. Dezember 2026, ohne übersprungenen Schritt); es muss eine leere Liste ergeben (`[]`, in psql `{}`; 5.2, 5.7). Für die Token: `GOTRUE_DB_CLEANUP_ENABLED` auf dem gehosteten Projekt erfragen, sonst `tidy_up` ersetzte Token nach einem Tag löschen lassen (Code-Änderung; vorher prüfen, dass GoTrues Erkennung wiederverwendeter Token das verträgt)                                                                        |
| L9  | Ordnung: Im SQL-Editor des Dashboards gespeicherte Anweisungen können Nutzer-IDs und E-Mail-Adressen aus dem Runbook enthalten (5.3, 5.4, der Code von Hand in V10)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Anweisungen dort nur mit den Platzhaltern speichern, ausgefüllte löschen, gelegentlich aufräumen                                                                                                                                                                                                                                                                                                                                                                                                    |
| L10 | Im Browser liegen die Sitzung und, solange ein Code nicht getan hat, wofür er war, der Merkzettel dazu im Klartext im `localStorage` (oder nur im Arbeitsspeicher, wo der Browser ihn verweigert): Wer den Browser benutzen kann, ist als diese Person angemeldet, und ein Skript, das auf die Adresse gelangte, könnte die Sitzung lesen. Eine Webseite hat keinen besseren Ort, ohne einen eigenen Server, der die Sitzung in einem Cookie hält, das Skripte nicht lesen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Offen gelegt (Datenschutzerklärung 5). Skripte nur von der eigenen Adresse und Verbindungen nur zum Supabase-Projekt (4.1); auf die Adresse kommt nichts, was fremde Skripte lädt. Abmelden löscht beides. Bleibt für vertraute Geräte, bis die App über TestFlight und Google Play kommt; dann entscheiden, ob die Browser-Version bleibt. Behoben am 27. Dezember 2026, bevor es sie gab: Die E-Mail-Adresse bei „I forgot my password“ und Namen standen in der Adresse der Seite und im Verlauf |
| L11 | Ob ein Benutzername vergeben ist, verrät eine Registrierung jedem, auch ohne Konto: Mit einer Adresse, die noch kein Konto hat, schlägt sie für einen vergebenen Namen fehl. Mit einem Konto verrät es auch eine Freundschaftsanfrage; dort zählen nur Treffer gegen die Grenze von 20 neuen Anfragen je Stunde (V2, V3). Ob eine E-Mail-Adresse ein Konto hat, sagt eine Registrierung offen, solange die Bestätigung aus ist („There is already an account with that email address“). Ist sie an, verrät es die App noch auf zwei Wegen: Kann keine E-Mail hinausgehen (Limit der Stunde, Störung oder Adresse, die keine empfangen kann), sagt sie das nur ohne bestätigtes Konto; und wer einen vergebenen Benutzernamen kennt, kann mit ihm Adressen durchprobieren, denn an ihm scheitert die Registrierung nur für eine Adresse ohne Konto. Der Anmeldeserver verrät es außerdem selbst, was immer die App zeigt (am 26. Dezember 2026 am gehosteten Projekt gesehen): Ein neues Passwort für eine Adresse, die keine E-Mail empfangen kann, lehnt er nur mit Konto ab, und eine Sperre nennt er auf jedes Passwort und jeden Code (GO-LIVE, „Known gaps already logged“) | Beim Benutzernamen eine Änderung an der Datenbank: eine Registrierung, die an einem vergebenen Namen nicht scheitert, oder eine Prüfung der Namen, die keine Adresse braucht; ob sie nötig ist, entscheidet der Betreiber. Bei der Adresse die Schritte 2 und 4 in GO-LIVE, „Before a second person can sign up“: ein E-Mail-Limit weit über den Registrierungen einer Stunde, die Bestätigung an (L3). Was der Anmeldeserver sonst selbst verrät, kann die App nicht ändern                        |
| L12 | Ändert der Betreiber die E-Mail-Adresse eines Kontos (5.4), bleibt die alte in `auth.users.raw_user_meta_data` (`email`), wo GoTrue sie bei der Registrierung eingetragen hat, und damit im `user_metadata` jedes Zugangs-Tokens, solange das Konto besteht (V1; in der Durchsicht gesehen)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Beim Berichtigen auch dort die Adresse ändern; wie, ist zu prüfen                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| L13 | Weitere Angaben, die eine Registrierung an der App vorbei mitschickt, bleiben bis zur Grenze von 4.096 Bytes im Kontodatensatz und in jedem Zugangs-Token, solange das Konto besteht: `tidy_up` entfernt nur Benutzername und Anzeigename (V1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `tidy_up` auch die übrigen Angaben entfernen lassen, außer denen, die GoTrue selbst schreibt (Code-Änderung)                                                                                                                                                                                                                                                                                                                                                                                        |
| L14 | Keine Sicherung: Der kostenlose Supabase-Tarif macht keine automatischen; was in der Datenbank verloren geht, ist verloren (V9)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Von Hand eine Kopie machen, dann mit Aufbewahrungsort und Frist in V9, in der Datenschutzerklärung (9 und 11), auf der Hilfeseite und in `google-play.md`; oder ein bezahlter Tarif. Entscheidung des Betreibers (GO-LIVE, „Traps to diarise“)                                                                                                                                                                                                                                                      |

Am 4. November 2026 behoben (Migration `20261104120000_privacy_housekeeping.sql`,
`src/lib/secure-storage.ts`, `app.json`, GO-LIVE): Das Anmeldeprotokoll überdauerte die
Kontolöschung und wurde nie gelöscht; Sperren liefen 100 Jahre und wurden nie gelöscht; die Namen
von der Registrierung blieben für immer im Kontodatensatz und in jedem Token; Sitzungen liefen nie
ab, auch unbenutzte nicht; die vorherige Stadt blieb bis zum nächsten Umzug; das Laufprotokoll von
pg_cron wuchs ohne Ende; die iOS-Sitzung lag mit `WHEN_UNLOCKED` auch in Backups für andere Geräte;
`expo-secure-store` deklarierte Face ID; GO-LIVE schlug eine Benachrichtigung über Meldungen vor,
ohne zu sagen, dass sie inhaltsleer sein muss, und sein Ablauf bei einer Drohung passte nicht mehr
zu `remove_account` (jetzt: mit `private.ban_period()` sperren, eine Woche später entfernen). Später
am selben Tag (Commits acd4efe und 191bc50): Die beiden Schritte von `tidy_up` an `auth.users` waren
nicht abgesichert, sodass ein einziges fehlendes Recht dort den ganzen Lauf zurückgerollt hätte;
jetzt steht jeder Schritt für sich, und `tidy_up` gibt die übersprungenen zurück. Außerdem trugen
Expos Vorlage und `expo-file-system` vier Android-Berechtigungen ins Manifest ein, die die App nicht
nutzt (4.4).

Vom 14. bis 21. November 2026 behoben, nach einer Durchsicht des ganzen Projekts (Migrationen
`20261114120000` bis `20261121160000`, die App bis Commit 187439c): Ein gesperrtes Konto konnte bis
zu einer Stunde weiter schreiben und sich selbst löschen, samt den Briefen, die die meldende Person
kopieren können sollte, und der gesperrten Anmeldung; ein Konto konnte unbegrenzt
Freundschaftsanfragen stellen; ein Anzeigename konnte unsichtbar sein oder anders lesen, als er
gespeichert war; eine Registrierung konnte ein Megabyte Angaben mitschicken, die GoTrue zweimal
speicherte; ein Link in den E-Mails brachte über das URL-Schema der App eine ganze Anmeldung mit;
wer sich vor der Person, der eine Adresse gehört, mit dieser Adresse registriert hatte, meldete sich
nach ihrer Bestätigung noch mit seinem Passwort an; der Knopf „Delete user“ im Dashboard konnte mit
einer Landung in einen Deadlock geraten (jetzt `private.delete_account`, 5.4); und Abmelden ließ
ohne Netz 25 bis 40 Sekunden warten, bevor die Sitzung vom Gerät ging (jetzt höchstens fünf
Sekunden). Zuletzt, mit `20261121180000_tidy_up_ages.sql`: Eine unbestätigte Registrierung zählte
ihre Woche ab der Registrierung, sodass ein am siebten Tag angeforderter Code mit dem Konto in der
Nacht verschwand; und ein Lauf von pg_cron, den ein Neustart abbrach, blieb für immer im
Laufprotokoll.

---

## 5. Checkliste: was der Betreiber selbst tun muss

### 5.1 Verträge zur Auftragsverarbeitung (Art. 9 DSG, Art. 28 DSGVO)

- [x] **Supabase:** Der Data Processing Addendum (DPA) gilt, ohne Anfrage und ohne Unterschrift.
      Im Dashboard der Organisation steht unter „Legal Documents“ wörtlich: „Data Processing
      Addendum (DPA) - Our Data Processing Addendum is incorporated into our Terms of Service
      (https://supabase.com/terms), so all organizations get its protections automatically. No
      separate signed DPA is needed. If you signed a DPA with us previously, that agreement
      remains binding.“ Er gilt also über die Nutzungsbedingungen, die der Betreiber mit dem Konto
      angenommen hat. Der Betreiber hat das am 25. November 2026 gesehen; an welchem Tag das Konto
      die Nutzungsbedingungen angenommen hat, ist nicht bekannt. Nachweislich gilt der DPA deshalb
      seit dem **25. November 2026**; nie ein früheres Datum dafür einsetzen. Der frühere Weg
      („Request DPA“, dann ein Dokument über PandaDoc zum Unterzeichnen) ist nicht mehr nötig. Der
      Bau der Webseiten mit `LAUNCH_STATE=live` verlangt dieses Datum als `DPA_SINCE=2026-11-25`
      und bricht ohne es ab, ebenso mit einem `EFFECTIVE_DATE` davor. Das Projekt in Zürich, die
      andere Voraussetzung, besteht seit dem 26. Dezember 2026. Live wird gebaut, kurz bevor jemand
      außer dem Betreiber ein Konto bekommt; bis dahin die Webseiten nur mit
      `LAUNCH_STATE=before-launch` bauen, also mit dem Hinweis oben auf jeder Seite, dass Night
      Courier noch nicht gestartet ist (GO-LIVE, „Where the web pages live“).
- [ ] **Supabase, Inhalt des DPA:** den
      [DPA](https://supabase.com/legal/customer-resources/data-processing-addendum) und die
      [Nutzungsbedingungen](https://supabase.com/terms) so, wie sie heute stehen, als PDF mit Datum
      ablegen, in den eigenen Unterlagen des Betreibers, nicht in diesem Repository. Darin
      nachlesen, was am 26. Dezember 2026 nur in Suchauszügen zu sehen war: dass der Vertragspartner
      die Supabase Pte. Ltd. in Singapur ist; dass der DPA die Standardvertragsklauseln der EU
      enthält (Durchführungsbeschluss (EU) 2021/914, Modul 2) und einen Zusatz für die Schweiz
      (Schedule 2) mit den Anpassungen, unter denen der EDÖB die Klauseln anerkannt hat (Art. 16
      Abs. 2 lit. d DSG). Abschnitt 7 der Datenschutzerklärung nennt die Gesellschaft, Abschnitt 8
      die Klauseln und bietet eine Kopie davon an. Das muss stimmen, bevor jemand außer dem
      Betreiber ein Konto bekommt.
- [ ] Supabases
      [Liste der Unterauftragsverarbeiter](https://supabase.com/legal/customer-resources/subprocessor-list)
      lesen (Fassung vom 12. Oktober 2026) und ablegen. Schon bekannt: Vor der API liegt Cloudflare
      (an den Antworten des Projekts gesehen), und die Protokolle liegen nach Supabases Angabe in
      der EU; so steht es in Abschnitt 2 und in der Datenschutzerklärung (7, 8). Ob man sich für
      Änderungen der Liste benachrichtigen lassen kann: zu prüfen.
- [ ] Ob für den Zugriff aus Singapur und den USA neben den Standardvertragsklauseln eine eigene
      Transfer-Folgenabschätzung nötig ist, oder ob die genügt, die Supabase
      [veröffentlicht](https://supabase.com/downloads/docs/Supabase+TIA+250314.pdf) (nur im
      Suchauszug gesehen): zu prüfen. Ob Microsoft, GitHub, Apple, Google und Cloudflare unter dem
      Swiss-US Data Privacy Framework (für das DSG; vom Bundesrat als angemessen anerkannt, in Kraft
      seit 15. September 2024) und dem EU-US Data Privacy Framework (für Menschen in der EU)
      zertifiziert sind, auf dataprivacyframework.gov nachsehen und in Abschnitt 2 und der
      Datenschutzerklärung (8) eintragen.
- [ ] **E-Mail-Versanddienst: Resend.** Gewählt; der Betreiber hat dort ein Konto eröffnet. Der
      Versand ist noch nicht eingerichtet, und bis er über Resend läuft, erhält Resend nichts.
      Einen Vertrag zu unterzeichnen gibt es nicht: Nach Resends eigener Dokumentation ist sein DPA
      von Resend vorunterzeichnet und gilt für jedes Konto; die unterzeichnete Fassung steht im
      Dashboard unter Settings → Documents zum Herunterladen (mit Datum privat ablegen). Er enthält
      die Standardvertragsklauseln der EU, und Resend ist nach dem EU-US Data Privacy Framework
      zertifiziert. Am 26. Dezember 2026 hat der Betreiber eine eigene Domain auf später verschoben;
      bis dahin bleibt die E-Mail-Bestätigung aus, und Resend erhält weiterhin nichts. Was bleibt,
      in dieser Reihenfolge: eine eigene Domain des Betreibers, die Resend dafür braucht, dort
      einrichten und bestätigen und ihre Region festlegen; die SMTP-Einstellungen im gehosteten
      Projekt eintragen (GO-LIVE, „Before a second person can sign up: custom SMTP“); dann Resend in
      der Datenschutzerklärung nennen (4, neben Supabase bei denen, die die E-Mail-Adresse sehen; 7,
      mit Sitz und Link; 8, wenn er in den USA sitzt oder dort verarbeitet, mit seiner Absicherung;
      9 und 11, wie lange er das Versandprotokoll aufbewahrt, das die Kontolöschung nicht erreicht;
      dieses auch auf der Hilfeseite und in `google-play.md` unter „Was bleibt“) und hier Abschnitt
      2 und V10 nachführen. Für das DSG zu prüfen: ob Resend auch nach dem Swiss-US Data Privacy
      Framework zertifiziert ist oder sein DPA die Anpassungen für die Schweiz enthält (Art. 16
      DSG).
- [ ] **GitHub (Webseiten und Browser-Version, V13):** prüfen, ob GitHub für GitHub Pages als Auftragsbearbeiter
      handelt und einen Vertrag dafür anbietet (für ein privates Gratiskonto vermutlich nicht: zu
      prüfen) oder als eigener Verantwortlicher; wie lange es die IP-Adressen aufbewahrt; ob es
      zertifiziert ist (oben). Ist es weder zertifiziert noch durch einen Vertrag gebunden,
      rechtlich klären, ob eine Ausnahme nach Art. 17 DSG trägt oder ein anderer Hoster nötig ist.
      Keine Cookies und keine Inhalte von Dritten auf den Seiten.
- [ ] **Microsoft:** Für ein Outlook.com-Verbraucherpostfach gibt es nach hiesiger Kenntnis keinen
      Vertrag zur Auftragsverarbeitung (zu prüfen; nach DSG ebenso, Art. 9 DSG). Entweder
      festhalten, warum das vertretbar ist, oder für Night Courier ein Postfach bei einem Anbieter
      nutzen, der einen solchen Vertrag anbietet.
- [ ] **Apple und Google:** Es gelten ihre Entwicklervereinbarungen. Ob sie für die Testerdaten
      eigene Verantwortliche sind: zu prüfen.

### 5.2 Vor dem Start

- [x] Das Repository `vnznznznz.github.io` anlegen und die Datenschutzerklärung mit ausgefüllten
      Platzhaltern unter `{{PRIVACY_POLICY_URL}}` veröffentlichen, die Kontaktseite unter
      `{{SUPPORT_URL}}` (V13): geschehen am 10. November 2026.
- [x] Die Seiten mit dem Hinweis neu bauen und veröffentlichen, dass Night Courier noch nicht
      gestartet ist. Die Fassung vom 10. November 2026 trug ihn nicht. Geschehen mit der Fassung
      vom 21. November 2026; die Prüfung aus GO-LIVE, „Where the web pages live“, ergab am 26.
      Dezember 2026 wie verlangt 2, 1 und 1.
- [ ] Die PRÜFEN-Hinweise der Datenschutzerklärung abarbeiten. Sie waren beim Veröffentlichen noch
      offen. Was davon erledigt sein muss, bevor jemand außer dem Betreiber ein Konto bekommt, steht
      als Liste in GO-LIVE, „Where the web pages live“; bis dahin die Seiten nur mit
      `LAUNCH_STATE=before-launch` bauen, also mit dem Hinweis, dass Night Courier noch nicht
      gestartet ist.
- [ ] Unmittelbar bevor jemand außer dem Betreiber ein Konto bekommt, auch ein Prüfer von Apple oder
      Google: die Seiten mit `LAUNCH_STATE=live`, `DPA_SINCE=2026-11-25` und dem Datum des Tages als
      `EFFECTIVE_DATE` bauen und veröffentlichen, wenn die Liste dort erfüllt ist. Die Prüfung dort
      ergibt dann dreimal 0.
- [ ] Klären, ob ein Vertreter in der EU nach Art. 27 DSGVO nötig ist (Abschnitt 1; rechtlicher
      Rat). Wenn ja, benennen und in der Datenschutzerklärung (1) nennen.
- [ ] Den Meldeweg des EDÖB für Datenpannen nachsehen und im privaten Exemplar eintragen
      (Abschnitt 1, 5.5).
- [ ] Ein ausgefülltes Exemplar dieses Verzeichnisses privat ablegen, mit Datum.
- [ ] Zwei-Faktor-Anmeldung für Supabase, GitHub (von dort kommt die Browser-Version der App),
      Apple, Google und das Microsoft-Konto des Postfachs; Datenbankpasswort und Demo-Zugänge nur im
      Passwortmanager; Access Tokens nach der Einrichtung widerrufen.
- [ ] Jeder Person, die sich vor dem eigenen SMTP registriert, vorher dreierlei sagen: die
      E-Mail-Adresse genau eintippen; bei einem vergessenen Passwort dem Betreiber schreiben, weil
      kein Code per E-Mail kommt; keinen Link öffnen, falls doch eine E-Mail mit einem kommt
      (GO-LIVE, „The shortest path to friends using it“, Schritt 4; V10).
- [ ] Eigenes SMTP und E-Mail-Bestätigung an, sobald es eine eigene Domain gibt (vom Betreiber
      am 26. Dezember 2026 auf später verschoben), spätestens bevor sich jemand außerhalb des
      Freundeskreises registriert, auch ein Prüfer von Apple oder Google (L3; GO-LIVE, „Before a
      second person can sign up“). Die Texte ändern sich in zwei Schritten, wie der PRÜFEN- bzw.
      TO-CHECK-Hinweis zu 3.10 es sagt. Sobald die E-Mails der App mit einem Code verschickt werden:
      in 3.10 und auf der Hilfeseite streichen, dass keiner kommt, und Resend nennen (5.1). Sobald
      die Bestätigung an ist: fünf Stellen je Sprache, drei in 3.10, eine in Abschnitt 4, eine in
      der Tabelle in Abschnitt 9; hier V1, V10 und L3. Nach jedem der beiden die Seiten mit neuem
      `EFFECTIVE_DATE` neu bauen (GO-LIVE, „Where the web pages live“).
- [x] Nach dem Einspielen der Migrationen auf das gehostete Projekt (GO-LIVE, „Setting up the hosted
      project“, Schritt 4, mit den Befehlen für die Abfragen): Am 26. Dezember 2026 zeigte
      `select jobname, schedule from cron.job` die Aufträge `deliver-due-messages`,
      `forget-old-reports` und `tidy-up`, und `select private.tidy_up();` ergab eine leere Liste
      (`[]`, in psql `{}`; 4.5, V8). Der Aufruf löscht nichts, was der tägliche Auftrag nicht auch
      löschen würde. Nennt das Ergebnis je einen Schritt, stimmt die Datenschutzerklärung (3.1, 3.8,
      3.9, 9) an dieser Stelle nicht: Supabase-Support fragen oder die Erklärung anpassen, bis es
      gelöst ist.
- [x] Nachsehen, dass `tidy-up` von selbst läuft (täglich um 04:43 UTC; GO-LIVE, „Setting up the
      hosted project“, Schritt 4, hat die Abfrage): Am 27. Dezember 2026 lief er dort zum ersten Mal
      von selbst, mit `succeeded` und ohne Warnung im Protokoll der Datenbank, und
      `select private.tidy_up();` ergab danach eine leere Liste. Die beiden anderen Aufträge liefen
      seit dem 26. Dezember von selbst, alle mit `succeeded`.
- [ ] Das Anmeldeprotokoll im Dashboard einschalten: Authentication → Audit Logs → „Write audit logs
      to the database“ (V8; GO-LIVE, „Setting up the hosted project“, Schritt 2). Neue Projekte
      haben es aus, und Supabases API ändert es nicht.
- [ ] Frühestens 31 Tage, nachdem das Anmeldeprotokoll eingeschaltet wurde, diese Abfrage (V8;
      GO-LIVE, „Setting up the hosted project“, sagt, was der Befehl braucht). `zu_alt` muss 0 sein
      und `alle` mehr als 0. Ist auch `alle` 0, wird das Protokoll nicht geschrieben, oder es hat
      sich in den letzten 30 Tagen niemand angemeldet: Dann sagt die 0 nichts.

  ```bash
  npx supabase@3.2.0 db query --remote --read-only \
    "select count(*) filter (where created_at < now() - interval '31 days') as zu_alt, count(*) as alle from auth.audit_log_entries"
  ```

- [ ] Eine Frist für das Postfach festlegen (V11).
- [ ] Entscheiden, ob die Zusage „Ich lese Briefe nur, wenn sie mir gemeldet werden“ gilt (L6).
- [x] Was der kostenlose Supabase-Tarif aufbewahrt, eintragen: Server-Protokolle einen Tag (V8), in
      die Datenschutzerklärung (3.9, 9, 11), auf die Hilfeseite und in `google-play.md`; keine
      automatischen Sicherungen (V9), nur in die Datenschutzerklärung (9). Geschehen am 26. Dezember
      2026; bei einem anderen Tarif ist es wieder zu ändern. Veröffentlicht wird es mit dem nächsten
      Bau der Seiten.
- [ ] Entscheiden, was gegen die Pausen des kostenlosen Tarifs geschieht (6.9) und ob von Hand
      gesichert wird (L14); GO-LIVE, „Traps to diarise“, hat die Möglichkeiten.
- [ ] Prüfen, ob eine Datenschutz-Folgenabschätzung nötig ist – nach dem DSG bei voraussichtlich
      hohem Risiko (Art. 22 DSG), nach der DSGVO nach Art. 35: Minderjährige als schutzbedürftige
      Betroffene, dazu Freitext, der sensible Daten enthalten kann. Nach den Leitlinien der
      europäischen Datenschutzbehörden (WP 248) sprechen zwei erfüllte Kriterien in der Regel für
      eine Folgenabschätzung. Was der EDÖB dazu veröffentlicht, und welche Liste nach Art. 35 Abs.
      4 DSGVO für einen Verantwortlichen ohne Niederlassung in der EU maßgeblich ist: zu prüfen.
      Das Ergebnis der Prüfung festhalten. Bleibt nach einer Folgenabschätzung trotz der Maßnahmen
      ein hohes Risiko, verlangt das DSG vorher die Stellungnahme des EDÖB (Art. 23 DSG). Hier
      stand früher, dass dann nach § 38 Abs. 1 Satz 2 BDSG auch ein Datenschutzbeauftragter zu
      benennen ist; das war für einen Betreiber in Deutschland geschrieben (Abschnitt 1, 6.21).
- [ ] Die Rechtsgrundlage für Nutzer unter 16 prüfen (Art. 6 Abs. 1 lit. b oder Einwilligung nach
      Art. 8; Verträge mit Minderjährigen; in der Schweiz die Urteilsfähigkeit).
- [x] Bei Google Play die Folgen der Altersgrenze für die Families Policy entscheiden
      (`google-play.md`, Abschnitt 5). Entschieden am 5. November 2026: Die Altersgrenze ist 13,
      die Zielgruppe 13–15, 16–17 und 18 und älter, ohne eine Gruppe unter 13. Damit gilt die
      Families Policy nicht (zu prüfen: es sei denn, Google hält den Eintrag für kinderansprechend).
      Es gibt keine Altersabfrage und kein gespeichertes Altersmerkmal; V1 bleibt ohne Alter.
      Würde Google die Families Policy doch anwenden, wäre ein solches Merkmal eine neue
      Datenkategorie in V1.

### 5.3 Eine Auskunftsanfrage beantworten (Art. 25 und 28 DSG, Art. 15 und 20 DSGVO)

1. **Eingang notieren.** Nach dem DSG ist die Auskunft kostenlos und in der Regel innerhalb von 30
   Tagen zu erteilen (Art. 25 DSG); ob und wie sich die Frist verlängern lässt: zu prüfen. Nach der
   DSGVO ist die Frist ein Monat ab Eingang (Art. 12 Abs. 3). Sie lässt sich um zwei weitere Monate
   verlängern, wenn das wegen der Komplexität oder der Zahl der Anträge nötig ist; das muss der
   Person innerhalb des ersten Monats mit Gründen mitgeteilt werden. Die Auskunft ist kostenlos
   (Art. 12 Abs. 5). Wer innerhalb von 30 Tagen antwortet, hält beides ein.
2. **Identität klären.** Kommt die Anfrage von der E-Mail-Adresse des Kontos, genügt das in der
   Regel; geantwortet wird dann in einer neuen E-Mail an diese Adresse, weil sich ein Absender
   fälschen lässt. Sonst um Bestätigung von dieser Adresse bitten (Art. 12 Abs. 6); eine
   Ausweiskopie nur,
   wenn es wirklich nicht anders geht. Fragen Eltern für ihr Kind, so nachfragen, dass klar ist,
   dass sie es sind (Datenschutzerklärung 10).
3. **Daten aus der Datenbank holen:** die Abfrage unten im SQL-Editor des Supabase-Dashboards
   ausführen. Sie liest nur. Das Ergebnis als JSON-Datei speichern: Das ist zugleich das „gängige,
   maschinenlesbare Format“ für Art. 20. Liegt ein noch unbenutzter Code von Hand vor (V10), ist die
   Zeit bei `passwort_reset_angefordert` einen Tag zu spät: in der Antwort dazusagen.
4. **Was außerhalb der Datenbank liegt**, dazu nehmen: E-Mails mit der Person im Postfach; ob sie
   auf einer Testerliste steht (Play Console, TestFlight); ob es einen Export für die Polizei gibt,
   der sie betrifft; Server-Protokolle, falls noch vorhanden (sie bleiben einen Tag, V8).
5. **Die Rechte anderer schützen** (Art. 15 Abs. 4). Bei Meldungen über die Person nichts über die
   meldende Person herausgeben; die Abfrage lässt `reporter_id` und die Notiz der meldenden Person
   deshalb weg. Ob und wie weit die Notiz nach Abwägung doch herauszugeben ist: zu prüfen. Nach dem
   DSG kann die Auskunft eingeschränkt werden, soweit überwiegende Interessen Dritter es verlangen
   (Art. 26 DSG). Hier stand früher § 29 Abs. 1 Satz 2 BDSG, geschrieben für einen Betreiber in
   Deutschland (6.21). Ebenso lässt sie weg, wer die Person blockiert hat: Die blockierte Person
   erfährt das in der App nie (V5), und die Auskunft soll es nicht nachholen (Abwägung nach Art. 15
   Abs. 4: zu prüfen). Briefe, die die Person bekommen hat, enthalten auch Daten des Absenders,
   sind ihr aber ohnehin bekannt.
6. **Antworten:** die Kopie, dazu die Angaben nach Art. 15 Abs. 1 und 2 – Zwecke, Kategorien,
   Empfänger, Speicherdauer, die Rechte auf Berichtigung, Löschung, Einschränkung und Widerspruch,
   das Beschwerderecht, die Herkunft (von der Person selbst; bei Meldungen von anderen Nutzern),
   keine automatisierten Entscheidungen, und die Länder, in die Daten gehen (Schweiz, EU, Singapur,
   USA), mit ihren Garantien (Abschnitt 2). Das DSG verlangt im Wesentlichen dasselbe (Art. 25 Abs.
   2 DSG; ob
   etwas fehlt: zu prüfen). Dafür genügt meist ein Verweis auf die passenden Abschnitte
   der Datenschutzerklärung.
7. **Aufräumen und festhalten:** die Exportdatei nach dem Versand löschen; Datum von Eingang und
   Antwort notieren, ohne die Daten selbst aufzubewahren.

Die Abfrage, am 4. November 2026 am lokalen Stack geprüft (in einer schreibgeschützten Transaktion,
für ein Konto mit Briefen, Sitzungen und Anmeldeprotokoll, eines ohne und eine unbekannte Adresse)
und am 17. November 2026 noch einmal, mit den beiden Änderungen dieses Tages. Am 21. November 2026
kamen `briefe_gehabt` (`has_corresponded`, V2), die Zählung der neuen Freundschaftsanfragen (V3)
und der Zeitpunkt des letzten Bestätigungscodes dazu, und jede Stadt steht nun so da, wie die App
sie nennt: mit dem Zusatz, der eine von zwei gleichnamigen Städten eines Landes erkennbar macht,
und dem Land, etwa „Friedberg (near Augsburg), DE“. So geprüft am lokalen Stack, schreibgeschützt,
und mit den Migrationen in PGlite für ein Konto mit einem Brief, einem Umzug und einer Anfrage, und
am 26. Dezember 2026 auf dem gehosteten Projekt für ein Testkonto. Nur `<E-Mail-Adresse des Kontos>`
ersetzen; es steht an genau einer Stelle, oben in `me`. Groß- und Kleinschreibung spielt dabei keine
Rolle: GoTrue speichert jede Adresse in Kleinbuchstaben, und die Abfrage vergleicht so (vorher fand
eine Adresse mit Großbuchstaben nichts, und das sah aus wie „kein Konto“). Das Anmeldeprotokoll
findet sie über die Nutzer-ID und über die E-Mail-Adresse,
auch in `traits`: Dort, und nur dort, nennen die Einträge die Person, die der Betreiber über das
Dashboard auslöst (`user_signedup`, `user_modified`, `user_deleted`; sie stehen unter
`service_role`, nicht unter der ID des Kontos):

```sql
-- Auskunft nach Art. 25 DSG und Art. 15 DSGVO: alles, was die Datenbank zu einem Konto hält.
-- Liest nur.
with me as (
  select id, id::text as id_text, email from auth.users
  where lower(email) = lower('<E-Mail-Adresse des Kontos>')
),
-- Eine Stadt, wie die App sie nennt: mit dem Zusatz, der zwei gleichnamige Städte eines Landes
-- auseinanderhält, und dem Land.
orte as (
  select c.id, c.name || coalesce(' (' || c.qualifier || ')', '') || ', ' || c.country_code as ort
  from public.cities c
)
select jsonb_pretty(jsonb_build_object(
  'konto', (
    select jsonb_build_object(
      'id', u.id, 'email', u.email, 'angelegt', u.created_at, 'geaendert', u.updated_at,
      'letzte_anmeldung', u.last_sign_in_at, 'email_bestaetigt', u.email_confirmed_at,
      'bestaetigungscode_gesendet', u.confirmation_sent_at,
      'passwort_reset_angefordert', u.recovery_sent_at, 'gesperrt_bis', u.banned_until,
      'anmelde_metadaten', u.raw_user_meta_data)
    from auth.users u join me on me.id = u.id),
  'anmeldeidentitaeten', (
    select jsonb_agg(jsonb_build_object(
      'anbieter', i.provider, 'daten', i.identity_data,
      'angelegt', i.created_at, 'letzte_anmeldung', i.last_sign_in_at))
    from auth.identities i join me on me.id = i.user_id),
  'sitzungen', (
    select jsonb_agg(jsonb_build_object(
      'angelegt', s.created_at, 'zuletzt_benutzt', s.updated_at, 'ip', s.ip,
      'user_agent', s.user_agent)
      order by s.created_at)
    from auth.sessions s join me on me.id = s.user_id),
  'token_erneuerungen', (
    select jsonb_agg(r.created_at order by r.created_at)
    from auth.refresh_tokens r join me on me.id_text = r.user_id),
  'anmeldeprotokoll', (
    select jsonb_agg(jsonb_build_object(
      'zeit', a.created_at, 'ereignis', a.payload ->> 'action', 'ip', a.ip_address)
      order by a.created_at)
    from auth.audit_log_entries a
    join me
      on me.id_text = a.payload ->> 'actor_id'
      or me.email = a.payload ->> 'actor_username'
      or me.id_text = a.payload -> 'traits' ->> 'user_id'
      or me.email = a.payload -> 'traits' ->> 'user_email'),
  'profil', (
    select jsonb_build_object(
      'benutzername', p.username, 'anzeigename', p.display_name,
      'stadt', c.ort, 'vorherige_stadt', sc.ort, 'stadt_gewechselt', p.city_changed_at,
      'briefe_gehabt', p.has_corresponded,
      'angelegt', p.created_at, 'geaendert', p.updated_at)
    from public.profiles p
    join me on me.id = p.id
    left join orte c on c.id = p.city_id
    left join orte sc on sc.id = p.settled_city_id),
  'fledermaeuse', (
    select jsonb_agg(jsonb_build_object('platz', b.slot, 'status', b.status, 'geaendert', b.updated_at)
      order by b.slot)
    from public.bats b join me on me.id = b.owner_id),
  'freundschaften', (
    select jsonb_agg(jsonb_build_object(
      'mit', o.username, 'angefragt_von_mir', f.requester_id = me.id, 'status', f.status,
      'angefragt', f.created_at, 'angenommen', f.accepted_at))
    from public.friendships f
    join me on me.id in (f.requester_id, f.addressee_id)
    left join public.profiles o
      on o.id = case when f.requester_id = me.id then f.addressee_id else f.requester_id end),
  'neue_anfragen_dieser_stunde', (
    select jsonb_build_object('stunde_begann', k.hour_began_at, 'anfragen', k.requests)
    from private.friend_request_counts k join me on me.id = k.courier_id),
  'blockiert', (
    select jsonb_agg(jsonb_build_object('wen', o.username, 'seit', bl.created_at))
    from public.blocks bl join me on me.id = bl.blocker_id
    left join public.profiles o on o.id = bl.blocked_id),
  'briefe', (
    select jsonb_agg(jsonb_build_object(
      'richtung', case when m.sender_id = me.id then 'gesendet' else 'empfangen' end,
      'mit', o.username, 'text', m.body, 'von_stadt', oc.ort, 'nach_stadt', dc.ort,
      'km', m.distance_km, 'gesendet', m.sent_at, 'landet', m.deliver_at,
      'gelandet', m.delivered_at,
      'geoeffnet', case when m.recipient_id = me.id then m.opened_at end)
      order by m.sent_at)
    from public.messages m
    join me on me.id in (m.sender_id, m.recipient_id)
    left join public.profiles o
      on o.id = case when m.sender_id = me.id then m.recipient_id else m.sender_id end
    left join orte oc on oc.id = m.origin_city_id
    left join orte dc on dc.id = m.destination_city_id),
  'meine_meldungen', (
    select jsonb_agg(jsonb_build_object(
      'gemeldet', r.created_at, 'ueber', r.reported_username, 'grund', r.reason,
      'notiz', r.note, 'brieftext', r.letter_body, 'erledigt', r.resolved_at))
    from public.reports r join me on me.id = r.reporter_id),
  -- Ohne reporter_id und ohne Notiz: wer gemeldet hat, bleibt geschützt (Art. 15 Abs. 4).
  'meldungen_ueber_mich', (
    select jsonb_agg(jsonb_build_object(
      'gemeldet', r.created_at, 'grund', r.reason, 'namen_damals',
      jsonb_build_array(r.reported_username, r.reported_display_name),
      'brieftext', r.letter_body, 'brief_gesendet', r.letter_sent_at,
      'erledigt', r.resolved_at, 'ergebnis', r.resolution))
    from public.reports r join me on me.id = r.reported_id)
)) as auskunft;
```

Ist das Konto schon gelöscht, findet die Abfrage nichts mehr. Was dann noch übrig sein kann: das
Anmeldeprotokoll (bis zu 30 Tage; die Bedingung aus 5.4, Schritt 3, mit `select *` statt `delete`
findet die Einträge) und Meldungen. Meldungen über die Person tragen keine Nutzer-ID mehr, nur
Benutzername und Anzeigename von damals – und Benutzernamen werden nach einer Löschung neu
vergeben; nur mit Vorsicht zuordnen.
Meldungen, die die Person selbst gemacht hat, lassen sich gar nicht mehr zuordnen: Eine Meldung
speichert über die meldende Person nur `reporter_id`, und die ist dann leer. Ist das Konto entfernt
und noch gesperrt, findet die Abfrage den Kontodatensatz, die Identität, die Sitzungen und das
Anmeldeprotokoll weiter, aber kein Profil mehr.

### 5.4 Eine Löschanfrage beantworten (Art. 32 Abs. 2 DSG, Art. 17 DSGVO)

1. Meist kann die Person selbst löschen: Your profile → Delete my account. Ein gesperrtes Konto
   kann das nicht, die Datenbank weist es ab (V7); seine Bitte kommt per E-Mail. Kommt die Bitte
   per E-Mail: Eingang notieren, Identität wie in 5.3 klären; Frist wie dort.
2. **Konto löschen**, im SQL-Editor des Supabase-Dashboards: erst die Nutzer-ID zur Adresse
   nachsehen, dann löschen.

   ```sql
   select id, email, banned_until from auth.users
   where lower(email) = lower('<E-Mail-Adresse>');

   select private.delete_account('<Nutzer-ID>');
   ```

   `private.delete_account` löscht wie `delete_own_account()`: die Anmeldung, per Kaskade Profil,
   Fledermäuse, Freundschaften, Blockierungen, die Zählung der Freundschaftsanfragen und alle
   Briefe auf beiden Seiten, und die Einträge im Anmeldeprotokoll, die das Konto selbst ausgelöst
   hat. Es sperrt nichts: Die E-Mail-Adresse
   ist sofort wieder frei. Gibt es das Konto nicht (mehr), meldet es
   `there is no account <Nutzer-ID>` und ändert nichts. Zeigt die erste Abfrage in `banned_until`
   ein Datum in der Zukunft, ist das Konto gesperrt oder wegen eines Regelverstoßes entfernt
   (V7): `delete_account` löscht es trotzdem, und die Sperre mit ihm. Dann erst abwägen, ob die
   Sperre der Löschung vorgeht („Die anderen Rechte“ unten), und das Ergebnis mitteilen.

   **Nicht** den Knopf im Dashboard nehmen (Authentication → Users → Delete user). Er löscht mit
   einer einzigen Anweisung, die die Zeilen des Kontos in einer anderen Reihenfolge erreicht als
   alles andere hier: Landet in dem Moment ein Brief, scheitert eines von beiden (Deadlock; in
   der Prüfung nachgestellt). `delete_account` nimmt sie in derselben Reihenfolge wie die
   Kontolöschung in der App (`private.lock_courier_rows`). Außerdem schreibt der Knopf selbst
   einen Eintrag `user_deleted` mit Nutzer-ID und E-Mail-Adresse der Person ins Anmeldeprotokoll.
   (`private.remove_account` ist für entfernte Konten und sperrt die Adresse zwei Jahre ab dem
   Entfernen: V7. Bei einer Löschanfrage nicht sperren.)

3. **Im Anmeldeprotokoll löschen, was die Person sonst noch nennt.** `delete_account` findet die
   Einträge des Kontos an ihrer `actor_id`. Was der Betreiber selbst über das Dashboard an dem
   Konto getan hat – angelegt, geändert, früher einmal mit dem Knopf gelöscht –, steht dort
   unter `service_role` statt unter der ID des Kontos und nennt die Person nur in `traits`
   (`user_id`, `user_email`). Diese Anweisung erfasst beides; der tägliche Auftrag käme erst nach
   30 Tagen:

   ```sql
   delete from auth.audit_log_entries
   where payload ->> 'actor_id' = '<Nutzer-ID>'
      or payload ->> 'actor_username' = lower('<E-Mail-Adresse>')
      or payload -> 'traits' ->> 'user_id' = '<Nutzer-ID>'
      or payload -> 'traits' ->> 'user_email' = lower('<E-Mail-Adresse>');
   ```

   Scheitert sie mit `permission denied for table audit_log_entries`, darf `postgres` auf dem
   gehosteten Projekt dort nicht löschen. Dann hat auch `delete_account` diese Einträge stehen
   lassen, ohne es zu melden, und `select private.tidy_up();` nennt den Schritt `sign-in log`
   (5.2; V8): Die Einträge bleiben, bis das mit Supabase geklärt ist.

   Die Anweisungen der Schritte 2 und 3 laufen so, wie sie hier stehen, bei jedem `npm run verify`
   auf der Testdatenbank (`scripts/runbooks.test.mjs`). Am 26. Dezember 2026 liefen sie auch auf dem
   gehosteten Projekt, für ein Testkonto, und `postgres` durfte im Anmeldeprotokoll löschen.

4. **Sagen, was bleibt und warum** (Art. 17 Abs. 3): Meldungen bis zu 180 Tage (V6);
   Server-Protokolle, bis Supabase sie löscht, im kostenlosen Tarif nach einem Tag (V8); Sicherungen
   nur, wenn es welche gibt, also in einem bezahlten Tarif oder von Hand gemacht (V9); der
   E-Mail-Verkehr zur Anfrage als Nachweis. Im Anmeldeprotokoll nennt nach den Schritten 2 und 3
   nichts mehr die Person. Nur wenn Schritt 3 scheiterte, stehen ihre Einträge dort noch, mit
   Nutzer-ID und E-Mail-Adresse: Dann genau das sagen, und Bescheid geben, sobald sie gelöscht
   sind.
5. **Empfängern Bescheid geben** (Art. 19), soweit Daten weitergegeben wurden und das möglich ist –
   etwa der Polizei bei einer übergebenen Meldung (ob nötig: zu prüfen).
6. Die Person von Testerlisten nehmen (Play Console, TestFlight), wenn sie dort steht.
7. Die Löschung bestätigen und Datum notieren.

Sonderfälle, die die Datenschutzerklärung zusagt, jeweils mit den Schritten 2 und 3, also **ohne
Sperre**: Hat ein Kind unter 16 ohne Erlaubnis ein Konto, wird es auf Bitte der Eltern gelöscht,
nachdem geklärt ist, dass die Bitte von ihnen kommt (Datenschutzerklärung 10). Hat jemand eine
fremde E-Mail-Adresse registriert, wird das Konto auf Bitte des Inhabers der Adresse gelöscht
(3.10). Hat sich vor dem Start jemand anderes als der Betreiber registriert, darf dessen Konto weg:
So steht es im Hinweis oben auf den Seiten. Die Nutzer-ID genügt dafür, die Adresse wird nicht
nachgesehen (GO-LIVE, „Closing sign-up, and opening it again“). Erfährt der Betreiber, dass jemand
jünger als 13 ist, löscht er das Konto (Datenschutzerklärung 10), ebenfalls mit `select
private.delete_account('<Nutzer-ID>');` und Schritt 3, oder die Person löscht es selbst. Nicht mit
`private.remove_account`: Dessen Sperre gilt nur für Konten, die wegen Regelverstößen entfernt
werden (V7, Datenschutzerklärung 3.8), und hielte die E-Mail-Adresse eines Kindes zwei Jahre
gespeichert.

Die anderen Rechte: **Berichtigung** (Art. 32 Abs. 1 DSG, Art. 16 DSGVO) – Anzeigename und Stadt
ändert die Person selbst; die E-Mail-Adresse ändert der Betreiber im Dashboard (Weg zu prüfen).
Die alte Adresse bleibt danach in den Angaben von der Registrierung stehen, und damit in jedem
Zugangs-Token des Kontos (Lücke L12); das gehört zur Antwort an die Person.
Benutzernamen lassen sich nicht ändern (Entscheidung des Betreibers): Wer einen anderen will,
löscht das Konto und registriert sich neu. Ob das dem Recht auf Berichtigung genügt: zu prüfen
(6.16). **Einschränkung** (Art. 18) und **Widerspruch** (Art. 21) gegen Verarbeitungen nach Art. 6
Abs. 1 lit. f – im Einzelfall abwägen, Ergebnis begründet mitteilen; nach dem DSG entsprechend die
Ansprüche aus Art. 32 Abs. 2 DSG (eine Bearbeitung unterlassen, keine Weitergabe an Dritte,
löschen). Lehnt der Betreiber etwas ab, teilt er das unverzüglich, spätestens innerhalb eines Monats
mit, mit Gründen und dem Hinweis auf das Beschwerderecht bei einer Aufsichtsbehörde – dem EDÖB, bei
Menschen in der EU auch der Behörde dort – und auf einen gerichtlichen Rechtsbehelf (Art. 12 Abs.
4).

### 5.5 Eine Datenpanne (Art. 24 DSG, Art. 33 und 34 DSGVO)

Eine Datenpanne ist eine Verletzung der Sicherheit, die zur Vernichtung, zum Verlust, zur
Veränderung, zur unbefugten Offenlegung von oder zum unbefugten Zugang zu personenbezogenen Daten
führt (Art. 4 Nr. 12; im DSG „Verletzung der Datensicherheit“, Art. 5 lit. h DSG). Bei Night
Courier zum Beispiel:

- ein Service-Role- oder Secret-Schlüssel oder das Datenbankpasswort ist nach außen gelangt;
- ein Verwaltungskonto (Supabase, Microsoft, Apple, Google) wurde übernommen;
- ein Vorfall bei Supabase (Supabase muss ihn unverzüglich melden, Art. 33 Abs. 2 DSGVO; nach dem
  DSG ebenso, Art. 24 Abs. 3 DSG);
- ein verlorener oder gestohlener Rechner mit Exporten (Auskunft, Polizei);
- eine E-Mail mit Daten an die falsche Person, oder eine Rundmail mit offenen Empfängern;
- Daten, die versehentlich ins öffentliche Repository gelangt sind (zum Beispiel Screenshots);
- ein Fehler in einer Funktion, der jemandem Daten anderer zeigt.

Schritte:

1. **Eindämmen, sofort:** betroffene Schlüssel neu erzeugen (Supabase: API-Schlüssel bzw.
   JWT-Secret, Datenbankpasswort) und den neuen öffentlichen Schlüssel in einer neuen App-Version
   ausliefern; Sitzungen beenden; Konten mit neuem Passwort und Zwei-Faktor-Anmeldung sichern;
   gegebenenfalls Registrierung abschalten (`enable_signup`); eine fehlerhafte Funktion
   zurücknehmen.
2. **Zeitpunkt notieren, an dem die Panne bekannt wurde.** Von da an laufen die 72 Stunden der
   DSGVO; das DSG verlangt die Meldung „so rasch als möglich“.
3. **Bewerten:** welche Daten, wie viele Personen und Datensätze, sind Minderjährige betroffen,
   waren Menschen in der EU betroffen, waren Brieftexte dabei (sie können Sensibles enthalten),
   welche Folgen drohen. Die Schwellen sind verschieden: Das DSG verlangt die Meldung erst bei
   voraussichtlich **hohem** Risiko, die DSGVO schon, wenn ein Risiko nicht unwahrscheinlich ist.
   - Voraussichtlich **kein Risiko** für die Betroffenen: nicht melden, aber dokumentieren
     (Schritt 6).
   - **Risiko**, aber kein hohes: Sind Menschen in der EU betroffen, der zuständigen
     Aufsichtsbehörde in der EU melden (Schritt 4); sonst nicht melden, aber dokumentieren.
   - **Hohes Risiko:** dem EDÖB melden (Schritt 4), bei Menschen in der EU auch der Behörde dort,
     und die Betroffenen benachrichtigen (Schritt 5).
4. **Meldung an die Aufsichtsbehörde:**
   - **An den EDÖB** (Art. 24 DSG), wenn die Panne voraussichtlich zu einem hohen Risiko für die
     Betroffenen führt: so rasch wie möglich, über seinen Meldeweg (Abschnitt 1). Mindestens die
     Art der Verletzung, ihre Folgen und die ergriffenen oder vorgesehenen Maßnahmen (Art. 24 Abs.
     2 DSG).
   - **In der EU** (Art. 33 DSGVO), wenn Menschen in der EU betroffen sind: unverzüglich und
     möglichst binnen 72 Stunden nach Bekanntwerden. Welche Behörde das ist, solange es keine
     Niederlassung und keinen Vertreter in der EU gibt: zu prüfen (Abschnitt 1, 6.22). Inhalt (Art.
     33 Abs. 3): die Art der Verletzung, soweit möglich mit Kategorien und ungefährer Zahl der
     Betroffenen und Datensätze; Name und Kontakt (hier: der Betreiber selbst); die
     wahrscheinlichen Folgen; die ergriffenen oder vorgeschlagenen Maßnahmen. Was noch nicht
     feststeht, darf nachgereicht werden (Abs. 4). Wird es später als 72 Stunden, die Gründe für
     die Verzögerung angeben.
5. **Benachrichtigung der Betroffenen** (Art. 34 DSGVO; nach dem DSG, wenn es zu ihrem Schutz nötig
   ist oder der EDÖB es verlangt, Art. 24 Abs. 4 DSG) bei hohem Risiko: unverzüglich, in klarer und
   einfacher Sprache, mit mindestens den Angaben nach Art. 33 Abs. 3 lit. b bis d und dem, was die
   Person selbst tun kann (etwa ihr Passwort ändern, wenn sie es anderswo auch benutzt). Weg: E-Mail
   an die Adressen in `auth.users`; ohne eigenes SMTP aus dem eigenen Postfach, und dann nur einzeln
   oder in Blindkopie, nie mit offenen Empfängern. Die App selbst hat keinen Weg, alle zu erreichen.
   Ausnahmen in Art. 34 Abs. 3 – etwa eine öffentliche Bekanntmachung statt Einzelnachrichten,
   wenn diese unverhältnismäßig aufwendig wären.
6. **Dokumentieren, jede Panne, auch die nicht gemeldeten** (Art. 33 Abs. 5 DSGVO; nach dem DSG
   ebenso, Einzelheiten und Aufbewahrungsdauer in der DSV: zu prüfen): Was ist passiert, wann
   bekannt, welche Daten und wie viele Personen, Bewertung des Risikos mit Begründung, gemeldet ja
   oder nein (Datum), Betroffene benachrichtigt ja oder nein (Datum), Maßnahmen.
7. **Nacharbeiten:** die Ursache beheben und dieses Verzeichnis, die TOM und die Datenschutzerklärung
   anpassen.

### 5.6 Sperren nach spätestens zwei Jahren beenden

Die Entscheidung: Ein entferntes Konto bleibt zwei Jahre ab dem Entfernen gesperrt, dann wird es
gelöscht. Der Code setzt das um: `private.remove_account` sperrt für genau `private.ban_period()`,
und der tägliche Auftrag `tidy_up` löscht den Anmeldedatensatz, sobald die Sperre abgelaufen ist.
`banned_until` trägt damit das Ende der Sperre selbst; eine eigene Liste ist nicht nötig. Was der
Betreiber noch selbst tut:

- **Nie von Hand länger sperren.** Ein Konto entfernen nur mit:

  ```sql
  select private.remove_account('<reported_id>');
  ```

- **Bei einer Drohung** soll die meldende Person erst Kopien machen können, bevor die Briefe
  verschwinden (GO-LIVE, „A threat“; Datenschutzerklärung 3.8). `remove_account` sperrt und löscht
  in einem Schritt. Wer warten muss, sperrt zuerst nur und entfernt später:

  ```sql
  update auth.users set banned_until = now() + private.ban_period() where id = '<reported_id>';
  -- später, wenn die meldende Person Kopien hat:
  select private.remove_account('<reported_id>');
  ```

  Der erste Schritt sperrt ein Konto, das noch besteht, vorläufig – ab da weist die Datenbank jede
  Anfrage des Kontos ab, die über das Lesen der eigenen Profilzeile, der eigenen
  Freundschaftszeilen und der Städteliste hinausgeht, auch die Löschung des eigenen Kontos (V7) –;
  der zweite setzt die Sperre neu, und die zwei Jahre zählen ab dem Entfernen. GO-LIVE
  („Handling a report“, „A threat“) beschreibt genau diesen Ablauf, mit einer Woche Wartezeit, der
  E-Mail an die meldende Person (samt dem Hinweis, dass sie eine Blockierung zuerst aufheben muss,
  um die Briefe zu sehen) und dem Export für die Polizei; die Datenschutzerklärung (3.7, 3.8) sagt
  dasselbe.

  **Den zweiten Schritt nicht vergessen.** Bis dahin bleibt das Konto mit Profil und allen Briefen
  bestehen, und `tidy_up` löscht nur gesperrte Konten _ohne_ Profil. Bliebe es dabei, wäre die
  Anmeldung nach zwei Jahren wieder offen und das Konto mit allem Übrigen wieder da. Diese Abfrage
  zeigt gesperrte Konten, die noch ein Profil haben; nach einer Woche muss jedes darin entfernt
  sein:

  ```sql
  select u.id, u.banned_until from auth.users u
  where u.banned_until > now()
    and exists (select 1 from public.profiles p where p.id = u.id);
  ```

- **Erweist sich eine Drohung in der Woche als unbegründet**, wird das Konto nicht entfernt,
  sondern die vorläufige Sperre aufgehoben, und die meldende Person erfährt es (GO-LIVE, „A
  threat“). Nur bei einem Konto, das sein Profil noch hat – die Abfrage oben zeigt sie:

  ```sql
  update auth.users set banned_until = null where id = '<reported_id>';
  ```

- **Wahlweise beim Entfernen auch die Sitzungen löschen** (Lücke L7), bei einer Drohung erst nach
  dem Export. Sonst gehen sie mit `tidy_up` rund 91 Tage nach der Sperre. Vorher am lokalen Stack
  ausprobieren, dass die Sperre danach weiter greift (zu prüfen):

  ```sql
  delete from auth.sessions where user_id = '<reported_id>';
  ```

- **Einmal im Monat** (Kalendererinnerung) nachsehen, dass der Auftrag läuft (`succeeded`), dass
  er keinen Schritt überspringt und dass keine abgelaufene Sperre übrig ist. Die zweite Abfrage muss
  eine leere Liste ergeben (`[]`, in psql `{}`), die dritte 0; dazu die Abfrage oben nach
  gesperrten Konten mit Profil. `succeeded`
  allein genügt nicht: Ein übersprungener Schritt ist kein Fehler (4.5). `nulls last` in der ersten
  Abfrage, weil ein Lauf, den ein Neustart vor seinem Beginn abbrach, keine `start_time` hat und
  sonst zuoberst stünde, bis `tidy_up` ihn nach etwa einer Woche löscht.

  ```sql
  select status, start_time from cron.job_run_details
  where jobid = (select jobid from cron.job where jobname = 'tidy-up')
  order by start_time desc nulls last limit 3;

  select private.tidy_up();

  select count(*) from auth.users u
  where u.banned_until is not null
    and u.banned_until < now()
    and not exists (select 1 from public.profiles p where p.id = u.id);
  ```

- **Nach zwei Jahren** ist sonst nichts zu tun. Bleibt eine abgelaufene Sperre doch stehen, läuft
  `tidy_up` nicht, oder es überspringt den Schritt: Dann nennt `select private.tidy_up();` ihn mit
  Grund (`expired bans: …`), oder der Fehler steht in `cron.job_run_details`. Bis das gelöst ist,
  den Datensatz von Hand löschen: `select private.delete_account('<Nutzer-ID>');` (5.4, Schritt 2;
  nicht mit dem Knopf im Dashboard).

### 5.7 Regelmäßig

- **Täglich:** neue Meldungen ansehen (GO-LIVE).
- **Monatlich:** nachsehen, dass `tidy-up` läuft (Status `succeeded` in `cron.job_run_details`)
  und `select private.tidy_up();` eine leere Liste ergibt, dass keine abgelaufene Sperre übrig ist
  und kein gesperrtes Konto länger als eine Woche ein Profil hat (5.6); Testerlisten aufräumen; das
  Postfach nach der festgelegten Frist aufräumen; prüfen, dass keine Exporte (Auskunft, Polizei)
  mehr herumliegen.
- **Jährlich:** dieses Verzeichnis, die TOM und die Datenschutzerklärung durchgehen; Supabases
  Unterauftragsverarbeiter und die Fristen des Tarifs prüfen; das Datum unten eintragen.
- **Bei jeder Änderung**, die andere Daten erhebt oder sie anders verwendet – eine neue Spalte oder
  Tabelle, ein neues SDK, Push-Nachrichten, Avatare, ein Altersmerkmal für Google, ein neuer
  Dienst –: dieses Verzeichnis, die Datenschutzerklärung und die Store-Formulare
  (`app-store.md`, Abschnitt 3; `google-play.md`, Abschnitt 6) zusammen ändern.

---

## 6. Zu prüfen (gesammelt)

1. Ob die Ausnahme vom Verzeichnis nach Art. 12 Abs. 5 DSG und Art. 24 DSV greift (sie nennt
   natürliche Personen; sie entfällt bei umfangreicher Bearbeitung besonders schützenswerter
   Personendaten oder einem Profiling mit hohem Risiko); ob Art. 30 Abs. 5 DSGVO eine Privatperson
   überhaupt erfasst (das Verzeichnis wird so oder so geführt).
2. Die Rechtsgrundlage bei Nutzern unter 16 (Art. 6 Abs. 1 lit. b oder Art. 8; Verträge mit
   Minderjährigen; in der Schweiz die Urteilsfähigkeit, Art. 16 und 19 ZGB). Ob der Satz zum DSG
   in Abschnitt 3 (Grundsätze statt Rechtsgrundlage, Art. 6, 30 und 31 DSG) so stehen bleiben kann.
3. § 25 Abs. 2 Nr. 2 TDDDG für die Sitzung auf dem Gerät und den Merkzettel daneben, auch im
   Speicher des Browsers (V1): für einen
   Betreiber in Deutschland geschrieben; ob es oder eine entsprechende Schweizer Regel für einen
   Anbieter in der Schweiz gilt.
4. Art. 9 für Briefe, die besondere Kategorien enthalten (im DSG „besonders schützenswerte
   Personendaten“); Art. 10 für Meldungen über Straftaten; Art. 6 Abs. 4 DSGVO bzw. Art. 6 Abs. 3
   und Art. 31 DSG für die freiwillige Weitergabe an die Polizei (früher § 24 Abs. 1 Nr. 1 BDSG,
   6.21).
5. Art. 17 Abs. 3 lit. e als Grundlage dafür, Meldungen über die Kontolöschung hinaus zu behalten.
6. Die Notiz der meldenden Person bei einer Auskunft: Abwägung nach Art. 15 Abs. 4 DSGVO und Art.
   26 DSG (früher § 29 Abs. 1 Satz 2 BDSG, 6.21).
7. Ob eine Datenschutz-Folgenabschätzung nötig ist (Art. 22 DSG, Art. 35 DSGVO), und welche Liste
   nach Art. 35 Abs. 4 DSGVO dafür maßgeblich ist (früher: nach § 38 Abs. 1 Satz 2 BDSG dann auch
   ein Datenschutzbeauftragter, 6.21).
8. Supabase, im Vertrag selbst nachzulesen, weil am 26. Dezember 2026 nur Suchauszüge zu sehen waren
   (Abschnitt 2, 5.1): dass der Vertragspartner die Supabase Pte. Ltd. ist; dass der DPA, der über
   die Nutzungsbedingungen gilt, die Standardvertragsklauseln (Modul 2) und den Zusatz für die
   Schweiz enthält, und dass Supabase die Klauseln an seine Unterauftragsverarbeiter weitergibt;
   deren Liste und wohin Cloudflare Daten bringt; dass die Protokolle in der EU liegen; ob die
   Transfer-Folgenabschätzung genügt, die Supabase veröffentlicht; die Verschlüsselung gespeicherter
   Daten. Außerhalb des Vertrags: ob die Staaten der EU im Anhang 1 der DSV stehen und Singapur
   nicht (Abschnitt 2); ob Cloudflare nach dem Swiss-US bzw. EU-US Data Privacy Framework
   zertifiziert ist (5.1); der Weg, für direkte Verbindungen zur Datenbank Verschlüsselung zu
   erzwingen (4.1).
9. Supabase-Tarif: ob Sitzungs-Höchstdauer und Inaktivitäts-Timeout verfügbar sind, und ob der
   Zustellauftrag als Aktivität zählt. Nachgesehen am 26. Dezember 2026: Protokolle ein Tag, keine
   automatischen Sicherungen (V8, V9), und ein kostenloses Projekt mit zu wenig Aktivität in sieben
   Tagen kann pausiert werden, etwa eine Woche nach einer Warnung per E-Mail. Solange ein Projekt
   pausiert ist, ruhen alle Löschaufträge aus 4.5 und holen erst beim ersten Lauf danach auf
   (GO-LIVE, „Traps to diarise“, mit den drei Möglichkeiten, damit umzugehen).
10. GoTrue und Postgres gehostet: ob `ip_address` im Anmeldeprotokoll gefüllt wird, sobald es
    eingeschaltet ist (lokal ist es leer, V8); ob `GOTRUE_DB_CLEANUP_ENABLED` gesetzt ist und, wenn
    nicht, ob `tidy_up` ersetzte Refresh-Token selbst löschen kann; Bereinigung abgelaufener
    Einmal-Token; ob die Sperre greift, wenn beim Entfernen auch die Sitzungen gelöscht werden; ob
    das gehostete Projekt mit eigenem SMTP die E-Mails mit den Vorlagen ohne Link verschickt, und
    wen Supabases eigene bis dahin erreichen (V10). Nicht mehr hier, weil auf dem gehosteten Projekt
    (GoTrue v2.200.0) am 26. Dezember 2026 gesehen: `tidy_up` ergibt eine leere Liste, und `tidy-up`
    steht in `cron.job` (am 27. Dezember lief er dort auch von selbst, 5.2); die Codes haben
    acht Ziffern und gelten einen Tag; Abmelden löscht alle Sitzungen (V1); eine abgelehnte
    Erneuerung eines gesperrten Kontos setzt `updated_at` der Sitzung nicht (V7); pg_graphql ist
    nicht installiert, und die Publikation `supabase_realtime` ist leer.
11. Microsoft: Rolle, Vertrag und Grundlage für die USA (Swiss-US bzw. EU-US Data Privacy
    Framework?) für das Outlook.com-Postfach.
12. Apple und Google: ihre Rolle bei Testerdaten; was App Store Connect bei Testern über einen
    öffentlichen Link zeigt; die Felder in Feedback und Absturzberichten; ob Feedback gelöscht
    werden kann; Pre-Launch-Berichte im internen Test; ihre Aufbewahrungsfristen.
13. Der E-Mail-Versanddienst, Resend (5.1): Sitz, die Region der Domain, Unterauftragsverarbeiter,
    Protokolle, Fristen; für das DSG, ob Resend nach dem Swiss-US Data Privacy Framework
    zertifiziert ist oder sein DPA die Anpassungen für die Schweiz enthält. GitHub Pages
    (V13): Rolle (eigener Verantwortlicher oder Auftragsbearbeiter), Vertrag, welche Felder und wie
    lange GitHub protokolliert, Zertifizierung nach dem Swiss-US bzw. EU-US Data Privacy
    Framework, und dass die gebauten Seiten keine Cookies setzen und nichts nachladen.
14. iOS, am ersten Build: ob Schlüsselbund-Einträge die Deinstallation überleben; dass die gebaute
    Info.plist keinen Face-ID-Hinweis mehr enthält; ob das iPhone die Antwort mit dem eigenen Profil
    trotz `Cache-Control: no-store` aufhebt (`Cache.db` im Ordner der App, V1). Wenn ja, das Profil
    über eine Datenbankfunktion lesen. Und dass dort kein Cookie von Cloudflare liegt (V1).
15. Wie nach dem Zurückspielen einer Sicherung erkannt wird, welche Konten erneut zu löschen sind.
16. Der Weg im Dashboard, um die E-Mail-Adresse zu berichtigen; und ob es dem Recht auf
    Berichtigung genügt, dass sich Benutzernamen nicht ändern lassen (5.4).
17. Ob bei einer Löschung die Polizei nach Art. 19 zu informieren ist, wenn sie eine Meldung
    bekommen hat.
18. Wie lange Nachweise über erledigte Betroffenenanfragen aufbewahrt werden.
19. Ob die Auskunft offenlegen muss, wer die Person blockiert hat (Art. 15 Abs. 4; 5.3).
20. Expo Go in der Entwicklung: ob Expo dabei Daten erhält (Abschnitt 2).
21. Das BDSG: Die Hinweise auf § 24, § 29 und § 38 BDSG waren für einen Betreiber in Deutschland
    geschrieben. Ob das BDSG für einen Verantwortlichen in der Schweiz überhaupt gilt (§ 1 Abs. 4
    BDSG), ist eine Frage für rechtlichen Rat; bis dahin stützt sich dieses Verzeichnis nicht
    darauf.
22. Vertreter in der EU (Art. 27 DSGVO): ob die Ausnahme für gelegentliche Verarbeitung passt
    (vermutlich nicht); und welche Aufsichtsbehörde in der EU eine Meldung nach Art. 33 bekommt,
    solange es keine Niederlassung und keinen Vertreter in der EU gibt.
23. Die Polizei als Empfänger: welche – die in der Schweiz oder die im Land der bedrohten Person –,
    und bei einer Polizei außerhalb der Schweiz die Grundlage für die Bekanntgabe ins Ausland (Art.
    16 und 17 DSG).
24. Die Auskunftsfrist nach dem DSG: ob und wie sich die 30 Tage verlängern lassen (5.3); was die
    DSV zur Dokumentation von Datenpannen verlangt (5.5).
25. Art. 6 Abs. 1 lit. f DSGVO als Grundlage für die Zählung der neuen Freundschaftsanfragen (V3).

---

## Änderungsverlauf

| Datum             | Änderung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Letzte Prüfung durch den Betreiber |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 4. November 2026  | Erste Fassung aus dem Datenbestand des Codes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | –                                  |
| 4. November 2026  | Gegen den Code bis Commit 665924d geprüft: 90 Tage für unbenutzte Sitzungen, Ablauf bei einer Drohung, Verhalten von `tidy_up` bei fehlenden Rechten, Auskunftsabfrage, Polizei als Empfänger von Anmeldedaten                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | –                                  |
| 4. November 2026  | Gegen den Code bis Commit 31cf850 geprüft: jeder Schritt von `tidy_up` abgesichert, Prüfung mit `select private.tidy_up();` statt der Rechteabfrage; Android-Berechtigungen; Konto eines Kindes unter 12 ohne Sperre löschen; zwei Jahre Sperre ab dem Entfernen; Anschrift öffentlich nur in der Datenschutzerklärung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | –                                  |
| 5. November 2026  | Entscheidungen des Betreibers: Er lebt in der Schweiz, als Privatperson – DSG zuerst (Verzeichnis nach Art. 12 DSG, EDÖB als Aufsicht, Datenpannen nach Art. 24 DSG, Rechte nach Art. 25, 28 und 32 DSG, die Länder Schweiz und USA mit ihren Garantien), die DSGVO für Menschen in der EU; Vertreter nach Art. 27 zu prüfen; die BDSG-Hinweise nur noch als „zu prüfen“. Altersgrenze 13 statt 12, Families Policy damit entschieden. Webseiten bei GitHub Pages (V13, Abschnitt 2)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | –                                  |
| 21. November 2026 | Gegen den Code bis Commit 187439c geprüft, nach der Durchsicht des ganzen Projekts: gesperrte Konten sofort abgewiesen, auch beim Löschen, Anmeldung wie mit falschem Passwort beantwortet (V7); Grenze und Zählung der Freundschaftsanfragen (V3); `has_corresponded`, Umzüge vor dem ersten Brief sofort (V2); Codes statt Links in allen E-Mails, kein PKCE, Passwort beim Bestätigen geleert (V1, V10, 4.3); Merkzettel auf dem Gerät (V1, 4.4); Grenze für Angaben bei der Registrierung, sichtbare Anzeigenamen; Ablauf und Deadlocks von `tidy_up` (4.5); Auskunftsabfrage mit `briefe_gehabt`, der Zählung und Städten mit Zusatz (5.3); Benutzernamen nicht änderbar (Entscheidung des Betreibers, 5.4)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | –                                  |
| 21. November 2026 | Gegen den Code bis Commit 93c70c3 nachgeführt: die Woche einer unbestätigten Registrierung ab dem letzten Code, von Hand angelegte unbestätigte Konten, das Laufprotokoll von pg_cron (V1, 4.5); was am lokalen Stack zu Abmelden und abgelehnter Erneuerung gesehen ist (V1, V7, 6.10); Meldungen über Fremde und Konten über `/auth/v1/otp` als Entscheidungen (V1, V6); Lücken L12 und L13                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | –                                  |
| 25. November 2026 | Supabases DPA gilt über die Nutzungsbedingungen, ohne Anfrage und Unterschrift, nachweislich seit dem 25. November 2026 (5.1, Abschnitt 2); ob er die Standardvertragsklauseln und die Anpassungen für die Schweiz enthält, bleibt zu prüfen (6.8). Der Bau der Webseiten verlangt dafür `DPA_SINCE` statt `DPA_SIGNED`. E-Mail-Versand: Resend gewählt, sein DPA von Resend vorunterzeichnet, noch nicht eingerichtet (5.1, V10, 6.13)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | –                                  |
| 26. Dezember 2026 | Das gehostete Projekt besteht in Zürich, mit den Einstellungen (ohne die E-Mail-Texte), allen 27 Migrationen und den drei Aufträgen, und der ganze Weg ist dort mit Testkonten durchgegangen, die wieder gelöscht sind. Nachgeführt, was sich dabei zeigte: was in den Server-Protokollen steht, einen Tag lang (V8); E-Mails bis zum eigenen SMTP mit Supabases Text und Link, der Link seit diesem Tag auf die Hilfeseite, ein Code von Hand (V10, 4.3); Abmelden und abgelehnte Erneuerung dort gesehen (V1, V7, 6.10); eine Sperre verrät die App seit diesem Tag auch bei einem Code nicht mehr (V7, L11); die Anweisungen für Auskunft und Löschung dort gelaufen (5.3, 5.4); keine automatischen Sicherungen (V9, Lücke L14), Pausen (6.9); direkte Verbindungen zur Datenbank ohne erzwungene Verschlüsselung (4.1); Anmeldeprotokoll noch aus (V8, L8). Aus Suchauszügen, im Vertrag nachzulesen: Vertragspartner Supabase Pte. Ltd. in Singapur, Cloudflare vor der API, Protokolle in der EU, Standardvertragsklauseln mit Zusatz für die Schweiz (Abschnitt 2, 5.1, 6.8). Domain und eigenes SMTP vom Betreiber verschoben; bis dahin registriert sich nur der Freundeskreis (5.2, L3) | –                                  |
| 27. Dezember 2026 | Der tägliche Auftrag `tidy-up` ist auf dem gehosteten Projekt zum ersten Mal von selbst gelaufen, ohne einen Schritt auszulassen (5.2, 6.10)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | –                                  |
| 27. Dezember 2026 | Die App gibt es auch als Seite im Browser, bei GitHub neben den Webseiten, zunächst nur für den Betreiber: was der Browser speichert und was nicht (V1, 4.1, L10), was GitHub beim Aufruf erfährt (Abschnitt 2, V13), nur Kennungen in den Adressen (4.4). Auf dem gehosteten Projekt mit Testkonten durchgegangen, die wieder gelöscht sind                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | –                                  |
