// Conținut structurat (RO) extras din Miny_Informatii_Site.md
// Sursă unică de adevăr pentru textele site-ului.

export const site = {
  name: "Miny Smart Technologies",
  shortName: "Miny",
  tagline: "Ecosisteme inteligente, end-to-end — din 2018",
  description:
    "Inginerie, automatizări și tehnologie de ultimă generație pentru case, clădiri comerciale și spații industriale inteligente, eficiente energetic și sigure.",
  email: "office@miny.ro",
  phone: "+40 730 177 077",
  foundedYear: 2018,
  legalName: "SC Miny Smart Technologies SRL",
  regCom: "J03/2518/2018",
  cif: "RO40231730",
  address: "Str. Serg. T. R. Constantin Comănescu, Nr. 11C, Pitești, Județ Argeș, CP 110151",
};

// --- Cele două branduri sub umbrela Miny ---
export const brands = [
  {
    slug: "automatizari",
    href: "/automatizari",
    name: "Miny Smart Technologies",
    kicker: "Automatizări & Inginerie",
    icon: "Cpu",
    description:
      "Ecosisteme inteligente end-to-end pentru case, clădiri comerciale și spații industriale — de la proiectare la mentenanță.",
    cta: "Descoperă automatizările",
    available: true,
  },
  {
    slug: "design",
    href: "/design",
    name: "Miny Pro Design",
    kicker: "Design & Creație",
    icon: "PenTool",
    description:
      "Servicii de design și identitate vizuală. Secțiune în lucru — revino în curând.",
    cta: "În curând",
    available: false,
  },
];

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Acasă", href: "/automatizari" },
  { label: "Despre", href: "/automatizari/despre" },
  {
    label: "Soluții",
    href: "/automatizari/solutii/smart-home",
    children: [
      { label: "Smart Home", href: "/automatizari/solutii/smart-home" },
      { label: "Automatizări Industriale", href: "/automatizari/solutii/industrial" },
      { label: "Management Hotelier (HoReCa)", href: "/automatizari/solutii/horeca" },
      { label: "IT & Rețelistică", href: "/automatizari/solutii/it-retelistica" },
      { label: "Sisteme Fotovoltaice", href: "/automatizari/solutii/fotovoltaice" },
    ],
  },
  { label: "Portofoliu", href: "/automatizari/portofoliu" },
  { label: "Contact", href: "/automatizari/contact" },
];

// --- Abordarea end-to-end (secț. 1) ---
export const endToEnd = [
  {
    title: "Proiectare",
    text: "Proiectăm împreună cu clientul întregul sistem, adaptat nevoilor reale.",
  },
  {
    title: "Consultanță",
    text: "Oferim consultanță în alegerea celor mai bune echipamente.",
  },
  {
    title: "Configurare",
    text: "Configurăm produsele în funcție de nevoile fiecărui client.",
  },
  {
    title: "Instalare",
    text: "Instalăm profesional, cu respectarea normelor de calitate.",
  },
  {
    title: "Suport & Mentenanță",
    text: "Rămânem alături de client pentru întrebări, upgrade-uri și garanție pe termen lung.",
  },
];

// --- Domenii de soluții (carduri Home) ---
export const solutionDomains = [
  {
    slug: "smart-home",
    icon: "House",
    title: "Case & Clădiri Inteligente",
    summary:
      "Controlezi și monitorizezi casa de oriunde — climă, acces, siguranță, iluminat și video.",
  },
  {
    slug: "industrial",
    icon: "Factory",
    title: "Automatizări Industriale",
    summary:
      "Tablouri electrice, automatizări la cheie și eficiență energetică pentru industrie și instituții.",
  },
  {
    slug: "horeca",
    icon: "Hotel",
    title: "Management Hotelier (HoReCa)",
    summary:
      "Self check-in 100% digital, integrare Booking/Airbnb și acces prin cod PIN/QR.",
  },
  {
    slug: "it-retelistica",
    icon: "Network",
    title: "IT & Rețelistică",
    summary:
      "Rețele Wi-Fi Mesh, supraveghere AI, plus printare 3D și gravură laser de precizie.",
  },
  {
    slug: "fotovoltaice",
    icon: "Sun",
    title: "Sisteme Fotovoltaice",
    summary:
      "Independență energetică: monitorizare producție vs. consum și comutare inteligentă rețea/generator/PV.",
  },
];

// --- De ce Miny (secț. 8) ---
export const whyUs = [
  {
    icon: "Layers",
    title: "Expertiză Multi-Disciplinară",
    text: "De la sisteme fotovoltaice și tablouri electrice, până la rețelistică și dezvoltare software de management.",
  },
  {
    icon: "FileCheck",
    title: "Transparență",
    text: "Execuție conform normelor de calitate, documentație tehnică (scheme electrice, diagrame) și instruire în utilizare.",
  },
  {
    icon: "Headset",
    title: "Suport 24/7",
    text: "Servicii post-garanție, mentenanță preventivă și integrare continuă a noilor tehnologii în sistemele deja montate.",
  },
];

