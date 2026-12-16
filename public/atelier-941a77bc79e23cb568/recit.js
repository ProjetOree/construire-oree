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
  "Camille prend en photo l’oiseau posé sur l’établi.",
  "Marc remet à Claire un petit paquet ficelé à la porte de son atelier.",
  "Une carte ornée d’un oiseau repose près de son enveloppe.",
  "Le père de Claire regarde l’oiseau en bois près de ses jumelles.",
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
    trace: "Marc a choisi de montrer ses mains, sans montrer son visage.",
    topic: "le choix de ce qu’on montre de son travail",
    img: 1,
  },
  {
    say: "« Combien voudrais-tu toucher ? »",
    title: "« Si je touche <em>75 €</em>, je veux bien. »",
    line: "Sur une feuille, vous essayez un calcul. Pour 85 € hors livraison, Orée garderait 10 € et Marc recevrait 75 €, avant ses propres frais.",
    deal: "Marc veut savoir ce que ces 10 € paieraient. Ça tombe bien, toi aussi.",
    trace:
      "Tu as fait les comptes avec Marc. Reste à vérifier si les 10 € suffiront.",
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
    say: "Voir si Claire peut passer à l’atelier.",
    title: "« À dix-huit heures, <em>si je pars plus tôt.</em> »",
    line: "Marc aimerait rencontrer Claire. Mais finir plus tôt, ça veut dire rattraper une heure mardi. Claire peut aussi passer à dix-neuf heures.",
    img: 9,
    when: "Lundi soir · L’anniversaire",
    variants: [
      {
        say: "Garder dix-huit heures pour avoir le temps de discuter.",
        payoff:
          "Marc a montré à Claire la chute de poirier dans laquelle il a taillé l’oiseau. Le soir, elle tend le paquet à son père.",
        result:
          "Claire a visité l’atelier. Marc doit rattraper une heure de travail.",
        topic: "les visites à l’atelier",
        exercise:
          "Marc a envie de faire découvrir son travail. Comment pourrait-il accueillir Claire sans empiéter sur sa semaine ?",
        name: "Organiser les visites.",
      },
      {
        say: "Passer à dix-neuf heures, après sa journée.",
        payoff:
          "À dix-neuf heures, ils ont eu cinq minutes pour se dire bonjour. En ouvrant le paquet, le père de Claire découvre un copeau de poirier glissé sous l’oiseau.",
        result: "Marc a gardé ses horaires. Il a eu cinq minutes avec Claire.",
        topic: "les retraits à l’atelier",
        exercise:
          "Marc ne peut pas toujours se rendre disponible. Quelle règle proposerais-tu pour les prochains retraits ?",
        name: "Imaginer le prochain retrait.",
      },
    ],
  },
  {
    say: "Préparer une carte à offrir en attendant le colis.",
    title: "Le premier cadeau <em>tient dans une enveloppe.</em>",
    line: "Avec l’accord de Marc, tu prépares une carte que Claire pourra imprimer. Elle aimerait donner un indice à son père. Lequel choisis-tu ?",
    img: 10,
    when: "Jeudi · Le colis est arrivé",
    variants: [
      {
        say: "« Un oiseau arrive jeudi. Tu lui gardes une place ? »",
        payoff:
          "Dès lundi, son père a poussé ses jumelles pour lui faire une place. Ce matin, Claire lui apporte enfin la boîte.",
        result: "Avec ta carte, l’attente est devenue une partie du cadeau.",
        topic: "la carte à offrir",
        exercise:
          "Quel mot écrirais-tu pour annoncer un cadeau qui arrivera après la fête ?",
        name: "Écrire une autre carte.",
      },
      {
        say: "« Il a poussé sur un arbre avant d’avoir des ailes. »",
        payoff:
          "Depuis lundi, son père cherche la réponse à la devinette. En ouvrant la boîte, il rit. « Un poirier ! J’étais parti sur un nid. »",
        result:
          "Tu as imaginé une devinette. Marc a pu garder son jour d’envoi.",
        topic: "les histoires qui accompagnent un cadeau",
        exercise:
          "Comment raconter l’origine d’une pièce sans demander à chaque artisan de devenir rédacteur ?",
        name: "Imaginer le mot joint au colis.",
      },
    ],
  },
];
let step = 0;
const selected = [null, null, null, null, null],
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
  const turn = r?.variants[selected[3]];
  const jobs = [
    {
      say: turn?.name,
      q: turn?.exercise,
      opening:
        "J’aimerais qu’on réfléchisse ensemble à une solution pour " +
        turn?.topic +
        ".",
    },
    {
      say: "Raconter ce que je vis en créant.",
      q: "À quel moment t’es-tu reconnu dans cette histoire ? Raconte une situation qui t’est arrivée.",
      opening:
        "Je crée aussi. L’histoire de Marc m’a rappelé une situation que j’ai vécue.",
    },
    {
      say: "Proposer un coup de main.",
      q: "Quel premier geste pourrais-tu faire avec Jérémy ? Une idée suffit.",
      opening:
        "J’aimerais aider à construire Orée. Ce qui m’a fait réfléchir, c’est " +
        a?.topic +
        ".",
    },
  ];
  const job = jobs[selected[4]];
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
        "<p>Tu es Camille. Ton ami Marc a déjà offert dix oiseaux en bois. Cette fois, il aimerait en vendre un. Il compte sur ses doigts. « Les photos, les factures, les colis… »</p><p><strong>Qu’est-ce que tu lui dis ?</strong></p>" +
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
        '</p><p>Tu lui parles d’Orée, un projet de place de marché pour l’art et l’artisanat. Marc garderait la main sur le prix et les photos. L’équipe l’aiderait à présenter sa pièce et suivrait le paiement et la commande.</p><p class="minor">' +
        a.deal +
        '</p><div class="pair">' +
        next("Imaginer sa première vente") +
        detail("cost", "Où iraient les 85 € ?") +
        "</div>";
      break;
    case 2:
      pic = 8;
      role = "Julien · L’Écho";
      heading = "« Je leur raconte <em>quoi, moi ?</em> »";
      body =
        "<p>Marc valide la présentation de l’oiseau. " +
        [
          "La fiche précise « Pièce unique, pas de commande. »",
          "Il choisit la photo de ses mains. Son visage reste hors champ.",
          "Il fixe son prix à 85 €, hors livraison.",
        ][selected[0]] +
        " Julien a choisi l’oiseau pour sa lettre du dimanche. Il te demande une première phrase.</p>" +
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
        '</p><p>Son père guette les oiseaux chaque matin. Claire lui achète celui de Marc. <strong>Il fête son anniversaire demain.</strong> Le colis arrivera jeudi.</p><p class="minor">Claire habite à quarante minutes de l’atelier. Que lui proposes-tu ?</p>' +
        question(routes);
      choice = 2;
      break;
    case 4:
      pic = r.img;
      role =
        selected[2] === 0
          ? "Lundi · Donner rendez-vous"
          : "Lundi · Le mot de Claire";
      heading = r.title;
      dark = true;
      body = "<p>" + r.line + "</p>" + question(r.variants);
      choice = 3;
      break;
    case 5:
      pic = selected[1] === 1 ? 11 : 6;
      role = r.when;
      heading = "« Qui a fait <em>cet oiseau ?</em> »";
      body =
        "<p>" +
        turn.payoff +
        "</p><p>« Il s’appelle Marc », lui dit Claire. " +
        b.callback +
        '</p><p class="minor">Le soir, Marc t’envoie un message.</p><blockquote>« C’est la première fois que quelqu’un que je ne connais pas achète un truc que j’ai fait. »</blockquote>' +
        next("Qui a rendu cette vente possible ?");
      break;
    case 6:
      pic = 1;
      dark = true;
      role = "Jérémy · Fondateur d’Orée";
      heading = "Marc a sculpté l’oiseau. <em>Et le reste ?</em>";
      body =
        '<div class="ledger"><p>' +
        a.trace +
        "</p><p>En lisant ta phrase sur " +
        b.subject +
        ", Claire a pensé à son père.</p><p>" +
        turn.result +
        "</p></div><p>J’ai imaginé Orée pour qu’on puisse partager ce travail. Et aujourd’hui, je porte le projet seul. Qu’est-ce qu’on pourrait faire ensemble ?</p>" +
        question(jobs);
      choice = 4;
      break;
    case 7:
      pic = [r.img, 4, 8][selected[4]];
      role = "À toi · Un premier échange avec Jérémy";
      heading = [
        "On essaie <em>ton idée ?</em>",
        "Et dans <em>ton atelier ?</em>",
        "Sur quoi <em>on se lance ?</em>",
      ][selected[4]];
      body =
        '<label for="draft">' +
        job.q +
        '</label><textarea id="draft" rows="4" spellcheck="true" placeholder="Écris ici si tu veux…"></textarea><div class="pair"><button class="action" id="keep">Copier et ouvrir le formulaire</button><a href="https://tally.so/r/q4eVx7" class="plain" target="_blank" rel="noopener noreferrer" id="contact">Formulaire seul</a></div><p class="minor" id="alert" role="status">Colle ton texte dans « Ton message » sur le formulaire d’Orée. Tu décides de l’envoyer ou non.</p><div class="pair"><button class="plain" id="restart">Rejouer l’histoire</button><a class="plain" href="https://construire-oree.litique.net/projet/" target="_blank" rel="noopener noreferrer">Découvrir le projet</a></div>';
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
  for (const item of work.querySelectorAll("[data-answer]")) {
    item.setAttribute(
      "aria-pressed",
      String(selected[choice] === Number(item.dataset.answer)),
    );
    item.onclick = () => {
      const answer = Number(item.dataset.answer);
      if (selected[choice] !== answer) {
        selected[choice] = answer;
        selected.fill(null, choice + 1);
      }
      show(step + 1);
    };
  }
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
        "Ton texte reste ici. Une fois copié, colle-le dans « Ton message » sur le formulaire.";
    };
    $("#restart").onclick = () => {
      selected.fill(null);
      drafts.clear();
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
      if (!tx.isConnected) return;
      if (ok) {
        $("#alert").textContent =
          "Texte copié. Colle-le dans « Ton message ». Si aucun onglet ne s’ouvre, utilise « Formulaire seul ».";
        $("#contact").click();
      } else {
        tx.focus();
        tx.select();
        $("#alert").textContent =
          "Copie le texte sélectionné, puis ouvre « Formulaire seul » pour le coller.";
      }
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
    ? '<p><strong>Un oiseau en poirier · Pièce unique</strong></p><dl class="ticket"><dt>Prix hors livraison</dt><dd>85 €</dd><dt>Commission envisagée</dt><dd>− 10 €</dd><dt>Reversé à Marc</dt><dd>75 €</dd></dl><p>Marc doit encore couvrir ses propres frais et son temps de travail.</p><p>Orée aurait <strong>10 €</strong> pour couvrir, entre autres, le paiement et le suivi de la commande. Comment financer aussi la préparation de la fiche, le travail de Camille et celui de Julien ?</p><p class="minor">C’est un exemple fictif. Aucun tarif n’est fixé.</p>'
    : '<p>Tu incarnes Camille. Choisis tes mots, puis observe ce qu’ils changent pour Marc et Claire. Tu peux revenir en arrière et essayer une autre réponse.</p><p>Orée est un projet de place de marché pour l’art et l’artisanat, avec l’ambition de devenir une coopérative. La boutique reste à construire.</p><p>Les personnages, la vente et les prix sont fictifs. Illustrations générées par IA. Ambiance sonore originale. <a href="https://construire-oree.litique.net/atelier-941a77bc79e23cb568/licences.txt" target="_blank" rel="noopener noreferrer">Licences des polices</a>.</p><p class="minor">Tes choix et tes brouillons restent en mémoire dans cet onglet. Ils disparaissent quand tu recommences le récit, recharges cet onglet ou le fermes. Le lien de contact ouvre le formulaire externe d’Orée sans y transférer de texte.</p><p><a href="https://construire-oree.litique.net/projet/" target="_blank" rel="noopener noreferrer">Lire le projet</a></p>';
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
