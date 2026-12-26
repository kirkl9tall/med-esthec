import type { Lang } from "@/lib/site";
import type { FaqItem } from "@/components/ui";

/** Photo of each treatment, with the real size of the file in /public. */
export const PHOTOS = {
  falten: { src: "/zo_skinhealth.webp", width: 860, height: 484 },
  hyaluron: { src: "/hyaluron.jpg", width: 1000, height: 667 },
  endolifting: { src: "/beratung.webp", width: 2560, height: 1668 },
  prp: { src: "/biorevitalisierung.webp", width: 860, height: 573 },
  lipolyse: { src: "/laser_haarentfernung.jpg", width: 800, height: 800 },
  mesotherapie: { src: "/mesotherapie.jpeg", width: 682, height: 500 },
};

interface HomeContent {
  hero: { title: string; text: string; book: string; all: string };
  stats: { value: string; label: string }[];
  treatments: {
    title: string;
    more: string;
    items: { slug: keyof typeof PHOTOS; name: string; text: string; price: string }[];
  };
  about: { title: string; text: string[]; photoAlt: string; name: string; role: string };
  why: {
    title: string;
    lead: string;
    left: string;
    right: string[];
    quote: string;
    pillarsTitle: string;
    pillars: { label: string; title: string; text: string; link: string; href: string }[];
  };
  steps: { title: string; items: { title: string; text: string }[] };
  places: {
    title: string;
    route: string;
    items: { street: string; area: string; text: string; map: string }[];
    hoursTitle: string;
    hours: { day: string; times: string[] }[];
    phone: string;
    email: string;
    book: string;
  };
  faq: { title: string; items: FaqItem[] };
  contact: { title: string; text: string };
  reasons: { title: string; items: { title: string; text: string }[] };
}

const MAP_SEEFELD = "https://www.google.com/maps/search/?api=1&query=Seefeldstrasse+187+8008+Z%C3%BCrich";
const MAP_ALTSTETTEN = "https://www.google.com/maps/search/?api=1&query=Badenerstrasse+621+8048+Z%C3%BCrich";

