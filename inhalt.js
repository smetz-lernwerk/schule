/* LernWerk · S. Metz – Inhalt der Schülerseite.
   Neue Tests/Apps hier eintragen. Ein Test erscheint nur zwischen "von" und "bis" (Ortszeit),
   danach steht er unter "Erledigt". Übungs-Apps ohne Zeit sind immer sichtbar. */
window.LW_KLASSEN = [
  { id: "m10a",  name: "M10a",  gruppe: "Metall", farbe: "#378ADD" },
  { id: "m10b",  name: "M10b",  gruppe: "Metall", farbe: "#1D9E75" },
  { id: "m11a",  name: "M11a",  gruppe: "Metall", farbe: "#7F77DD" },
  { id: "m12a",  name: "M12a",  gruppe: "Metall", farbe: "#D85A30" },
  { id: "m13a",  name: "M13a",  gruppe: "Metall", farbe: "#D4537E" },
  { id: "mk10a", name: "MK10a", gruppe: "Kfz",    farbe: "#BA7517" },
  { id: "mk10b", name: "MK10b", gruppe: "Kfz",    farbe: "#878787" }
];

/* art: "test" (mit Zeitfenster) oder "app" (Übung, immer da)
   link: Pfad im Repo, z. B. "mk10a/bohren.html"; formular: Link "Code senden" (nur Tests)
   hinweis (z. B. "Arbeitsheft darf neben dir liegen"), dauer (z. B. "ca. 25 Min"), info (Untertitel bei Apps) – alles freiwillig */
window.LW_INHALT = [
  { klasse: "mk10a", art: "test", titel: "Test Bohren & Drehzahl", hinweis: "Arbeitsheft darf neben dir liegen",
    von: "2026-12-14T08:10", bis: "2026-12-14T09:40", link: "", formular: "" },
  { klasse: "m10a", art: "test", titel: "Test Anreißen, Bohren, Gewinde", hinweis: "Arbeitsblatt darf neben dir liegen",
    von: "2026-12-14T10:45", bis: "2026-12-14T12:15", link: "", formular: "" }
];
