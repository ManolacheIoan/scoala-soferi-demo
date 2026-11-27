/**
 * TOT conținutul site-ului e aici. Firma e FICTIVĂ.
 * Orice text între paranteze drepte, ex. „[exemplu]” sau „[de completat]”, apare pe site ca etichetă vizibilă,
 * ca datele demonstrative să nu poată fi confundate cu informații reale.
 */

export const site = {
  nume: "Volan Academy",
  descriere: "Școală de șoferi în Tecuci: cursuri pentru permis auto și moto, instructori răbdători, program flexibil și ajutor la acte.",
  oras: "Tecuci",
  adresa: { strada: "Str. Exemplu nr. 18", localitate: "Tecuci", judet: "Galați", tara: "RO", afisat: "Str. Exemplu nr. 18, Tecuci [adresă fictivă]" },
  telefon: { afisat: "07XX XXX XXX", href: "tel:+40700000000" },
  email: "inscrieri@exemplu.ro",
  // Număr WhatsApp în format internațional fără „+” (ex. "40722123456"). Gol = alegi contactul în WhatsApp.
  whatsapp: "",
  // Endpoint Formspree. Cât timp conține „XXXX”, formularul afișează un mesaj demo în loc să trimită.
  formspree: "https://formspree.io/f/XXXXXXXX",
  program: [
    { zile: "Luni–Vineri", ore: "9:00–17:00", nota: "secretariat [exemplu]" },
    { zile: "Sâmbătă–Duminică", ore: "Închis", nota: "orele de condus se pot programa și în weekend [exemplu]" },
  ],
  harta: {
    embed: "https://www.google.com/maps?q=Tecuci,+Galati,+Romania&z=14&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=Tecuci%2C+Gala%C8%9Bi",
  },
  google: {
    nota: "4,9 [exemplu]",
    recenzii: "[număr de recenzii — de completat]",
    link: "https://www.google.com/maps/search/?api=1&query=%C8%99coal%C4%83+de+%C8%99oferi+Tecuci",
  },
  legal: { firma: "Volan Academy SRL [firmă fictivă]", cui: "[de completat]", regCom: "[de completat]", arr: "[de completat]" },
};

