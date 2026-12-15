"use strict";
const $ = (s) => document.querySelector(s);
const art = $("#art"),
  work = $("#copy"),
  music = $("#music"),
  dialog = $("#modal");
const descriptions = [
  "Un oiseau sculpté dans du bois de poirier repose au milieu des copeaux.",
  "Marc ponce le petit oiseau du bout des doigts.",
  "Un oiseau en bois sur le rebord d’une fenêtre.",
  "Le petit oiseau est emballé dans du papier de soie.",
  "Marc sourit en regardant l’oiseau qu’il vient de finir.",
  "Une veine brune traverse le cou de l’oiseau comme une écharpe.",
  "Claire dépose l’oiseau dans les mains de son père.",
  "Un nouveau morceau de poirier attend sur l’établi.",
];
const first = [
  {
    say: "« Lequel tu aurais envie de vendre ? »",
    title: "« Celui-là. <em>Et juste celui-là.</em> »",
    line: "Marc te montre le petit oiseau au bord de l’établi. Il ne veut pas passer ses dimanches à reproduire le même modèle.",
    deal: "Tu lui proposes de vendre uniquement cet oiseau. Marc accepte de tenter le coup.",
    trace: "Marc a vendu l’oiseau qu’il voulait, sans promettre de série.",
    topic: "la vente d’une seule pièce, sans obligation de continuer",
    img: 0,
  },
  {
    say: "« Qu’est-ce que tu veux garder pour toi ? »",
    title: "« Mes mains, oui. <em>Mon visage, non.</em> »",
    line: "Marc te montre le geste qui arrondit le dos de l’oiseau. Tu lui demandes si tu peux prendre une photo de ses mains.",
    deal: "Il accepte, à condition de choisir lui-même la photo avant qu’elle soit publiée.",
    trace: "Tu as laissé Marc choisir ce qu’il montrait de son atelier.",
    topic: "le choix de ce qu’on montre de son travail",
    img: 1,
  },
  {
    say: "« Combien tu voudrais qu’il te reste ? »",
    title: "« Si je touche <em>75 €</em>, je veux bien. »",
    line: "Sur une feuille, vous essayez un calcul. Pour 85 € hors livraison, Orée garderait 10 € et Marc recevrait 75 €, avant ses propres frais.",
    deal: "Marc veut savoir ce que ces 10 € paieraient. Ça tombe bien, toi aussi.",
    trace:
      "Tu as fait les comptes. Les 10 € suffiraient-ils pour tout ce travail ?",
    topic: "ce que la commission doit financer",
    img: 7,
  },
];
const letters = [
  {
    say: "« Regardez cette écharpe. Marc ne l’a jamais peinte. »",
    line: "Dans sa lettre, Julien raconte comment Marc a placé la veine brune du bois juste sous le bec.",
    thought: "« Papa aurait juré que c’était peint. »",
    callback:
      "Elle lui montre la ligne brune sous le bec. Son père la suit avec le doigt, puis retourne l’oiseau pour retrouver le fil du bois.",
    subject: "l’écharpe dans le bois",
    img: 5,
  },
  {
    say: "« Celui-ci tient sur un rebord de fenêtre. Il mesure onze centimètres. »",
    line: "En lisant la lettre de Julien, Claire regarde le rebord de la fenêtre chez son père. Elle sort un mètre.",
    thought: "« Il reste douze centimètres à côté de ses jumelles. »",
    callback:
      "Son père le pose à côté des jumelles. Il reste tout juste un centimètre. « Comment t’as su que ça rentrerait ? »",
    subject: "la taille exacte de l’oiseau",
    img: 2,
  },
];
const routes = [
  {
    say: "Demander à Marc si Claire peut passer à l’atelier.",
    title: "« Demain, <em>à dix-huit heures.</em> »",
    line: "Marc accepte. Le lendemain, il quitte son travail un peu plus tôt. Quand Claire arrive, l’oiseau est déjà emballé.",
    cost: "« Ça m’a fait plaisir de la rencontrer. Par contre, si je dois quitter le boulot à chaque vente… »",
    result: "Claire a eu son cadeau à temps. Marc a dû réorganiser sa journée.",
    when: "Le soir de l’anniversaire",
    img: 3,
    topic: "les retraits à l’atelier",
    exercise:
      "Marc a dû partir plus tôt. Comment proposer un retrait sans le rendre disponible à toute heure ?",
  },
  {
    say: "Proposer à Claire une carte à offrir en attendant le colis.",
    title: "Le premier cadeau <em>tient dans une enveloppe.</em>",
    line: "Avec l’accord de Marc, tu reprends une photo et les mots de Julien. Claire imprime la carte. Le lendemain, son père ouvre l’enveloppe.",
    cost: "« Une photo d’oiseau ? Attends… il y en a un qui arrive pour de vrai ? »",
    result: "Grâce à ta carte, Marc a pu garder son rythme d’envoi.",
    when: "Jeudi · Le colis est arrivé",
    img: 2,
    topic: "les cadeaux qui arrivent après la fête",
    exercise:
      "Claire veut garder la surprise. Quelle phrase mettrais-tu sur sa carte pour faire patienter son père ?",
  },
];
let step = 0;
const selected = [null, null, null, null],
  drafts = new Map();