export const HOME: Record<Lang, HomeContent> = {
  de: {
    hero: {
      title: "Ästhetische Medizin in Zürich Seefeld",
      text: "Ihre Praxis für minimal-invasive Behandlungen an der Seefeldstrasse 187: Faltenbehandlung, Hyaluron, PRP, Endolifting und Fett-weg-Spritze. Natürliche Ergebnisse ohne Operation, ärztlich geleitet von Dipl. Arzt Awad Abuawad.",
      book: "Termin online buchen",
      all: "Alle Behandlungen",
    },
    stats: [
      { value: "15+", label: "Jahre Erfahrung" },
      { value: "20+", label: "Behandlungen" },
      { value: "2", label: "Standorte in Zürich" },
    ],
    treatments: {
      title: "Behandlungen für Gesicht und Körper",
      more: "Alle Behandlungen ansehen",
      items: [
        { slug: "falten", name: "Faltenbehandlung", text: "Faltenunterspritzung und Faltenglättung für ein erholtes, natürliches Aussehen. Die passende Methode besprechen wir persönlich.", price: "Preis nach Beratung" },
        { slug: "hyaluron", name: "Hyaluronsäure & Filler", text: "Natürliche Lippenunterspritzung, Wangenaufbau und Konturierung der Jawline.", price: "ab CHF 450.–" },
        { slug: "endolifting", name: "Endolifting Laserstraffung", text: "Subkutane Hautstraffung von Doppelkinn und Hals ohne Skalpell.", price: "ab CHF 1'400.–" },
        { slug: "prp", name: "PRP Vampir-Lifting", text: "Eigenbluttherapie bei Haarausfall und für einen frischen Teint.", price: "ab CHF 350.–" },
        { slug: "lipolyse", name: "Fett-weg-Spritze", text: "Gezielte Fettreduktion an Doppelkinn, Bauch und Hüften.", price: "ab CHF 300.–" },
        { slug: "mesotherapie", name: "Mesotherapie & Anti-Aging", text: "Tiefenhydratation mit Vitaminen und unvernetzter Hyaluronsäure.", price: "CHF 300.–" },
      ],
    },
    about: {
      title: "Massgeschneiderte Ästhetik für Ihre natürliche Ausstrahlung",
      text: [
        "Herzlich willkommen bei MedEsthec Zürich. Unter der ärztlichen Leitung von Dipl. Arzt Awad Abuawad bieten wir Ihnen im Herzen des Zürcher Seefelds ein breites Spektrum an modernen Behandlungen. Wir verzichten bewusst auf radikale chirurgische Eingriffe und setzen auf feindosierte Präzision, vom typgerechten Hyaluronaufbau bis zur Endolift-Laserstraffung.",
        "Unser Ziel ist ein erholtes, frisches und vitales Erscheinungsbild.",
      ],
      photoAlt: "Dipl. Arzt Awad Abuawad in der Praxis",
      name: "Dipl. Arzt Awad Abuawad",
      role: "Praxisleitung",
    },
    why: {
      title: "Warum minimal-invasiv?",
      lead: "Früher galt das chirurgische Facelift oft als der einzige Weg zur optischen Verjüngung. Operative Eingriffe bringen jedoch Risiken mit sich: Vollnarkose, Schnitte, sichtbare Narben und wochenlange Ausfallzeiten.",
      left: "Bei MedEsthec Zürich haben wir uns deshalb auf moderne, minimal-invasive Ästhetik spezialisiert, unter der persönlichen Leitung von Dipl. Arzt Awad Abuawad.",
      right: [
        "Mit Hyaluronsäure-Fillern, körpereigenen Wachstumsfaktoren (PRP) sowie Technologien wie dem Endolifting-Laser und dem SecretPro RF-Microneedling bauen wir Resultate schrittweise und harmonisch auf.",
        "Behandelt wird unter lokaler Betäubung, mit feiner Dosierung und mit in der Schweiz zugelassenen Präparaten. Meist sind Sie rasch wieder gesellschaftsfähig.",
      ],
      quote: "«Authentische Ästhetik verfeinert, verändert aber nicht.»",
      pillarsTitle: "Die drei Säulen natürlicher Gesichtsverjüngung",
      pillars: [
        { label: "Falten", title: "Faltenbehandlung", text: "Linien und Falten sanft glätten, ohne Ihren Ausdruck zu verändern. Die passende Methode wählen wir gemeinsam in der Beratung.", link: "Zur Faltenbehandlung", href: "/behandlungen/falten" },
        { label: "Volumen und Kontur", title: "Hyaluron & Biostimulatoren", text: "Aufbau von Lippen, Wangen und Jawline sowie sanftes Auffüllen von Augenringen. Biostimulatoren wie Sculptra® regen zusätzlich die körpereigene Kollagenbildung an.", link: "Zu Hyaluron", href: "/behandlungen/hyaluron" },
        { label: "Gewebestraffung", title: "Laser, RF & Skinbooster", text: "Endolifting strafft Doppelkinn und Halspartie, SecretPro verfeinert Poren und Narben, Biorevitalisierung versorgt die Haut mit Feuchtigkeit.", link: "Zu Endolifting", href: "/behandlungen/endolifting" },
      ],
    },
    steps: {
      title: "In vier Schritten zu Ihrem Ergebnis",
      items: [
        { title: "Ärztliche Analyse", text: "Gründliche Untersuchung Ihrer Mimik, Gesichtsproportionen und Hautstruktur in diskreter Atmosphäre an der Seefeldstrasse." },
        { title: "Massgeschneiderter Plan", text: "Gemeinsame Festlegung der optimalen Methoden mit transparenter Kostenaufklärung ohne Überraschungen." },
        { title: "Schonende Behandlung", text: "Präzise Durchführung mit ultrafeinen Spezialkanülen und lokaler Betäubung, ohne lange Ausfallzeiten." },
        { title: "14-Tage-Kontrolle", text: "Kostenloser Kontrolltermin nach zwei Wochen, um das Ergebnis gemeinsam zu begutachten und fein abzustimmen." },
      ],
    },
    places: {
      title: "Zwei Standorte in Zürich",
      route: "Route anzeigen",
      items: [
        { street: "Seefeldstrasse 187", area: "8008 Zürich Seefeld, Kreis 8", text: "Ruhige Praxisatmosphäre in Seenähe. Tram 2 und 4 bis Fröhlichstrasse oder Wildbach, S-Bahn bis Tiefenbrunnen.", map: MAP_SEEFELD },
        { street: "Badenerstrasse 621", area: "8048 Zürich Altstetten, Kreis 9", text: "Gut angebunden aus Zürich West und dem Limmattal. Tram 2 bis Farbhof und Bus 31 wenige Schritte entfernt.", map: MAP_ALTSTETTEN },
      ],
      hoursTitle: "Sprechstunden und Kontakt",
      hours: [
        { day: "Mittwoch und Freitag", times: ["14:00 – 18:00"] },
        { day: "Samstag", times: ["10:00 – 13:00", "14:00 – 18:00"] },
      ],
      phone: "Telefon",
      email: "E-Mail",
      book: "Termin online buchen",
    },
    faq: {
      title: "Häufige Fragen",
      items: [
        { q: "Welche ästhetischen Behandlungen bietet MedEsthec in Zürich Seefeld an?", a: "Wir sind auf minimal-invasive Behandlungen ohne chirurgische Operation spezialisiert: Faltenbehandlung, Hyaluronsäure-Filler (Lippen, Wangenaufbau, Jawline), Endolifting Laser-Hautstraffung, PRP-Eigenbluttherapie, Lipolyse (Fett-weg-Spritze an Doppelkinn und Körper) sowie Mesotherapie, Biostimulatoren (Sculptra) und medizinische Laser-Haarentfernung." },
        { q: "Wer führt die Behandlungen bei MedEsthec durch?", a: "Alle Injektionen, Laserbehandlungen und Beratungsgespräche werden persönlich von Dipl. Arzt Awad Abuawad durchgeführt." },
        { q: "Sind die Behandlungen mit Ausfallzeiten verbunden?", a: "Unser Fokus liegt auf schonenden Behandlungen. Nach Injektionen mit Hyaluronsäure sind Sie in der Regel sofort wieder gesellschaftsfähig. Bei intensiveren Verfahren wie dem Endolifting oder der Fett-weg-Spritze klingt eine leichte Schwellung meist innerhalb von 1 bis 3 Tagen ab." },
        { q: "Wie läuft eine Faltenbehandlung ab, und welche Methode wird eingesetzt?", a: "Das hängt von der Art Ihrer Falten, Ihrer Haut und Ihrem Wunsch ab. Dipl. Arzt Awad Abuawad untersucht Sie persönlich, erklärt Ihnen alle geeigneten Möglichkeiten und nennt Ihnen den Preis, bevor Sie sich entscheiden." },
        { q: "Besteht die Gefahr eines übertriebenen Aussehens?", a: "Überkorrekturen lehnen wir ab. Ziel des feindosierten Volumenaufbaus ist es, Ihre natürliche Mimik zu bewahren und Ihr Gesicht erholt und frisch wirken zu lassen." },
        { q: "Wie lange halten die Resultate an?", a: "Hyaluronsäure-Filler halten im Lippenbereich 6 bis 9 Monate, an Wangen und Jawline 12 bis 18 Monate. Die Ergebnisse einer Hautstraffung mit Endolifting oder einer Kollagenstimulation mit Sculptra bleiben in der Regel 2 bis 3 Jahre stabil." },
        { q: "Wo befindet sich die Praxis und gibt es Parkplätze?", a: "Unsere Hauptpraxis befindet sich an der Seefeldstrasse 187 in 8008 Zürich, wenige Schritte von den Tramhaltestellen Fröhlichstrasse und Wildbach (Linien 2 und 4) sowie dem Bahnhof Tiefenbrunnen. Öffentliche Parkplätze in der blauen und weissen Zone gibt es im Quartier. Der zweite Standort ist an der Badenerstrasse 621 in 8048 Zürich Altstetten." },
        { q: "Was kosten die beliebtesten Behandlungen?", a: "Lippenunterspritzung mit Hyaluron ab CHF 450.–, Fett-weg-Spritze ab CHF 300.–, PRP-Eigenbluttherapie ab CHF 350.–, Endolifting ab CHF 1'400.–. Alle Preise verstehen sich inklusive ärztlicher Voruntersuchung und Nachkontrolle." },
        { q: "Wie vereinbare ich einen Termin?", a: "Rund um die Uhr online über unser Buchungssystem oder während der Sprechstunden telefonisch unter 044 244 09 90." },
      ],
    },
    contact: {
      title: "Lassen Sie sich unverbindlich beraten",
      text: "Schreiben Sie uns, wir melden uns innerhalb von 24 Stunden bei Ihnen. Oder rufen Sie während der Sprechstunden an.",
    },
    reasons: {
      title: "Warum MedEsthec",
      items: [
        { title: "Natürliche Frische", text: "Subtile, typgerechte Resultate ohne Überkorrektur." },
        { title: "Modernste Technik", text: "Laser- und Injektionssysteme neuester Generation." },
        { title: "Ärztliche Betreuung", text: "Durchführung persönlich durch Dipl. Arzt Awad Abuawad." },
        { title: "Zentrale Standorte", text: "Praxis Seefeld (Kreis 8) und Altstetten (Kreis 9) mit guter ÖV-Anbindung." },
      ],
    },
  },

  en: {
    hero: {
      title: "Aesthetic medicine in Zurich Seefeld",
      text: "Your clinic for minimally invasive treatments at Seefeldstrasse 187: wrinkle treatment, hyaluronic acid, PRP, Endolifting and fat-dissolving injections. Natural results without surgery, under the medical direction of Dipl. Arzt Awad Abuawad.",
      book: "Book online",
      all: "All treatments",
    },
    stats: [
      { value: "15+", label: "Years of experience" },
      { value: "20+", label: "Treatments" },
      { value: "2", label: "Locations in Zurich" },
    ],
    treatments: {
      title: "Treatments for face and body",
      more: "See all treatments",
      items: [
        { slug: "falten", name: "Wrinkle treatment", text: "Smoothing of lines and wrinkles for a rested, natural look. We discuss the right method with you in person.", price: "Price after consultation" },
        { slug: "hyaluron", name: "Hyaluronic acid & fillers", text: "Natural-looking lip fillers, cheek volume and jawline contouring.", price: "from CHF 450.–" },
        { slug: "endolifting", name: "Endolifting laser", text: "Skin tightening from beneath the surface for double chin and neck, without a scalpel.", price: "from CHF 1'400.–" },
        { slug: "prp", name: "PRP vampire facelift", text: "Treatment with your own blood plasma for hair loss and a fresh complexion.", price: "from CHF 350.–" },
        { slug: "lipolyse", name: "Fat-dissolving injections", text: "Targeted fat reduction on the double chin, stomach and hips.", price: "from CHF 300.–" },
        { slug: "mesotherapie", name: "Mesotherapy & anti-aging", text: "Deep hydration with vitamins and non-cross-linked hyaluronic acid.", price: "CHF 300.–" },
      ],
    },
    about: {
      title: "Aesthetic care tailored to your natural look",
      text: [
        "Welcome to MedEsthec Zurich. Under the medical direction of Dipl. Arzt Awad Abuawad, we offer a wide range of modern treatments in the heart of Zurich’s Seefeld district. We deliberately avoid radical surgery and rely on precise, finely measured doses, from hyaluronic acid volume suited to your features to Endolift laser tightening.",
        "Our aim is a rested, fresh and vital appearance.",
      ],
      photoAlt: "Dipl. Arzt Awad Abuawad at the clinic",
      name: "Dipl. Arzt Awad Abuawad",
      role: "Head of the clinic",
    },
    why: {
      title: "Why minimally invasive?",
      lead: "A surgical facelift was long seen as the only way to look younger. But surgery carries risks: general anaesthetic, incisions, visible scars and weeks of recovery.",
      left: "That is why MedEsthec Zurich specialises in modern, minimally invasive aesthetics, under the personal direction of Dipl. Arzt Awad Abuawad.",
      right: [
        "With hyaluronic acid fillers, your body’s own growth factors (PRP) and technologies such as the Endolifting laser and SecretPro RF microneedling, we build results gradually and in harmony with your features.",
        "Treatments are carried out under local anaesthetic, with fine dosing and with products authorised in Switzerland. Most people can return to their social life quickly.",
      ],
      quote: "“Authentic aesthetics refines. It does not change you.”",
      pillarsTitle: "The three pillars of natural facial rejuvenation",
      pillars: [
        { label: "Wrinkles", title: "Wrinkle treatment", text: "Gently smooth lines and wrinkles without changing your expression. We choose the right method together during your consultation.", link: "About wrinkle treatment", href: "/behandlungen/falten" },
        { label: "Volume and contour", title: "Hyaluron & biostimulators", text: "Volume for lips, cheeks and jawline, and gentle filling of under-eye hollows. Biostimulators such as Sculptra® also stimulate your body’s own collagen production.", link: "About hyaluron", href: "/behandlungen/hyaluron" },
        { label: "Tissue tightening", title: "Laser, RF & skin boosters", text: "Endolifting tightens the double chin and neck, SecretPro refines pores and scars, and biorevitalisation gives the skin moisture.", link: "About Endolifting", href: "/behandlungen/endolifting" },
      ],
    },
    steps: {
      title: "Four steps to your result",
      items: [
        { title: "Medical assessment", text: "A thorough examination of your facial expressions, proportions and skin structure in a discreet setting at Seefeldstrasse." },
        { title: "Your personal plan", text: "Together we decide on the best methods, with clear information on costs and no surprises." },
        { title: "Gentle treatment", text: "Precise work with ultra-fine cannulas and local anaesthetic, without long downtime." },
        { title: "14-day check-up", text: "A free follow-up after two weeks to review the result together and fine-tune it." },
      ],
    },
    places: {
      title: "Two locations in Zurich",
      route: "Get directions",
      items: [
        { street: "Seefeldstrasse 187", area: "8008 Zurich Seefeld, District 8", text: "A calm clinic close to the lake. Tram 2 and 4 to Fröhlichstrasse or Wildbach, S-Bahn to Tiefenbrunnen.", map: MAP_SEEFELD },
        { street: "Badenerstrasse 621", area: "8048 Zurich Altstetten, District 9", text: "Easy to reach from Zurich West and the Limmat Valley. Tram 2 to Farbhof and bus 31 are a few steps away.", map: MAP_ALTSTETTEN },
      ],
      hoursTitle: "Opening hours and contact",
      hours: [
        { day: "Wednesday and Friday", times: ["14:00 – 18:00"] },
        { day: "Saturday", times: ["10:00 – 13:00", "14:00 – 18:00"] },
      ],
      phone: "Phone",
      email: "Email",
      book: "Book online",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Which aesthetic treatments does MedEsthec offer in Zurich Seefeld?", a: "We specialise in minimally invasive treatments without surgery: wrinkle treatment, hyaluronic acid fillers (lips, cheeks, jawline), Endolifting laser skin tightening, PRP therapy with your own blood, lipolysis (fat-dissolving injections for the double chin and body), mesotherapy, biostimulators (Sculptra) and medical laser hair removal." },
        { q: "Who carries out the treatments at MedEsthec?", a: "All injections, laser treatments and consultations are carried out personally by Dipl. Arzt Awad Abuawad." },
        { q: "Do the treatments involve any downtime?", a: "Our focus is on gentle treatments. After hyaluronic acid injections you can usually return to your social life straight away. After more intensive procedures such as Endolifting or fat-dissolving injections, slight swelling usually subsides within 1 to 3 days." },
        { q: "How does a wrinkle treatment work, and which method is used?", a: "That depends on the type of wrinkles, your skin and what you would like. Dipl. Arzt Awad Abuawad examines you personally, explains all suitable options and tells you the price before you decide." },
        { q: "Is there a risk of looking overdone?", a: "We do not overcorrect. The aim of finely dosed volume is to keep your natural facial expressions and make your face look rested and fresh." },
        { q: "How long do the results last?", a: "Hyaluronic acid fillers last 6 to 9 months in the lips and 12 to 18 months in the cheeks and jawline. The results of skin tightening with Endolifting or collagen stimulation with Sculptra usually remain stable for 2 to 3 years." },
        { q: "Where is the clinic, and is there parking?", a: "Our main clinic is at Seefeldstrasse 187, 8008 Zurich, a few steps from the Fröhlichstrasse and Wildbach tram stops (lines 2 and 4) and Tiefenbrunnen station. There is public parking in the blue and white zones nearby. Our second location is at Badenerstrasse 621, 8048 Zurich Altstetten." },
        { q: "How much do the most popular treatments cost?", a: "Lip fillers with hyaluronic acid from CHF 450.–, fat-dissolving injections from CHF 300.–, PRP therapy from CHF 350.–, Endolifting from CHF 1'400.–. All prices include the medical examination beforehand and the follow-up check." },
        { q: "How do I book an appointment?", a: "Online at any time through our booking system, or by phone during opening hours on 044 244 09 90." },
      ],
    },
    contact: {
      title: "Get advice with no obligation",
      text: "Write to us and we will get back to you within 24 hours. Or call us during opening hours.",
    },
    reasons: {
      title: "Why MedEsthec",
      items: [
        { title: "Naturally fresh", text: "Subtle results that suit you, without overcorrection." },
        { title: "Modern technology", text: "The latest generation of laser and injection systems." },
        { title: "Medical care", text: "Every treatment is carried out personally by Dipl. Arzt Awad Abuawad." },
        { title: "Central locations", text: "Clinics in Seefeld (District 8) and Altstetten (District 9) with good public transport links." },
      ],
    },
  },
};
