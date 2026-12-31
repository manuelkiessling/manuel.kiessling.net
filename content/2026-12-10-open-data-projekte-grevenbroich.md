---
date: 2026-12-10T00:00:01+01:00
lastmod: 2026-12-10T00:00:01+01:00
title: "Offene Daten aus Grevenbroich, anschaulich gemacht: zwei Projekte und was ich dabei gelernt habe"
description: "Der Haushaltsentwurf 2027 der Stadt Grevenbroich als nachprüfbare Website, dazu Geschichten aus dem Open-Data-Portal des Rhein-Kreises Neuss und ein kleiner Flug über ein 3D-Modell der Stadt. Ein Bericht über Prüfketten für Zahlen, eine Website, die nichts schreibt, und die Arbeit mit einem KI-Agenten."
authors: ["manuelkiessling"]
images: ["/images/open-data-grevenbroich-von-oben.jpg"]
slug: 2026/12/10/open-data-projekte-grevenbroich
lang: de
---

[{{<
figure src="/images/open-data-grevenbroich-von-oben.jpg"
>}}](https://manuel.kiessling.net/grevenbroich-interaktiv/flug/)

# Worum es geht

In letzter Zeit sind zwei kleine Websites entstanden, die öffentliche Daten über Grevenbroich zugänglicher machen sollen:

- [Der Haushalt der Stadt Grevenbroich 2027](https://manuel.kiessling.net/haushalt-grevenbroich-2027/) erklärt den Haushaltsentwurf der Stadt, und zwar so, dass sich jede gezeigte Zahl bis auf die Seite im Original-PDF zurückverfolgen lässt.
- [Grevenbroich in Zahlen – interaktiv](https://manuel.kiessling.net/grevenbroich-interaktiv/) bereitet Datensätze aus dem Open-Data-Portal des Rhein-Kreises Neuss auf, von der Bevölkerungspyramide bis zur Fahrrad-Zählstelle. Dazu gehört [Grevenbroich von oben](https://manuel.kiessling.net/grevenbroich-interaktiv/flug/), ein kleiner Flug über ein 3D-Modell der Stadt.

Beides sind private Projekte und keine Angebote der Stadt. Der Quelltext liegt jeweils offen auf GitHub ([haushalt-grevenbroich](https://github.com/manuelkiessling/haushalt-grevenbroich), [interaktive-zahlen-grevenbroich](https://github.com/manuelkiessling/interaktive-zahlen-grevenbroich)), unter MIT-Lizenz.

Im Folgenden möchte ich beschreiben, welche Entscheidungen hinter den beiden Projekten stehen. Drei Themen ziehen sich dabei durch: Wie stellt man sicher, dass die Zahlen stimmen? Wie baut man eine Website, die beim Besuch nichts speichert und nichts von fremden Servern lädt? Und wie arbeitet es sich, wenn der größte Teil von Code und Text von einem KI-Agenten geschrieben wird, in meinem Fall von Claude Code?

# Der Haushalt: jede Zahl mit Fundstelle

[{{<
figure src="/images/open-data-grevenbroich-haushalt-2027.jpg"
>}}](https://manuel.kiessling.net/haushalt-grevenbroich-2027/)

Ein kommunaler Haushalt ist öffentlich, aber kaum lesbar. Der Entwurf für 2027 umfasst mehrere hundert Seiten Tabellen im Schema des Neuen Kommunalen Finanzmanagements, und wer wissen will, wie viel die Stadt einnimmt, wie viel sie ausgibt und wofür, muss wissen, in welcher Tabelle man nachschlägt und welche Zeile die richtige ist.

Die Website fasst deshalb auf dem ersten Bildschirm die Eckdaten zusammen: Einnahmen, Ausgaben, Ergebnis, Investitionen, Kredite, Hebesätze. Darunter folgen Diagramme zum Schätzen, Antippen und Vergleichen. Neben jeder Zahl steht die Seite im Original-Dokument, und ein Klick darauf öffnet genau diese Seite.

Damit das trägt, darf keine Zahl von Hand übertragen werden. Der Weg einer Zahl auf die Website sieht so aus:

<div style="margin:1.8em 0;padding:1.5em 1.6em;background:var(--panel, #fafafa);border-radius:6px;">
<ol style="list-style:none;margin:0;padding:0;">
<li style="position:relative;margin:0;padding:0 0 1.3em 2.1em;"><span aria-hidden="true" style="position:absolute;left:6px;top:.55em;bottom:-.55em;width:3px;background:linear-gradient(#FF8C00,#FF3F55);"></span><span aria-hidden="true" style="position:absolute;left:0;top:.3em;box-sizing:border-box;width:15px;height:15px;border-radius:50%;background:var(--panel, #fafafa);border:3px solid #FF8C00;"></span><div style="font-family:Roboto,sans-serif;font-weight:500;color:var(--text, #222);line-height:1.3;">Originale ablegen</div><div style="font-size:.9em;color:var(--secondary, #444);line-height:1.5;margin-top:.15em;">Die PDFs der Stadt, mit Herkunft, Abrufdatum und SHA-256-Prüfsumme.</div><div style="font-family:'Roboto Mono',monospace;font-size:.75em;color:var(--muted, #565656);line-height:1.4;margin-top:.2em;">data/raw/</div></li>
<li style="position:relative;margin:0;padding:0 0 1.3em 2.1em;"><span aria-hidden="true" style="position:absolute;left:6px;top:.55em;bottom:-.55em;width:3px;background:linear-gradient(#FF3F55,#C0408F);"></span><span aria-hidden="true" style="position:absolute;left:0;top:.3em;box-sizing:border-box;width:15px;height:15px;border-radius:50%;background:var(--panel, #fafafa);border:3px solid #FF3F55;"></span><div style="font-family:Roboto,sans-serif;font-weight:500;color:var(--text, #222);line-height:1.3;">Auslesen</div><div style="font-size:.9em;color:var(--secondary, #444);line-height:1.5;margin-top:.15em;">Jede Zahl nach ihrer Lage auf der Seite, in Cent und ohne Rundung.</div><div style="font-family:'Roboto Mono',monospace;font-size:.75em;color:var(--muted, #565656);line-height:1.4;margin-top:.2em;">npm run extract → data/budget/*.json</div></li>
<li style="position:relative;margin:0;padding:0 0 1.3em 2.1em;"><span aria-hidden="true" style="position:absolute;left:6px;top:.55em;bottom:-.55em;width:3px;background:linear-gradient(#C0408F,#40E0D0);"></span><span aria-hidden="true" style="position:absolute;left:0;top:.3em;box-sizing:border-box;width:15px;height:15px;border-radius:50%;background:var(--panel, #fafafa);border:3px solid #C0408F;"></span><div style="font-family:Roboto,sans-serif;font-weight:500;color:var(--text, #222);line-height:1.3;">Gegenprüfen</div><div style="font-size:.9em;color:var(--secondary, #444);line-height:1.5;margin-top:.15em;">Mehr als hunderttausend Vergleiche. Was nicht passt und nicht erklärt ist, lässt den Build scheitern.</div><div style="font-family:'Roboto Mono',monospace;font-size:.75em;color:var(--muted, #565656);line-height:1.4;margin-top:.2em;">npm run verify → verification.json</div></li>
<li style="position:relative;margin:0;padding:0 0 0 2.1em;"><span aria-hidden="true" style="position:absolute;left:0;top:.3em;box-sizing:border-box;width:15px;height:15px;border-radius:50%;background:var(--panel, #fafafa);border:3px solid #40E0D0;"></span><div style="font-family:Roboto,sans-serif;font-weight:500;color:var(--text, #222);line-height:1.3;">Website erzeugen</div><div style="font-size:.9em;color:var(--secondary, #444);line-height:1.5;margin-top:.15em;">Nur geprüfte Zahlen, jede mit ihrer Fundstelle im Original.</div><div style="font-family:'Roboto Mono',monospace;font-size:.75em;color:var(--muted, #565656);line-height:1.4;margin-top:.2em;">npm run site-data → site.json</div></li>
</ol>
</div>

Die Original-PDFs liegen mit Herkunft, Abrufdatum und Prüfsumme im Repository. Ersetzt die Stadt eine Datei, fällt das beim nächsten Abruf auf. Ein Ausleseprogramm ordnet jede Zahl anhand ihrer Lage auf der Seite einer Zeile und einer Spalte zu, in Cent und ohne Rundung.

Danach werden die Zahlen gegeneinander geprüft: jede Summenzeile, jede Ebene gegen die nächsthöhere, der Haushaltsquerschnitt gegen die Teilpläne, der Vorbericht gegen die Tabellen, die Investitionsliste, die Fortschreibung der Vorjahreswerte, die Jahresabschlüsse, Eigenkapital und Schulden. Das sind mehr als hunderttausend Einzelvergleiche. Passt etwas nicht zusammen, muss die Abweichung wortgenau als Fehler im Quelldokument erklärt sein, zusammen mit den Werten, die die Website deshalb markieren muss. Ist sie das nicht, scheitert der Build.

Diese Prüfkette hat tatsächlich Fehler in den Originalen gefunden. Im Haushalt 2024 etwa trägt die Tabelle der Steuerarten den Spaltenkopf „Ansatz 2023“, obwohl 2024 gemeint ist. Auf der Website ist die Stelle erklärt und markiert.

Weitere Tests sichern die Darstellung ab. Die Seiten bekommen ihre Zahlen ausschließlich aus dem geprüften Datensatz, und ein fest in den Seitencode getippter Betrag lässt einen Test scheitern. Jede Markierung, die zu einer gezeigten Zahl gehört, muss auf der Seite sichtbar sein. Die Skalen der Balken sind maßstabsgetreu. Und eine absichtlich verfälschte Zahl muss von der Prüfung gefunden werden, damit klar ist, dass die Prüfung überhaupt etwas prüft.

Was die Prüfungen nicht leisten können, steht ebenfalls auf der Website: Ob die Auswahl der Zahlen gut ist und ob ein Vergleich fair ist, sind redaktionelle Entscheidungen. Sie sind im „Kleingedruckten“ beschrieben und können trotzdem falsch sein.

# Grevenbroich in Zahlen: Geschichten aus dem Open-Data-Portal

[{{<
figure src="/images/open-data-grevenbroich-in-zahlen.jpg"
>}}](https://manuel.kiessling.net/grevenbroich-interaktiv/#jahrgang)

Die Stadt Grevenbroich veröffentlicht ihre Daten über das [Open-Data-Portal des Rhein-Kreises Neuss](https://opendata.rhein-kreis-neuss.de/), meist unter CC0. Dort liegt erstaunlich viel: Einwohner nach Jahrgang und Stadtteil, Geburten, Trauungen, Defibrillatoren und Rettungspunkte, Spielplätze, Unfälle mit Verletzten, die Tageswerte der Fahrrad-Zählstelle am Erft-Radweg, der Festkalender, Kunst im öffentlichen Raum, die Stolpersteine.

Als Tabelle sagt das alles wenig. Die zweite Website macht deshalb aus jedem Datensatz eine kleine Geschichte mit einer Frage als Überschrift, etwa „Wie viele Grevenbroicher sind so alt wie Sie?“, mit einer Bevölkerungspyramide, in der man das eigene Geburtsjahr findet. Bei jeder Grafik stehen Herausgeber, Stand und Lizenz des Datensatzes.

Technisch gilt dasselbe Prinzip wie beim Haushalt, nur weniger streng, weil die Daten bereits maschinenlesbar vorliegen. Ein Skript lädt die verwendeten Datensätze unverändert ins Repository, und die Website wird aus diesen Dateien gebaut, nicht aus dem Live-Portal. Eine einzige Stelle im Code liest die Rohdaten, die Komponenten enthalten keine eigenen Zahlen, und Tests prüfen die Dateien gegeneinander: Jahrgänge, Bezirke und Jahressumme müssen dieselbe Einwohnerzahl ergeben.

# Grevenbroich von oben

Der Flug ist der verspielteste Teil. Man steuert ein kleines Propellerflugzeug über ein 3D-Modell der Stadt, mit dem Daumen auf dem Handy oder mit der Tastatur. Lichtstrahlen markieren Orte, zu denen es Zahlen gibt, etwa das Krankenhaus mit den Geburten, die Fahrrad-Zählstelle und die Stolpersteine. Am Stadtrand steht eine Installation mit den Eckdaten des Haushaltsentwurfs, und die großen geplanten Investitionen, von Schulen bis zur Feuerwache, sind dort eingezeichnet, wo sie laut Entwurf gebaut werden sollen. Die Sätze, aus denen der Ort hervorgeht, sind dabei wörtlich gegen den Text des PDFs geprüft.

{{<
figure src="/images/open-data-grevenbroich-flug-steuerung.jpg"
link="/images/open-data-grevenbroich-flug-steuerung.jpg"
caption="Im Anflug auf das Elisabethkrankenhaus: oben der Kompass mit dem gesetzten Kurs, unten links die Karte zum Ort in der Nähe, darunter der Steuerknüppel für den Daumen, rechts das Tempo."
>}}

Das Stadtmodell stammt aus OpenStreetMap: 45.419 Gebäude, dazu Straßen, Bahnlinien, Gewässer und Flächennutzung, vereinfacht und in ein kompaktes Binärformat gepackt, das mit der Seite ausgeliefert wird. Für fast alle Gebäude ist die Höhe geschätzt, weil OpenStreetMap sie nur selten kennt; die Seite sagt das auch. Den Boden bildet das Luftbild des Landes Nordrhein-Westfalen (Geobasis NRW, Digitale Orthophotos). Die Kacheln dafür erzeugt ein eigener Workflow, und sie liegen auf demselben Webspace wie die Seite.

Seit Kurzem kann man auch gemeinsam fliegen. Wer das auf dem Startbildschirm wählt, sieht die Flugzeuge der anderen mit Namensschildern. Die Namen stammen ausschließlich aus festen Wortlisten, etwa „Flinker Kapellener Kranich“: Der Browser schickt nur die Nummern der gewählten Wörter, und der Server setzt daraus den Namen zusammen. Freitext gibt es nicht, also muss auch nichts moderiert werden. Der Server ist ein kleiner Node-Prozess mit WebSockets auf einem eigenen kleinen Server. Er hält die Positionen nur im Speicher und vergisst sie, sobald jemand die Seite schließt.

Wer gemeinsam fliegt, sieht außerdem den echten Flugverkehr im Umkreis von etwa 28 Kilometern. Die Daten kommen von [adsb.lol](https://www.adsb.lol/), einer offenen Sammlung der Positionsmeldungen, die Flugzeuge selbst aussenden (ADS-B). Mein Server fragt sie einmal pro Minute ab, und nur solange jemand zuschaut. Er gibt weniger weiter, als er bekommt: keine Kennzeichen, keine Transponder-Adressen, ein Rufzeichen nur bei Linienflügen, und Flugzeuge, deren Halter der Anzeige widersprochen haben, fallen ganz heraus. Zwischen zwei Abfragen rechnet der Browser jedes Flugzeug mit Tempo, Steigrate und Kurvenrate weiter. Tippt man auf ein Rufzeichen, zeigt eine Karte Fluggesellschaft, Flugzeugtyp und Strecke, letztere aus den freien Flugplandaten von Virtual Radar Server. Weil eine Flugnummer nicht jeden Tag dieselbe Strecke fliegt, zeigt die Seite eine Strecke nur dann, wenn das Flugzeug auch tatsächlich auf ihr unterwegs ist.

# Eine Website, die nichts schreibt

Für eine Website über öffentliche Finanzen schien mir eine Regel wichtiger als jede Funktion: Sie soll beim Besuch nichts über die Besucherin oder den Besucher erfahren. Konkret heißt das keine Cookies, kein Local Storage, kein Tracking, und keine Einbindung fremder Server, auch keine Schriften von Google Fonts. Alles kommt von manuel.kiessling.net.

Durchgesetzt wird das an zwei Stellen. Jede Seite trägt eine Content-Security-Policy, die dem Browser nur Ressourcen vom eigenen Ursprung erlaubt; auf dem Webspace schickt die `.htaccess` dieselbe Richtlinie zusätzlich als HTTP-Header. Und nach jedem Build prüft ein kleines Programm, ob Seiten, Skripte und `.htaccess` dazu passen. Taucht irgendwo ein externer Link zu einer Ressource auf, wird nicht veröffentlicht.

Ausnahmen gibt es wenige, und jede muss man selbst einschalten: Straßenkarten von OpenStreetMap blendet man per Knopf ein, und erst dann lädt der Browser Kartenbilder von openstreetmap.org. Beim gemeinsamen Fliegen baut die Seite eine Verbindung zu genau einem weiteren Server auf, meinem eigenen. Den echten Flugverkehr holt dieser Server, damit der Browser sich nicht mit adsb.lol verbinden muss. Die Seite merkt sich die Wahl nicht; beim nächsten Besuch fragt sie wieder.

Beide Websites werden bei jedem Push von GitHub Actions gebaut, geprüft und dann per SFTP auf den Webspace geladen. Scheitert eine Prüfung, bleibt der alte Stand online.

# Gebaut mit einem KI-Agenten

Den größten Teil des Quelltexts und der Texte beider Websites hat Claude Code geschrieben. Ich habe vorgegeben, was die Seiten leisten sollen und welche Regeln gelten, die Zwischenstände im Browser angesehen, Änderungen verlangt und entschieden, was bleibt. Auf den Websites selbst läuft keine KI; alles, was man sieht, wurde vorher erzeugt und ist für alle gleich.

Im Beitrag [Senior Developer Skills in the AI Age](/2025/03/31/how-seasoned-developers-can-achieve-great-results-with-ai-coding-agents/) habe ich Leitplanken aus Werkzeugen („Tool-based Guard Rails“) als eine der Voraussetzungen für gute Ergebnisse mit KI-Agenten beschrieben. Bei diesen beiden Projekten waren sie die wichtigste. Ein Sprachmodell macht Fehler, und man sieht sie seinen Antworten nicht an. Der Haushalt ist deshalb so gebaut, dass falsche Zahlen maschinell auffallen, gleich wer sie verursacht hat. Die KI hat keine einzige Zahl aus den Tabellen abgelesen oder abgetippt, sie hat das Programm geschrieben, das die Zahlen liest, und dieses Programm wird bei jedem Build gegen die Dokumente geprüft.

Einige Fehler sind trotzdem entstanden, und sie waren lehrreich:

- In einem Fließtext hatte der Agent aus 2,95 Millionen Euro 29,5 Millionen gemacht. Die automatischen Prüfungen hätten das nicht gefunden, denn sie sehen nur die Daten, keine Formulierungen. Es fiel beim Durchlesen auf.
- Ein früher Entwurf zeigte den Haushalt als Straße und begann mit einem Kraftwerk, dessen Strom die Erträge der Stadt darstellen sollte. Das klang, als verdiene die Stadt am Stromverkauf. In einem anderen Entwurf hieß es, an einem bestimmten Tag gehe der Stadt das Geld aus, obwohl sie tatsächlich mit Krediten weiterzahlt. Seitdem gilt die Regel, dass bildhafte Darstellungen nur Größenverhältnisse zeigen dürfen und keine Aussagen über die Wirklichkeit treffen.
- Im Flug zeichnete eine erste Fassung echte Flugzeuge, die weiter als 28 Kilometer entfernt waren, versehentlich mitten in die Kamera. Auf dem Handy sah man dann einen riesigen grauen Klotz, den Flügel eines Linienfliegers von innen. Alle Tests waren grün gewesen, weil beim Testen zufällig kein Flugzeug so weit weg war. Inzwischen deckt ein Test genau diesen Fall ab.

Was sich bewährt hat, ist eine Arbeitsteilung, bei der der Agent schnell und viel baut, Regeln und Prüfungen aber so formuliert sind, dass sie ohne mein Zutun greifen. Wo das nicht geht, bei Formulierungen, bei Metaphern und bei der Frage, ob etwas fair dargestellt ist, bleibt das Durchsehen meine Aufgabe.

# Ausblick

Beide Projekte sind nicht fertig, und das Open-Data-Portal enthält noch einiges, das eine eigene Geschichte verdient hätte. Wer Fehler findet oder eine Idee hat, kann ein Issue auf GitHub eröffnen. Und wer in Grevenbroich wohnt, findet im Flug vielleicht sogar das eigene Haus, sofern OpenStreetMap es kennt.