const question = (items) =>
  '<div class="answers">' +
  items
    .map(
      (e, i) =>
        '<button data-answer="' +
        i +
        '"><span class="num" aria-hidden="true">' +
        String.fromCharCode(65 + i) +
        "</span><span>" +
        e.say +
        "</span></button>",
    )
    .join("") +
  "</div>";
const next = (label) =>
  '<button class="action" data-next>' + label + "</button>";
const detail = (id, label) =>
  '<button class="plain" data-detail="' + id + '">' + label + "</button>";
const k = () => selected.join("-");
function show(n) {
  step = Math.max(0, Math.min(7, n));
  const a = first[selected[0]],
    b = letters[selected[1]],
    r = routes[selected[2]];
  const jobs = [
    {
      say: "Chercher une solution pour Marc.",
      q: r?.exercise,
      opening:
        "J’aimerais qu’on réfléchisse ensemble à une solution pour " +
        r?.topic +
        ".",
    },
    {
      say: "Parler de mon quotidien de créateur.",
      q: "À quel moment t’es-tu reconnu dans cette histoire ? Raconte une situation qui t’est arrivée.",
      opening:
        "Je crée aussi. L’histoire de Marc m’a rappelé une situation que j’ai vécue.",
    },
    {
      say: "Proposer un coup de main.",
      q: "Sur quoi aimerais-tu travailler avec Jérémy ? Tu peux aussi proposer une toute autre piste.",
      opening:
        "J’aimerais aider à construire Orée. Ce qui m’a fait réfléchir, c’est " +
        a?.topic +
        ".",
    },
  ];
  const job = jobs[selected[3]];
  let pic,
    heading,
    body,
    role,
    dark = false,
    choice = -1;
  switch (step) {
    case 0:
      pic = 4;
      role = "Dans l’atelier de Marc · 3 min";
      heading = "« Je commence <em>par quoi ?</em> »";
      body =
        "<p>Tu es Camille. Ton ami Marc a offert dix oiseaux sculptés dans du bois de poirier. Il aimerait vendre celui qu’il vient de finir. Mais les photos, les factures, les colis…</p><p><strong>Qu’est-ce que tu lui dis ?</strong></p>" +
        question(first);
      choice = 0;
      break;
    case 1:
      pic = a.img;
      role = "Camille · L’Éclaireuse";
      heading = a.title;
      dark = true;
      body =
        "<p>" +
        a.line +
        '</p><p>Tu lui parles d’Orée, une idée de place de marché où des artistes et des artisans pourraient partager une partie du travail autour des ventes.</p><p class="minor">' +
        a.deal +
        '</p><div class="pair">' +
        next("Imaginer sa première vente") +
        detail("cost", "Le calcul des 85 €") +
        "</div>";
      break;
    case 2:
      pic = 0;
      role = "Julien · L’Écho";
      heading = "Une place dans <em>la lettre du dimanche.</em>";
      body =
        "<p>Marc donne son accord. " +
        [
          "Une seule pièce est à vendre.",
          "Il choisit une photo de ses mains au travail.",
          "Il fixe le prix à 85 €, hors livraison.",
        ][selected[0]] +
        " Julien veut faire découvrir l’oiseau aux lecteurs de sa lettre. Il te demande comment commencer.</p>" +
        question(letters) +
        '<p class="minor">Julien précise qu’il pourrait toucher une part de la commission d’Orée en cas de vente.</p>';
      choice = 1;
      break;
    case 3:
      pic = b.img;
      role = "Dimanche matin · Chez Claire";
      heading = b.thought;
      body =
        "<p>" +
        b.line +
        '</p><p>Son père observe les oiseaux chaque matin. Claire décide d’acheter celui de Marc. <strong>Son anniversaire est demain.</strong> Le colis arriverait jeudi.</p><p class="minor">Claire habite à quarante minutes de l’atelier. Que lui proposes-tu ?</p>' +
        question(routes);
      choice = 2;
      break;
    case 4:
      pic = r.img;
      role = "Le choix de Claire";
      heading = r.title;
      dark = true;
      body =
        "<p>" +
        r.line +
        "</p><blockquote>" +
        r.cost +
        "</blockquote>" +
        next("Retrouver le père de Claire");
      break;
    case 5:
      pic = 6;
      role = r.when;
      heading = "« Qui a fait <em>cet oiseau ?</em> »";
      body =
        "<p>« Il s’appelle Marc », lui dit Claire. " +
        b.callback +
        '</p><p class="minor">Le soir, Marc t’envoie un message.</p><blockquote>« C’est la première fois que quelqu’un que je ne connais pas achète un truc que j’ai fait. »</blockquote>' +
        next("Revenir sur tes choix");
      break;
    case 6:
      pic = 7;
      dark = true;
      role = "Jérémy · Fondateur d’Orée";
      heading = "Marc a sculpté l’oiseau. <em>Et le reste ?</em>";
      body =
        '<div class="ledger"><p>' +
        a.trace +
        "</p><p>En lisant ta phrase sur " +
        b.subject +
        ", Claire a pensé à son père.</p><p>" +
        r.result +
        "</p></div><p>J’ai imaginé Orée pour qu’on puisse partager ce travail. Et aujourd’hui, je porte le projet seul. Qu’est-ce qu’on pourrait faire ensemble ?</p>" +
        question(jobs);
      choice = 3;
      break;
    case 7:
      pic = [r.img, 1, 7][selected[3]];
      role = "À toi · Un premier échange avec Jérémy";
      heading = [
        "On essaie <em>ton idée ?</em>",
        "Et dans <em>ton atelier ?</em>",
        "Sur quoi <em>on se lance ?</em>",
      ][selected[3]];
      body =
        '<label for="draft">' +
        job.q +
        '</label><textarea id="draft" rows="4" spellcheck="true" placeholder="Écris ici si tu veux…"></textarea><div class="pair"><button class="action" id="keep">Copier mon texte</button><a href="https://tally.so/r/q4eVx7" class="plain" target="_blank" rel="noopener noreferrer">Écrire à Jérémy</a></div><p class="minor" id="alert" role="status">Pour partager ton texte, copie-le puis colle-le dans « Ton message » sur le formulaire qui s’ouvre. Tu choisis de l’envoyer. Rien ne part d’ici.</p><div class="pair"><button class="plain" id="restart">Rejouer l’histoire</button><a class="plain" href="https://construire-oree.litique.net/projet/" target="_blank" rel="noopener noreferrer">Découvrir le projet</a></div>';
      break;
  }
  document.body.classList.toggle("dark", dark);
  document.querySelector("meta[name=theme-color]").content = dark
    ? "#1b2e25"
    : "#f4ece0";
  art.dataset.picture = pic;
  art.setAttribute("aria-label", descriptions[pic]);
  work.className = step >= 6 ? "end" : "";
  work.innerHTML =
    '<div class="label">' +
    role +
    '</div><h1 tabindex="-1">' +
    heading +
    "</h1>" +
    body;
  $("#count").textContent = String(step + 1).padStart(2, "0") + " / 08";
  $("#track span").style.width = ((step + 1) / 8) * 100 + "%";
  $("#back").style.visibility = step ? "visible" : "hidden";
  for (const item of work.querySelectorAll("[data-answer]"))
    item.onclick = () => {
      const answer = Number(item.dataset.answer);
      if (selected[choice] !== answer) {
        selected[choice] = answer;
        selected.fill(null, choice + 1);
      }
      show(step + 1);
    };
  work
    .querySelectorAll("[data-next]")
    .forEach((x) => (x.onclick = () => show(step + 1)));
  work
    .querySelectorAll("[data-detail]")
    .forEach((x) => (x.onclick = () => info(x.dataset.detail)));
  const tx = $("#draft");
  if (tx) {
    tx.value = drafts.get(k()) ?? "Bonjour Jérémy, " + job.opening + " ";
    tx.oninput = () => {
      drafts.set(k(), tx.value);
      $("#alert").textContent =
        "Brouillon dans cet onglet uniquement. Copie-le avant de fermer ou de recharger la page.";
    };
    $("#restart").onclick = () => {
      selected.fill(null);
      show(0);
    };
    $("#keep").onclick = async () => {
      if (!tx.value.trim()) {
        tx.focus();
        return;
      }
      let ok = false;
      try {
        await navigator.clipboard.writeText(tx.value);
        ok = true;
      } catch {
        tx.select();
        try {
          ok = document.execCommand("copy");
        } catch {}
      }
      if (tx.isConnected)
        $("#alert").textContent = ok
          ? "Texte copié. Ouvre « Écrire à Jérémy » puis colle-le dans « Ton message ». Rien n’a été envoyé."
          : "Sélectionne le texte pour le copier, puis colle-le dans le formulaire « Écrire à Jérémy ».";
    };
  }
  void work.offsetWidth;
  work.classList.add("enter");
  if (started) $("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function info(kind) {
  const calc = kind === "cost";
  $("#modalHeading").textContent = calc
    ? "Où vont les 85 € ?"
    : "Dans l’atelier de Marc";
  $("#details").innerHTML = calc
    ? '<p>Imaginons une vente à <strong>85 €</strong> hors livraison. Marc recevrait <strong>75 €</strong> avant ses propres frais. Il garderait la main sur le prix et préparerait le colis.</p><p>Orée aurait <strong>10 €</strong> pour couvrir, entre autres, le paiement et le suivi de la commande. Comment financer aussi la préparation de la fiche, le travail de Camille et celui de Julien ?</p><p class="minor">C’est un exemple fictif. Aucun tarif n’est fixé.</p>'
    : '<p>Tu incarnes Camille. Choisis tes mots, puis observe ce qu’ils changent pour Marc et Claire. Tu peux revenir en arrière et essayer une autre réponse.</p><p>Orée est un projet de place de marché pour l’art et l’artisanat, avec l’ambition de devenir une coopérative. La boutique reste à construire.</p><p>Les personnages, la vente et les prix sont fictifs. Illustrations générées par IA. Ambiance sonore originale. <a href="https://construire-oree.litique.net/atelier-941a77bc79e23cb568/licences.txt" target="_blank" rel="noopener noreferrer">Licences des polices</a>.</p><p class="minor">Tes choix et tes brouillons restent en mémoire dans cet onglet. Ils disparaissent quand tu le recharges ou le fermes. Le lien de contact ouvre le formulaire externe d’Orée sans y transférer de texte.</p><p><a href="https://construire-oree.litique.net/projet/" target="_blank" rel="noopener noreferrer">Lire le projet</a></p>';
  dialog.showModal();
  dialog.scrollTop = 0;
}
$("#back").onclick = () => show(step - 1);
$("#about").onclick = () => info("about");
$("#close").onclick = () => dialog.close();
function audioState() {
  const on = !music.paused;
  $("#sound").setAttribute("aria-pressed", String(on));
  $("#sound").setAttribute(
    "aria-label",
    on ? "Couper le son" : "Activer l’ambiance sonore",
  );
  $("#audioText").textContent = on ? "Couper le son" : "Activer le son";
}
$("#sound").onclick = async () => {
  if (!music.paused) music.pause();
  else
    try {
      await music.play();
    } catch {
      $("#audioText").textContent = "Son indisponible";
    }
};
music.onplay = music.onpause = audioState;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) music.pause();
});
document.addEventListener("keydown", (e) => {
  if (
    dialog.open ||
    e.target.matches("textarea") ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.repeat
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "arrowleft" && step > 0) show(step - 1);
  else if (key === "arrowright") work.querySelector("[data-next]")?.click();
  else if (["a", "b", "c"].includes(key))
    work.querySelectorAll("[data-answer]")["abc".indexOf(key)]?.click();
});
window.addEventListener("pagehide", () => music.pause());
let started = false;
show(0);
started = true;