export const nav = [
  { href: "#categorii", label: "Categorii" },
  { href: "#preturi", label: "Prețuri" },
  { href: "#pasi", label: "Pașii spre permis" },
  { href: "#teste", label: "Teste" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
];

export const hero = {
  eticheta: "Școală de șoferi în Tecuci",
  titlu: "Permisul tău, fără stres",
  subtitlu: "Cursuri pentru categoriile A și B în Tecuci. Lecții pe înțelesul tău, instructori răbdători și un plan clar de la înscriere până la examen.",
  puncte: ["Teorie și practică într-un singur loc", "Program și în weekend [exemplu]", "Te ajutăm cu dosarul"],
};

/** Contoarele animate din hero. Valori legale generale — verificați programa actuală. */
export const contoare = [
  { valoare: 18, sufix: " ani", eticheta: "vârsta minimă pentru categoria B" },
  { valoare: 30, sufix: " ore", eticheta: "de conducere în programa B [de verificat]" },
  { valoare: 7, sufix: " pași", eticheta: "de la înscriere la permis" },
];

export type CategorieId = "AM" | "A1" | "A2" | "A" | "B" | "BE" | "C" | "CE";
export type Categorie = {
  id: CategorieId;
  disponibila: boolean; // ← setează aici ce categorii oferă școala
  titlu: string;
  ce: string;
  varsta: string;
  durata: string;
  pret: string;
  icon: "moped" | "moto" | "car" | "trailer" | "truck" | "truckTrailer";
};

export const categorii: Categorie[] = [
  { id: "AM", disponibila: false, titlu: "Moped", ce: "Mopede și scutere de până la 45 km/h.", varsta: "16 ani", durata: "[exemplu] 3–4 săptămâni", pret: "la cerere", icon: "moped" },
  { id: "A1", disponibila: true, titlu: "Motocicletă ușoară", ce: "Motociclete de până la 125 cm³ și 11 kW.", varsta: "16 ani", durata: "[exemplu] 4–6 săptămâni", pret: "la cerere", icon: "moto" },
  { id: "A2", disponibila: true, titlu: "Motocicletă medie", ce: "Motociclete de până la 35 kW.", varsta: "18 ani", durata: "[exemplu] 4–6 săptămâni", pret: "la cerere", icon: "moto" },
  { id: "A", disponibila: true, titlu: "Motocicletă", ce: "Orice motocicletă, fără limită de putere.", varsta: "24 ani (20 ani cu 2 ani de A2)", durata: "[exemplu] 4–6 săptămâni", pret: "2.500–3.000 lei [exemplu]", icon: "moto" },
  { id: "B", disponibila: true, titlu: "Autoturism", ce: "Mașini de până la 3,5 t și maximum 8 locuri plus șoferul.", varsta: "18 ani", durata: "[exemplu] 2–3 luni", pret: "2.800–3.500 lei [exemplu]", icon: "car" },
  { id: "BE", disponibila: true, titlu: "Autoturism cu remorcă", ce: "Mașină din categoria B cu remorcă de până la 3,5 t.", varsta: "18 ani", durata: "[exemplu] 2–3 săptămâni", pret: "la cerere", icon: "trailer" },
  { id: "C", disponibila: true, titlu: "Camion", ce: "Vehicule de peste 3,5 t, transport marfă.", varsta: "21 ani (18 ani cu atestat CPI)", durata: "[exemplu] 6–8 săptămâni", pret: "la cerere", icon: "truck" },
  { id: "CE", disponibila: true, titlu: "Camion cu remorcă", ce: "Ansambluri cu remorcă sau semiremorcă grea.", varsta: "21 ani (18 ani cu atestat CPI)", durata: "[exemplu] 4–6 săptămâni", pret: "la cerere", icon: "truckTrailer" },
];

export const pachete = {
  nota: "Prețuri orientative pentru categoria B [exemplu]. Taxele de examen și actele medicale se plătesc separat.",
  rate: "Plata în 2–3 rate [de confirmat]",
  lista: [
    {
      nume: "Standard", pret: "2.800 lei [exemplu]", pentru: "Pentru cine vrea programa completă, în ritmul ei.", recomandat: false,
      include: ["Curs teoretic complet", "Orele de conducere din programă", "Acces la teste de exersare", "Ajutor la dosarul de examen"],
    },
    {
      nume: "Plus", pret: "3.200 lei [exemplu]", pentru: "Programa completă plus ore suplimentare de exersare.", recomandat: true,
      include: ["Tot ce are Standard", "Ore de conducere suplimentare [exemplu: 5 ore]", "Simulare de examen practic", "Programare preferențială la ore"],
    },
    {
      nume: "Intensiv", pret: "3.500 lei [exemplu]", pentru: "Pentru cine are puțin timp: ore mai dese, plan accelerat.", recomandat: false,
      include: ["Tot ce are Plus", "Ore de condus mai dese pe săptămână", "Teorie în format accelerat", "Instructor dedicat"],
    },
  ],
};

export const pasi = [
  { titlu: "Înscriere și acte", text: "Vii la secretariat sau te înscrii online. Îți spunem exact ce documente îți trebuie." },
  { titlu: "Fișa medicală și avizul psihologic", text: "Le obții de la un cabinet autorizat. Îți dăm lista și te ghidăm." },
  { titlu: "Cursuri teoretice", text: "Legislație, semne de circulație, prim ajutor și noțiuni de mecanică, explicate simplu." },
  { titlu: "Ore de conducere", text: "Începi în zone liniștite, apoi treci la trafic real și la traseele de examen." },
  { titlu: "Examen teoretic", text: "Chestionarul se dă la serviciul de permise (DRPCIV), pe calculator." },
  { titlu: "Examen practic", text: "Proba în traseu, cu examinatorul poliției. Ajungi pregătit, nu emoționat." },
  { titlu: "Permisul", text: "După admitere, permisul se emite de serviciul de permise. Drum bun!" },
];

export const acte = {
  nota: "Listă orientativă. Verificați cerințele actuale la DRPCIV / la secretariat.",
  lista: [
    { titlu: "Act de identitate", detaliu: "Buletin sau carte de identitate valabilă (copie)." },
    { titlu: "Fișa medicală", detaliu: "Eliberată de un cabinet medical autorizat pentru permis." },
    { titlu: "Avizul psihologic", detaliu: "De la un cabinet de psihologie autorizat." },
    { titlu: "Cazierul judiciar", detaliu: "Se obține de la poliție sau online, după caz." },
    { titlu: "Dovada studiilor", detaliu: "Copie după actul de studii, conform cerințelor în vigoare." },
    { titlu: "Taxele de examen", detaliu: "Dovada plății taxelor stabilite de autorități." },
  ],
};

/** Exemple de întrebări — NU sunt întrebările oficiale DRPCIV. */
export const test = [
  { q: "Care este viteza maximă admisă pentru un autoturism în localitate, dacă indicatoarele nu prevăd altfel?", a: ["30 km/h", "50 km/h", "70 km/h"], c: 1, e: "În localități, limita generală pentru autoturisme este 50 km/h, dacă nu există altă semnalizare." },
  { q: "Ce limită de alcool în sânge este permisă șoferilor în România?", a: ["0,5 g/l", "0,2 g/l", "Niciuna — nu se admite alcool la volan"], c: 2, e: "În România se aplică toleranță zero: nu ai voie să conduci după ce ai consumat alcool." },
  { q: "La o intersecție fără semne și fără semafor, cui acorzi prioritate?", a: ["Vehiculelor care vin din dreapta", "Vehiculelor care vin din stânga", "Vehiculului mai mare"], c: 0, e: "Regula de bază: prioritate de dreapta, când nu există altă semnalizare." },
  { q: "Ce faci la semaforul galben intermitent?", a: ["Oprești obligatoriu", "Treci cu atenție, respectând regulile de prioritate", "Accelerezi ca să treci repede"], c: 1, e: "Galbenul intermitent avertizează: circuli cu atenție și respecți semnele și regulile de prioritate." },
  { q: "Centura de siguranță este obligatorie:", a: ["Doar pentru șofer", "Doar pe locurile din față", "Pentru toți ocupanții, inclusiv pe locurile din spate"], c: 2, e: "Toți ocupanții trebuie să poarte centura, dacă vehiculul este echipat cu ea." },
  { q: "Poți folosi telefonul mobil în timp ce conduci?", a: ["Da, dacă vorbești scurt", "Doar prin sistem mâini-libere (hands-free)", "Da, în trafic lent"], c: 1, e: "Ținerea telefonului în mână la volan este interzisă. Se admite doar sistemul mâini-libere." },
  { q: "Care este viteza maximă pe autostradă pentru un autoturism?", a: ["110 km/h", "130 km/h", "150 km/h"], c: 1, e: "Pe autostradă, limita pentru autoturisme este 130 km/h, dacă nu e semnalizat altfel." },
  { q: "Un pieton s-a angajat pe o trecere fără semafor. Ce faci?", a: ["Claxonezi și treci", "Îi acorzi prioritate și oprești la nevoie", "Treci dacă ai viteză mică"], c: 1, e: "Pietonul angajat pe trecerea nesemaforizată are prioritate." },
  { q: "Unde este interzisă depășirea?", a: ["Pe trecerea de pietoni", "Pe un drum drept, cu vizibilitate bună", "Pe o stradă cu două benzi pe sens"], c: 0, e: "Depășirea este interzisă, printre altele, pe trecerile de pietoni." },
  { q: "Se apropie din spate o ambulanță cu semnale luminoase albastre și sirenă. Ce faci?", a: ["Îți continui drumul normal", "Accelerezi ca să nu o încurci", "Îi faci loc să treacă, cedând trecerea"], c: 2, e: "Vehiculele cu regim de circulație prioritară, cu semnalele în funcțiune, au prioritate." },
];

export const flota = [
  { tip: "Autoturism școală", model: "Hatchback compact, motorină [exemplu]", detalii: ["Cutie manuală [exemplu]", "Pedale duble pentru instructor", "Climatizare"], categorie: "B", poza: "masina" as const },
  { tip: "Motocicletă școală", model: "Motocicletă naked 35 kW [exemplu]", detalii: ["Potrivită pentru A2 și A", "ABS [exemplu]", "Echipament de protecție inclus [de confirmat]"], categorie: "A2 / A", poza: "moto" as const },
  { tip: "Camion școală", model: "Camion 18 t [exemplu]", detalii: ["Pentru categoriile C și CE", "Remorcă pentru CE [exemplu]", "Disponibilitate la cerere"], categorie: "C / CE", poza: "camion" as const },
];

export const instructori = [
  { nume: "[Nume instructor — de completat]", rol: "Instructor categoria B [exemplu]", text: "Specializare și experiență [de completat]" },
  { nume: "[Nume instructor — de completat]", rol: "Instructor categoriile A și B [exemplu]", text: "Specializare și experiență [de completat]" },
  { nume: "[Nume instructor — de completat]", rol: "Instructor categoriile C și CE [exemplu]", text: "Specializare și experiență [de completat]" },
];

export const deCeNoi = [
  { icon: "patience", titlu: "Instructori răbdători", text: "Explicăm de câte ori e nevoie. Fără țipete, fără presiune." },
  { icon: "calendar", titlu: "Program flexibil", text: "Ore dimineața, după-amiaza sau în weekend, cum îți convine." },
  { icon: "car", titlu: "Mașini moderne", text: "Autoturisme îngrijite, cu pedale duble pentru siguranța ta." },
  { icon: "docs", titlu: "Ajutor la acte", text: "Îți spunem pas cu pas ce documente îți trebuie și unde le obții." },
];

export const intrebari = [
  { q: "De la ce vârstă pot face școala de șoferi?", a: "Pentru categoria B, examenul se poate susține de la 18 ani. Te poți înscrie la cursuri puțin mai devreme, ca să termini programa la timp. Pentru moto, vârsta diferă: 16 ani pentru A1, 18 ani pentru A2. Verificați cerințele actuale la DRPCIV / la secretariat." },
  { q: "Cât durează până obțin permisul?", a: "Depinde de ritmul tău și de programările la examen. Pentru categoria B, cursurile durează de obicei câteva luni [exemplu: 2–3 luni]. Îți spunem la înscriere un calendar estimativ." },
  { q: "Ce se întâmplă dacă pic examenul?", a: "Nu e capăt de drum. Te poți reprograma la examen în condițiile stabilite de autorități. Până atunci poți face ore suplimentare ca să exersezi exact ce ți-a dat bătăi de cap." },
  { q: "Pot face ore de conducere suplimentare?", a: "Da. Orele suplimentare se programează după ce termini programa sau oricând simți nevoia de exercițiu în plus. Prețul pe oră se stabilește la secretariat [de completat]." },
  { q: "Pot plăti în rate?", a: "Plata în 2–3 rate este o opțiune pe care o poți discuta la secretariat [de confirmat]." },
  { q: "Ce acte îmi trebuie la înscriere?", a: "În general: actul de identitate, fișa medicală, avizul psihologic, cazierul judiciar și dovada studiilor. Lista exactă o primești la înscriere. Verificați cerințele actuale la DRPCIV / la secretariat." },
  { q: "Pot alege orele de condus?", a: "Da. Alegi intervalul preferat: dimineață, după-amiază sau weekend [exemplu]. Ne potrivim cât putem după programul tău de școală sau de lucru." },
  { q: "Mașina de școală are cutie manuală sau automată?", a: "Flota de exemplu are cutie manuală [exemplu]. Dacă vrei să înveți pe automată, întreabă la secretariat dacă e disponibilă [de confirmat]." },
];

export const inscriere = {
  programe: [
    { id: "dimineata", label: "Dimineață", detaliu: "aprox. 8:00–12:00" },
    { id: "dupa-amiaza", label: "După-amiază", detaliu: "aprox. 12:00–18:00" },
    { id: "weekend", label: "Weekend", detaliu: "sâmbătă–duminică [exemplu]" },
  ],
};

export const legal = { actualizat: "[de completat]", operator: "Volan Academy SRL [firmă fictivă]" };
