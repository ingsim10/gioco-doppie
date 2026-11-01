// Coppie minime per l'allenamento sulle doppie.
// Ogni coppia: [parola senza doppia, parola con doppia]
// I file audio si chiamano <parola>.webm nella cartella audio/
const COPPIE = [
  ["pala", "palla"],
  ["casa", "cassa"],
  ["sete", "sette"],
  ["sono", "sonno"],
  ["capello", "cappello"],
  ["papa", "pappa"],
  ["caro", "carro"],
  ["sera", "serra"],
  ["moto", "motto"],
  ["copia", "coppia"],
  ["rosa", "rossa"],
  ["fato", "fatto"],
  ["eco", "ecco"],
  ["tuta", "tutta"],
  ["camino", "cammino"],
  ["polo", "pollo"],
  ["dita", "ditta"],
  ["sano", "sanno"],
  ["note", "notte"],
  ["belo", "bello"],
  // --- coppie più difficili (aggiunte dopo i primi 5 livelli) ---
  ["pena", "penna"],
  ["nono", "nonno"],
  ["tono", "tonno"],
  ["cane", "canne"],
  ["pani", "panni"],
  ["bruto", "brutto"],
  ["vano", "vanno"],
  ["rene", "renne"],
];

// ---- Regole mostrate sotto l'esercizio nei livelli 4 e 5 ----
const R_ZIONE = "💡 Davanti a -IONE la Z non raddoppia mai: -ZIONE si scrive con una Z sola";
const R_CQU = "💡 ACQUA e le sue parole amiche si scrivono con CQU";
const R_AGGIO = "💡 Le parole in -AGGIO, -EGGIO e -IGGIO vogliono due G";
const R_TRAPPOLA = "⚠️ Parola trappola: si sente forte, ma la doppia NON c'è!";
const R_RADDOPPIA = "💡 Parole incollate: sopra+tutto, da+vero, a+pena... la lettera raddoppia!";
const R_BILE = "💡 Le parole in -ABILE e -IBILE vogliono una B sola";
const R_ZIA = "💡 Davanti a IA, IE, IO la Z resta sola: grazie, polizia, silenzio, spazio";
const R_QQ = "🤯 SOQQUADRO è l'unica parola italiana con due Q!";

// Parole lunghe per i livelli avanzati.
// Le parentesi segnano il punto dell'esercizio: dentro c'è la
// scrittura giusta, l'alternativa sbagliata è la versione
// singola/doppia della stessa lettera (o Q per CQ).
// r = regola da mostrare dopo la risposta (se c'è).
const LUNGHE = [
  { t: "pa(pp)aga(ll)o" },
  { t: "a(tt)en(z)ione", r: R_ZIONE },
  { t: "po(zz)olana" },
  { t: "cio(cc)olato" },
  { t: "bicicle(tt)a" },
  { t: "ombre(ll)o" },
  { t: "farfa(ll)a" },
  { t: "co(cc)ine(ll)a" },
  { t: "ra(cc)he(tt)a" },
  { t: "ca(nn)u(cc)ia" },
  { t: "bo(tt)iglia" },
  { t: "ma(tt)ina" },
  { t: "sore(ll)a" },
  { t: "forma(gg)io", r: R_AGGIO },
  { t: "spaghe(tt)i" },
  { t: "cava(ll)e(tt)a" },
  { t: "pa(ll)acanestro" },
  { t: "o(cc)hiali" },
  { t: "mati(t)a", r: R_TRAPPOLA },
  { t: "cola(z)ione", r: R_ZIONE },
  { t: "le(z)ione", r: R_ZIONE },
  { t: "sta(z)ione", r: R_ZIONE },
  { t: "rega(l)o", r: R_TRAPPOLA },
  { t: "subi(t)o", r: R_TRAPPOLA },
  { t: "a(cq)ua", r: R_CQU },
  { t: "a(cq)uario", r: R_CQU },
  { t: "a(cq)ua(zz)one", r: R_CQU },
  { t: "via(gg)io", r: R_AGGIO },
  { t: "cora(gg)io", r: R_AGGIO },
  { t: "passe(gg)iata", r: R_AGGIO },
  { t: "pro(f)e(ss)ore", r: R_TRAPPOLA },
  { t: "di(ff)icile" },
  { t: "so(ff)i(tt)o" },
  { t: "ca(pp)u(cc)ino" },
  { t: "complea(nn)o" },
  { t: "se(tt)imana" },
  { t: "carame(ll)a" },
  { t: "mo(zz)are(ll)a" },
  { t: "pa(ll)oncino" },
  { t: "carte(ll)one" },
  { t: "a(rr)a(bb)iato" },
  { t: "ciaba(tt)e" },
  { t: "ca(pp)o(tt)o" },
  { t: "pala(zz)o" },
  { t: "a(zz)u(rr)o" },
  { t: "pomeri(gg)io", r: R_AGGIO },
  { t: "panta(l)oni", r: R_TRAPPOLA },
  { t: "saba(t)o", r: R_TRAPPOLA },
];