// --- Clienți (secț. 7) ---
export const clientGroups = [
  {
    category: "Industria Auto",
    clients: ["Renault SAS", "Automobile Dacia SA", "Valeo Sisteme Termice SRL"],
  },
  {
    category: "Echipamente & Curățenie Industrială",
    clients: ["CER Cleaning Equipment SRL (Kärcher Romania)"],
  },
  {
    category: "HoReCa (Ospitalitate)",
    clients: ["Hotel Paradise Geamăna"],
  },
  {
    category: "Instituții & Proiecte de Patrimoniu",
    clients: ["Universitatea din Pitești", "Monumentul Crucea Caraiman"],
  },
];

export const clientLogosStrip = [
  "Renault",
  "Dacia",
  "Valeo",
  "Kärcher",
  "Hotel Paradise",
  "UPIT",
  "Crucea Caraiman",
];

// --- Statistici Home ---
export const stats = [
  { value: "2018", label: "Anul înființării" },
  { value: "6+", label: "Domenii de expertiză" },
  { value: "24/7", label: "Suport & mentenanță" },
  { value: "100%", label: "Abordare end-to-end" },
];

// --- SMART HOME (secț. 2) ---
export const smartHomeFeatures = [
  {
    icon: "Thermometer",
    title: "Managementul Climei & Energiei",
    points: [
      "Automatizarea centralelor termice, pompelor de căldură și radiatoarelor cu termostate inteligente și senzori.",
      "Pornirea încălzirii de la distanță și oprire automată la nivel minim în rest.",
      "Monitorizarea în timp real a energiei produse de sistemul fotovoltaic raportat la consum.",
      "Monitorizarea consumului pe fiecare priză și notificări la fiecare ajustare.",
      "Pornirea centralei/A/C-ului cu 2 km înainte de sosire; oprire automată la deschiderea unei ferestre.",
    ],
  },
  {
    icon: "KeyRound",
    title: "Controlul Accesului",
    points: [
      "Porți automatizate, yale inteligente și video-interfoane.",
      "Acces de la distanță pentru vizitatori sau curieri.",
      "Cod individual pentru fiecare membru al familiei, cu notificare la deschidere.",
      "Interfonie și monitorizare video la ușa de intrare.",
    ],
  },
  {
    icon: "ShieldCheck",
    title: "Siguranță & Prevenție",
    points: [
      "Senzori wireless pentru fum, inundație și scurgeri de gaze.",
      "Oprire automată a alimentării cu apă sau gaz în caz de urgență.",
      "Prevenirea incendiilor, inundațiilor și a scurgerilor de gaze.",
      "Notificare imediată pe telefon și închidere valvă de la distanță.",
    ],
  },
  {
    icon: "Lightbulb",
    title: "Iluminat Inteligent",
    points: [
      "Scenarii și rutine programate pentru confort și eficiență.",
      "Detectarea prezenței și ajustarea în funcție de lumina naturală.",
      "Simulator de prezență și funcție de deșteptare.",
    ],
  },
  {
    icon: "Video",
    title: "Monitorizare Video",
    points: [
      "Live streaming HD, cu performanțe bune în lumină slabă.",
      "Accesibil de pe telefon sau tabletă, de oriunde.",
      "Stocare sigură în cloud propriu, oferit de companie.",
      "Doorbell camera și notificări personalizate.",
    ],
  },
  {
    icon: "SlidersHorizontal",
    title: "Alte Funcționalități",
    points: [
      "Control uși de garaj, porți exterioare și irigație.",
      "Gestionarea consumului de energie și citire stație meteo.",
      "Măsurarea consumului pe fiecare priză, cu optimizare pe baza datelor.",
    ],
  },
];

// Cele 3 metode de control
export const controlMethods = [
  {
    icon: "Smartphone",
    title: "De la distanță",
    text: "Controlezi totul cu ajutorul telefonului, de oriunde te-ai afla.",
  },
  {
    icon: "Mic",
    title: "Vocal",
    text: "Comenzi vocale prin asistenți precum Amazon Alexa („Alexa, good night”).",
  },
  {
    icon: "Hand",
    title: "Prin gesturi",
    text: "Folosind panelul de la Fibaro pentru control intuitiv.",
  },
];

