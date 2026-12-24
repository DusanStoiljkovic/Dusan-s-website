// English lives in index.html. German and Serbian replace it when chosen.
const translations = {
  de: {
    role: "Android- und Kotlin-Entwickler",
    degreeShort: "BSc in Software Engineering, 2026",
    city: "Niš, Serbien",
    cv: "CV auf Englisch (PDF)",
    lead: "Ich entwickle Android-Apps in Kotlin und Jetpack Compose.",
    experience: "Berufserfahrung",
    projects: "Projekte",
    education: "Ausbildung",
    skills: "Kenntnisse",
    job1Date: "Seit Juni 2026",
    job1: "Android-Entwickler",
    job1Text: "Ich entwickle Funktionen einer App zur Gesundheitsüberwachung, von der API-Anfrage bis zum fertigen Screen.",
    calls: "API-Aufrufe",
    callsText: "REST-Requests und Responses",
    models: "Modelle",
    modelsText: "Datenklassen und Mapper",
    viewModels: "ViewModels",
    viewModelsText: "Zustände für Laden, leere Daten, Fehler und Erfolg",
    screens: "Screens",
    screensText: "Umgesetzt in Jetpack Compose",
    errors: "Fehler",
    errorsText: "Exceptions werden abgefangen, Nutzer sehen eine sichere Meldung (SafeError), Details gehen an Graylog.",
    job2Date: "April 2026",
    job2: "Praktikum als Backend-Entwickler",
    job2Text: "Backend für Kinobuchungen in Go, entwickelt mit einem Mentor: REST-API-Design und Datenmodellierung. Daraus wurde später meine Bachelorarbeit.",
    p1: "Filmtagebuch für Android mit Suche, Merkliste, Bewertungen und Jahresstatistik. Die App nutzt MVVM mit getrennten Schichten für Daten, Domäne und Darstellung und speichert das Tagebuch offline in Room. Als Nächstes geplant: ein Backend in Python und FastAPI.",
    p2: "Bachelorarbeit: ein Backend für Kinobuchungen, das Doppelbuchungen durch Transaktionen und Zeilensperren verhindert.",
    p3: "Online-Spielzeugladen mit REST-API, JWT-Authentifizierung, Warenkorb, Bestellungen und Bewertungen.",
    p4: "Verwaltungsoberfläche mit Diagrammen, Tabellen sowie hellem und dunklem Design, gezeigt mit Beispieldaten.",
    code: "Quellcode",
    codeApi: "Code der API",
    codeShop: "Code des Shops",
    live: "Live-Demo",
    degree: "BSc in Software Engineering (240 ECTS)",
    university: "Universität Singidunum, Serbien",
    thesis: "Bachelorarbeit: Entwicklung eines Kinosystems mit Microservice-Architektur",
    supervisor: "Betreuer:",
    databases: "Datenbanken",
    tools: "Werkzeuge",
    learning: "Lerne ich gerade",
    languages: "Sprachen",
    languageList: "Serbisch (Muttersprache), Englisch (B2), Deutsch (A1)",
  },
  sr: {
    role: "Android / Kotlin developer",
    degreeShort: "Diplomirani inženjer softvera, 2026.",
    city: "Niš, Srbija",
    cv: "CV na engleskom (PDF)",
    lead: "Pravim Android aplikacije u Kotlinu i Jetpack Compose-u.",
    experience: "Radno iskustvo",
    projects: "Projekti",
    education: "Obrazovanje",
    skills: "Veštine",
    job1Date: "Od juna 2026.",
    job1: "Android developer",
    job1Text: "Razvijam funkcije aplikacije za praćenje zdravlja, od API zahteva do gotovog ekrana.",
    calls: "API pozivi",
    callsText: "REST zahtevi i odgovori",
    models: "Modeli",
    modelsText: "Data klase i maperi",
    viewModels: "ViewModeli",
    viewModelsText: "Stanja za učitavanje, prazne podatke, grešku i uspeh",
    screens: "Ekrani",
    screensText: "Napravljeni u Jetpack Compose-u",
    errors: "Greške",
    errorsText: "Izuzeci se hvataju, korisnik vidi bezbednu poruku (SafeError), detalji idu u Graylog.",
    job2Date: "April 2026.",
    job2: "Backend developer, praksa",
    job2Text: "Backend za rezervaciju bioskopskih karata u jeziku Go, uz mentora: dizajn REST API-ja i modelovanje podataka. Kasnije je prerastao u moj diplomski rad.",
    p1: "Filmski dnevnik za Android sa pretragom, listom za gledanje, ocenama i godišnjom statistikom. Koristi MVVM sa odvojenim slojevima za podatke, domen i prikaz, a dnevnik čuva na telefonu, u Room bazi. Sledeće u planu: backend u Pythonu i FastAPI-ju.",
    p2: "Diplomski rad: backend za rezervaciju bioskopskih karata koji transakcijama i zaključavanjem redova sprečava duple rezervacije.",
    p3: "Internet prodavnica igračaka sa REST API-jem, JWT autentifikacijom, korpom, porudžbinama i recenzijama.",
    p4: "Administratorski panel sa grafikonima, tabelama i svetlom i tamnom temom, prikazan sa probnim podacima.",
    code: "Izvorni kod",
    codeApi: "Kod API-ja",
    codeShop: "Kod prodavnice",
    live: "Demo uživo",
    degree: "Diplomirani inženjer softvera (240 ESPB)",
    university: "Univerzitet Singidunum, Srbija",
    thesis: "Diplomski rad: Razvoj bioskopskog sistema primenom mikroservisne arhitekture",
    supervisor: "Mentor:",
    databases: "Baze podataka",
    tools: "Alati",
    learning: "Trenutno učim",
    languages: "Jezici",
    languageList: "Srpski (maternji), engleski (B2), nemački (A1)",
  },
};

const texts = document.querySelectorAll("[data-t]");
const buttons = document.querySelectorAll("[data-lang]");

translations.en = {};
texts.forEach((el) => { translations.en[el.dataset.t] = el.textContent; });

function setLanguage(lang) {
  texts.forEach((el) => { el.textContent = translations[lang][el.dataset.t]; });
  buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.documentElement.lang = lang === "sr" ? "sr-Latn" : lang;
}

buttons.forEach((b) => b.addEventListener("click", () => {
  setLanguage(b.dataset.lang);
  try { localStorage.setItem("ds_lang", b.dataset.lang); } catch {}
}));

let saved = null;
try { saved = localStorage.getItem("ds_lang"); } catch {}
if (translations[saved]) setLanguage(saved);

// In the left column, highlight the sections that are on the screen.
const onScreen = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = document.querySelector(`nav a[href="#${entry.target.id}"]`);
    link.classList.toggle("on", entry.isIntersecting);
  });
}, { rootMargin: "-30% 0px -30% 0px" });
document.querySelectorAll("main section").forEach((section) => onScreen.observe(section));