// Parole trappola per i livelli 6 e 7: gli errori più classici
// (stesso formato di LUNGHE)
const TRAPPOLE = [
  { t: "sopra(tt)utto", r: R_RADDOPPIA },
  { t: "da(vv)ero", r: R_RADDOPPIA },
  { t: "a(pp)ena", r: R_RADDOPPIA },
  { t: "ma(cc)hina" },
  { t: "o(c)eano", r: R_TRAPPOLA },
  { t: "a(b)itare", r: R_TRAPPOLA },
  { t: "de(b)ole", r: R_TRAPPOLA },
  { t: "ru(b)ine(tt)o", r: R_TRAPPOLA },
  { t: "cu(c)ina", r: R_TRAPPOLA },
  { t: "gra(z)ie", r: R_ZIA },
  { t: "poli(z)ia", r: R_ZIA },
  { t: "silen(z)io", r: R_ZIA },
  { t: "spa(z)io", r: R_ZIA },
  { t: "possi(b)ile", r: R_BILE },
  { t: "te(rr)i(b)ile", r: R_BILE },
  { t: "incredi(b)ile", r: R_BILE },
  { t: "a(cq)uerello", r: R_CQU },
  { t: "so(qq)uadro", r: R_QQ },
];

// ---- Regole usate solo dalle parole del quaderno ----
const R_H = "💡 HO, HAI, HA vengono dal verbo avere: vogliono la H";
const R_ACCENTO = "💡 Se la voce cade sull'ultima lettera ci vuole l'accento: succederà, diventerà, finché";

// Parole del quaderno e del foglietto di Andrea (01/11/2026): si sceglie
// quella scritta giusta. g = giusta, s = sbagliate, r = regola (se c'è).
// Dove la sbagliata esiste davvero (capello, cechi) o la parola da sola
// non basta (ha/a), c'è un pezzo di frase.
// Ancora senza voce: quando si registrano, vanno aggiunte a PAROLE qui sotto.
const QUADERNO = [
  // --- dal foglietto ---
  { g: "esattamente", s: ["esatamente", "essattamente"] },
  { g: "succederà", s: ["sussederà", "sucederà"], r: R_ACCENTO },
  { g: "festeggiare", s: ["festegiare", "festeggare"] },
  { g: "attaccano", s: ["attacano", "atacano"] },
  { g: "battaglia", s: ["bataglia", "battalia"] },
  { g: "costretti", s: ["costreti", "cosstretti"] },
  { g: "fuggire", s: ["fugire", "fuggiere"] },
  { g: "arrivare", s: ["arivare", "arrivarre"] },
  { g: "esplorare", s: ["esprorale", "esplorrare"] },
  { g: "offrire", s: ["ofrire", "offrirre"] },
  { g: "rischiare", s: ["risciare", "rischare"] },
  { g: "davvero", s: ["davero", "daverro"], r: R_RADDOPPIA },
  { g: "obiettivi", s: ["obietivi", "obbietivi"] },
  // --- dal quaderno: corrette in rosso ---
  { g: "arrivati", s: ["arivati", "arrivatti"] },
  { g: "indossa", s: ["indosa", "inndossa"] },
  { g: "scatola", s: ["scattola", "scatolla"] },
  { g: "biscottini", s: ["biscotini", "bisscottini"] },
  { g: "pipistrelli", s: ["pippistrelli", "pipistreli"] },
  { g: "pipistrelli ciechi", s: ["pipistrelli cechi", "pipistrelli cieci"] },
  { g: "organizzare", s: ["organizare", "organnizzare"] },
  { g: "prezzemolo", s: ["prezemollo", "prezemolo"] },
  { g: "diventerà", s: ["diventera", "divendera"], r: R_ACCENTO },
  { g: "finché", s: ["finche", "finchè"], r: R_ACCENTO },
  { g: "improvviso", s: ["improviso", "improvvisso"] },
  // --- dal quaderno: scritte in verde ---
  { g: "ha deciso", s: ["a deciso", "ah deciso"], r: R_H },
  { g: "ho invitato", s: ["o invitato", "oh invitato"], r: R_H },
  { g: "l'hai vista", s: ["lai vista", "l'ai vista"], r: R_H },
  { g: "felice", s: ["fellice", "felicie"] },
  { g: "cucinare", s: ["cuccinare", "cucinarre"] },
  { g: "liquido", s: ["licuido", "liquiddo"] },
  { g: "qualcuno", s: ["cualcuno", "qualcunno"] },
  { g: "ragno", s: ["ragnio", "rangno"] },
  { g: "cappello a punta", s: ["capello a punta", "capelo a punta"] },
  { g: "streghetta", s: ["stregetta", "stregheta"] },
  { g: "c'erano", s: ["cerano", "c'errano"] },
];

// Lista piatta di tutte le parole da registrare
const PAROLE_LUNGHE = LUNGHE.map(x => x.t.replace(/[()]/g, ""));
const PAROLE_TRAPPOLE = TRAPPOLE.map(x => x.t.replace(/[()]/g, ""));
const PAROLE = COPPIE.flat().concat(PAROLE_LUNGHE).concat(PAROLE_TRAPPOLE);