// --- Scenarii (secț. 3) ---
export const scenarios = [
  {
    need: "„Vreau să văd ce fac copiii când sunt cu bona”",
    solution:
      "Camere video interior/exterior, accesibile de pe telefon, montate pentru acoperirea tuturor unghiurilor.",
  },
  {
    need: "„Vreau să știu ce face câinele când e singur acasă”",
    solution:
      "Camere pentru monitorizare permanentă, hrănire programată și automatizarea luminilor pe timp de noapte.",
  },
  {
    need: "„Vreau să știu când s-au întors copiii de la școală”",
    solution:
      "Yală inteligentă cu cod individual per membru + notificare pe telefon și senzori de ușă.",
  },
  {
    need: "„Vreau să pornesc centrala sau A/C-ul înainte să ajung acasă”",
    solution:
      "Pornire la 2 km distanță; oprire automată la deschiderea unei ferestre.",
  },
  {
    need: "„Vreau să fiu anunțat dacă e o inundație în casă”",
    solution:
      "Senzori de apă + notificare pe telefon + închidere valvă de la distanță.",
  },
  {
    need: "„Vreau să las curierul să lase coletul când nu sunt acasă”",
    solution:
      "Comunicare prin camera de la ușă, deschidere cu yală inteligentă, monitorizare video și închidere automată.",
  },
];

// --- INDUSTRIAL (secț. 4) ---
export const industrialProjects = [
  {
    client: "Valeo Sisteme Termice SRL",
    title: "Climatizare & Automatizări Industriale",
    text: "Proiectare și execuție de tablouri electrice complexe și diagrame pentru automatizarea aerotermelor la 400V, cu controlere inteligente și conexiuni RF/Wi-Fi.",
  },
  {
    client: "CER Cleaning Equipment SRL (Kärcher)",
    title: "Partiționare Inteligentă a Încălzirii",
    text: "Soluții de partiționare a încălzirii pe zone independente, controlabile de la distanță.",
  },
  {
    client: "Renault SAS",
    title: "Infrastructură pentru Industria Auto",
    text: "Asamblare, cablare și parametrizare de dulapuri electrice de comandă și posturi de lucru avansate, cu respectarea standardelor stricte de siguranță.",
  },
  {
    client: "Crucea Caraiman",
    title: "VideoWall & Iluminat Arhitectural",
    text: "Sistem de automatizare pentru VideoWall și iluminatul arhitectural al monumentului.",
  },
  {
    client: "Universitatea din Pitești (UPIT)",
    title: "Automatizare Termoficare",
    text: "Automatizarea sistemului de termoficare la nivelul universității.",
  },
  {
    client: "Management Energetic",
    title: "Sisteme Fotovoltaice & Tablouri Inteligente",
    text: "Tablouri cu contactoare inteligente, analizoare de rețea trifazice (ZigBee/Wi-Fi) și comutare automată între rețea, generator și fotovoltaice.",
  },
];

// --- HORECA (secț. 5) ---
export const horecaFeatures = [
  {
    icon: "DoorOpen",
    title: "Self Check-in Inteligent",
    text: "Platformă centralizată pentru rezervări și acces digital 100%.",
  },
  {
    icon: "CalendarCheck",
    title: "Integrare Platforme Turistice",
    text: "Preluare automată a confirmărilor din Booking.com, Airbnb etc.; generare automată de cod PIN sau QR trimis clientului pe e-mail, valabil doar pe durata șederii.",
  },
  {
    icon: "ShieldCheck",
    title: "Control Total & Eficiență",
    text: "Codul permite acces prin poarta pietonală, ușa principală și camera rezervată; A/C-ul se oprește automat dacă ferestrele sunt deschise.",
  },
];

// --- IT & REȚELISTICĂ (secț. 6) ---
export const itFeatures = [
  {
    icon: "Wifi",
    title: "Rețele de Date & Supraveghere Video",
    text: "Rețele Wi-Fi Mesh de mare viteză, switch-uri cu management, surse UPS și camere AI duale cu auto-tracking și vizualizare de noapte.",
  },
  {
    icon: "Printer",
    title: "Fabricare & Prototipare de Precizie",
    text: "Tehnologie internă pentru printare 3D, tăiere și gravură laser; componente customizate și plăcuțe tehnice din aluminiu la standarde auto (Volkswagen AG, Audi AG, SEAT SA).",
  },
];

// --- FOTOVOLTAICE ---
export const pvFeatures = [
  {
    icon: "Sun",
    title: "Independență Energetică",
    text: "Sisteme fotovoltaice complete care ajută partenerii să facă tranziția către sustenabilitate.",
  },
  {
    icon: "Activity",
    title: "Monitorizare în Timp Real",
    text: "Urmărirea energiei produse raportat la consumul casei, pentru eliminarea pierderilor.",
  },
  {
    icon: "Zap",
    title: "Comutare Inteligentă",
    text: "Analizoare de rețea trifazice și comutare automată între rețea, generator și sistemele fotovoltaice.",
  },
];
