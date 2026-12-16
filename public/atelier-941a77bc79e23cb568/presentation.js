"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  panels = all(".frame"),
  modal = $("#modal");
let page = 0,
  job = 0;
const two = (n) => String(n).padStart(2, "0");

const prompts = {
  cam: [
    "<strong>Marc</strong> · « D’accord pour une photo. Tu me la montres avant de la publier ? »",
    "<strong>Marc</strong> · « Si ça plaît et qu’on m’en commande dix, je fais comment ? Je tiens à mes dimanches. »",
  ],
  buyer: [
    "<strong>Oui.</strong> Marc vend cet original, sculpté à la main dans du poirier. Il mesure 11 cm du bec à la queue. Les photos montrent la pièce que Claire recevrait.",
    "<strong>91 € dans cet exemple.</strong> L’oiseau coûte 85 € et la livraison 6 €. Claire verrait le total et le délai prévu avant de confirmer.",
    "<strong>Claire pourrait écrire à Orée.</strong> Une personne suivrait son dossier avec Marc. Pour cette pièce unique, impossible de promettre un remplacement à l’identique.",
  ],
  hold: [
    "<strong>Marc tient à son anonymat.</strong> Comment Camille peut-elle lui laisser le dernier mot sur sa présentation ?",
    "<strong>Claire est en train de payer.</strong> Une autre personne veut acheter le même oiseau. Quand faut-il le réserver ?",
    "<strong>Marc espère recevoir 75 €.</strong> Les 10 € qui restent peuvent-ils couvrir le paiement et l’accompagnement ?",
    "<strong>Le bec est cassé.</strong> Le cadeau est unique et l’anniversaire est demain. Que dire à Claire tout de suite ?",
  ],
};
const jobs = [
  [
    "Rencontre et accompagnement",
    "Les premiers mots de Camille",
    "Je joue Marc. Tu joues Camille. On essaie deux manières de proposer la rencontre, puis on inverse les rôles.",
    "Un dialogue court qui laisse à Marc le choix de dire oui, de refuser ou d’attendre.",
    "J’aimerais travailler avec toi sur la première rencontre. On pourrait essayer le dialogue de Marc et Camille ensemble.",
  ],
  [
    "Technique et expérience d’achat",
    "Une seule confirmation",
    "Je dessine ce que voit Claire. Tu traces ce que voit l’autre acheteur. La connexion de Claire se coupe pendant le paiement.",
    "Une chronologie des deux écrans et une règle pour ne confirmer qu’une vente.",
    "Le cas des deux acheteurs m’intéresse. J’aimerais qu’on dessine ce que chacun voit si le paiement de Claire reste en attente.",
  ],
  [
    "Économie et transparence",
    "Les 85 € de l’oiseau",
    "Je pose les coûts à couvrir. Tu joues Marc et tu demandes où va chaque euro. On marque les montants qu’on ignore encore.",
    "Un relevé de vente fictif, avec la part de Marc, celle d’Orée et les coûts à vérifier.",
    "Je voudrais qu’on prépare ensemble un relevé de vente que Marc puisse comprendre avant de s’engager.",
  ],
  [
    "Logistique et service après-vente",
    "Le premier message à Claire",
    "Je joue Claire, qui vient d’ouvrir son colis. Tu écris la première réponse. Ensemble, on choisit qui reprendra son dossier.",
    "Un message utilisable et une répartition claire des prochaines actions entre Marc et Orée.",
    "J’aimerais travailler sur le colis endommagé. On pourrait écrire ensemble la première réponse à Claire et la suite du suivi.",
  ],
];
function renderJob(n) {
  job = n;
  all("[data-role]").forEach((el, i) =>
    el.setAttribute("aria-pressed", String(i === n)),
  );
  const t = jobs[n];
  $("#job").innerHTML =
    '<div class="label">' +
    t[0] +
    "</div><h3>" +
    t[1] +
    '</h3><div class="desc"><p>' +
    t[2] +
    "</p><p><strong>Ce qu’on aurait à la fin</strong><br>" +
    t[3] +
    "</p></div>";
}
function pick(id, n) {
  if (id === "cam")
    $("#consequence").textContent =
      n === 0
        ? "Camille lui montre trois photos. Marc en retient une."
        : "Camille propose d’indiquer « Pièce unique, sans commande possible ».";
  if (id === "hold") renderJob(n);
  const section = $("#" + id);
  section
    .querySelectorAll("[data-pick]")
    .forEach((el, i) => el.setAttribute("aria-pressed", String(n === i)));
  section.querySelector(".reply").innerHTML = prompts[id][n];
  if (id === "cam" && page === 2)
    $("#nextText").textContent =
      n === 0 ? "Choisir une photo" : "Découvrir son choix";
}
function move(i) {
  page = Math.max(0, Math.min(panels.length - 1, i));
  const s = panels[page];
  if (modal.open) modal.close();
  document.body.className = s.classList.contains("night")
    ? "night"
    : s.classList.contains("snow")
      ? "snow"
      : "";
  panels.forEach((v, j) => {
    v.classList.toggle("here", j === page);
    v.setAttribute("aria-hidden", String(j !== page));
  });
  $("#prev").disabled = page === 0;
  $("#counter").textContent = two(page + 1) + " / " + two(panels.length);
  $("#nextText").textContent =
    page === 2 && $('#cam [data-pick="0"][aria-pressed=true]')
      ? "Choisir une photo"
      : s.dataset.next;
  $("#bar").style.width = ((page + 1) * 100) / panels.length + "%";
  window.scrollTo(0, 0);
}
function advance() {
  move(page === panels.length - 1 ? 0 : page + 1);
}
function popup(title, body) {
  $("#modalHeading").textContent = title;
  $("#inside").innerHTML = body;
  modal.showModal();
  modal.scrollTop = 0;
}
function contents() {
  popup(
    "Les dix scènes",
    '<div class="options">' +
      panels
        .map(
          (s, i) =>
            '<button data-go="' +
            i +
            '" ' +
            (i === page ? 'aria-current="page"' : "") +
            '><span class="k">' +
            two(i + 1) +
            "</span>" +
            s.dataset.label +
            "</button>",
        )
        .join("") +
      '</div><p class="aside">← → pour naviguer, F pour le plein écran et Échap pour fermer.</p>',
  );
  all("[data-go]").forEach((b) => (b.onclick = () => move(+b.dataset.go)));
}
function reveal() {
  popup(
    "Ce que Marc recevrait",
    '<p class="label">Hypothèse de calcul · Pièce originale</p><p>Imaginons une commission de 10 € sur une vente à 85 €, hors livraison.</p><div class="amounts"><div><small>Prix de vente</small><strong>85 €</strong></div><div><small>Part d’Orée</small><strong>− 10 €</strong></div><div><small>Pour Marc</small><strong>75 €</strong></div></div><p>Marc recevrait 75 € avant ses dépenses et ses éventuelles charges. Si l’oiseau ne se vendait pas, Orée ne lui facturerait rien.</p><p>Sur ses 10 €, Orée devrait couvrir le paiement, le suivi et le travail de Camille et de Julien. Est-ce suffisant ?</p><p class="aside">Tous les montants illustrent le raisonnement. La commission, les coûts et le partage restent à étudier. Aucun tarif n’est fixé.</p>',
  );
}
const exercises = [
  [
    "Camille s’approche de l’établi. Marc lui dit « Tu comptes en faire quoi, de mes photos ? »",
    "Qu’est-ce qu’elle lui répond, en une phrase ?",
    "Camille — ",
  ],
  [
    "10 h 07. Claire appuie sur « Payer ». Sa connexion se coupe. Au même instant, une autre personne clique sur « Acheter ».",
    "Que lit l’autre personne à cet instant ? Écrivez son écran avant de décider de la règle.",
    "Sur son écran — ",
  ],
  [
    "« Si je le propose à 85 €, combien est-ce qu’il me restera, à moi ? » demande Marc.",
    "Essayez une réponse. Dans notre exemple, Orée prélèverait 10 €. Qu’est-ce que les 75 € restants doivent encore couvrir ?",
    "Pour Marc — ",
  ],
  [
    "« J’ai ouvert la boîte, le bec est cassé. L’anniversaire de mon père est demain. »",
    "Écrivez les deux premières phrases qu’Orée pourrait envoyer à Claire. À quoi peut-on vraiment s’engager ?",
    "Bonjour Claire, ",
  ],
];
const roughs = exercises.map((e) => e[2]),
  followups = exercises.map(() => "");
function memo() {
  const lines = [
    "ORÉE   /   Atelier de Marc",
    "Fiction de travail · Hypothèses à vérifier",
    "",
  ];
  for (const [i, t] of exercises.entries()) {
    const response = roughs[i].trim();
    if (
      i !== job &&
      !followups[i].trim() &&
      (!response || response === t[2].trim())
    )
      continue;
    lines.push(
      jobs[i][1],
      t[0],
      t[1],
      "",
      response && response !== t[2].trim() ? response : "Proposition à écrire.",
      "Prochaine étape — " + (followups[i].trim() || "À décider."),
      "",
    );
  }
  lines.push(
    "Rejouer en solo",
    "https://construire-oree.litique.net/atelier-941a77bc79e23cb568/",
  );
  const url = URL.createObjectURL(
      new Blob(["\uFEFF", lines.join("\n")], {
        type: "text/plain;charset=utf-8",
      }),
    ),
    link = document.createElement("a");
  link.href = url;
  link.download = "Oree-notre-atelier.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function workshop() {
  const i = job,
    t = exercises[i];
  popup(
    jobs[i][1],
    '<p class="label">Premier essai à deux</p><p class="notesquote">' +
      t[0] +
      "</p><p>" +
      t[1] +
      '</p><textarea id="rough" aria-label="Notre première proposition"></textarea><label class="followlabel" for="followup">Quelle suite donner à notre essai ?</label><input id="followup" placeholder="Une action, une personne, une date…" maxlength="300"><div class="downloadrow"><button id="save" class="forward">Télécharger nos essais</button><button class="linkbtn" id="keep">Copier cet essai</button></div><span id="copied" role="status"></span><p class="aside">Le fichier texte réunit vos essais et les prochaines étapes. Fermer ou recharger cet onglet efface les brouillons. Aucun envoi.</p>',
  );
  $("#save").onclick = memo;
  $("#followup").value = followups[i];
  $("#followup").oninput = (e) => {
    followups[i] = e.target.value;
  };
  const f = $("#rough");
  f.value = roughs[i];
  f.oninput = () => {
    roughs[i] = f.value;
    $("#copied").textContent = "";
  };
  $("#keep").onclick = async () => {
    const out = $("#copied");
    f.select();
    let ok = false;
    try {
      await navigator.clipboard.writeText(f.value);
      ok = true;
    } catch {
      try {
        ok = document.execCommand("copy");
      } catch {}
    }
    out.textContent = ok
      ? "Texte copié."
      : "Sélectionne le texte puis copie-le.";
  };
}
$("#tryit").onclick = workshop;
function draft() {
  popup(
    "Un début de conversation",
    '<p>Tu peux le dire directement à Jérémy ou l’adapter ici.</p><textarea id="draft" aria-label="Message à adapter"></textarea><button class="forward" id="copyit">Copier le texte</button> <a class="plainform" href="https://tally.so/r/q4eVx7" target="_blank" rel="noopener noreferrer">Ouvrir le formulaire</a><span id="notice" role="status"></span><p class="aside">Colle le texte dans « Ton message » si tu souhaites l’envoyer. Fermer cette fenêtre efface ce brouillon.</p>',
  );
  $("#draft").value =
    "Salut Jérémy, " + jobs[job][4] + " Est-ce qu’on se prend une demi-heure ?";
  $("#copyit").onclick = async () => {
    const field = $("#draft");
    field.select();
    let ok = false;
    try {
      await navigator.clipboard.writeText(field.value);
      ok = true;
    } catch {
      try {
        ok = document.execCommand("copy");
      } catch {}
    }
    $("#notice").textContent = ok
      ? "Texte copié."
      : "Sélectionne le texte puis copie-le.";
  };
}
async function makeFull() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else await document.documentElement.requestFullscreen();
  } catch {
    popup(
      "Plein écran",
      "<p>Ton navigateur bloque le plein écran dans cette fenêtre. Tu peux ouvrir le fichier dans Chrome ou Edge, puis appuyer sur F11.</p>",
    );
  }
}
function about() {
  popup(
    "À propos de cette histoire",
    '<p>Orée est un projet de place de marché pour l’art et l’artisanat d’art. Le journal de construction est public. Il n’existe encore ni boutique ouverte, ni ventes via Orée.</p><p>Marc, Camille, Julien et Claire sont des personnages de conception. Les scènes, les dialogues et les prix sont fictifs. Les illustrations ont été générées par IA pour ce récit.</p><p>Les choix et les textes restent dans cet onglet. Le groupe peut télécharger ses essais avant de partir.</p><div class="aside">Documents publics à consulter en ligne<br><a href="https://construire-oree.litique.net/projet/" target="_blank" rel="noopener noreferrer">Le projet</a> · <a href="https://construire-oree.litique.net/ecosysteme/" target="_blank" rel="noopener noreferrer">Les quatre portraits</a> · <a href="https://construire-oree.litique.net/fondations/" target="_blank" rel="noopener noreferrer">Les fondations</a> · <a href="https://construire-oree.litique.net/avancement/" target="_blank" rel="noopener noreferrer">L’avancement</a><p>Le Sceau et l’identité visuelle appartiennent à Orée. Fraunces, Hanken Grotesk et JetBrains Mono sont intégrées sous <a href="../licences.txt" target="_blank" rel="noopener noreferrer">licence SIL OFL 1.1</a>.</p></div>',
  );
}
Object.keys(prompts).forEach((id) =>
  all("#" + id + " button").forEach((b, i) => (b.onclick = () => pick(id, i))),
);
all("[data-role]").forEach(
  (b) => (b.onclick = () => renderJob(+b.dataset.role)),
);
renderJob(0);
$("#home").onclick = () => move(0);
$("#prev").onclick = () => move(page - 1);
$("#next").onclick = advance;
$("#contents").onclick = contents;
$("#full").onclick = makeFull;
$("#about").onclick = about;
$("#breakdown").onclick = reveal;
$("#ready").onclick = draft;
$("#returnjob").onclick = () => move(8);
$("#dismiss").onclick = () => modal.close();
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  }
});
modal.onclose = () => {
  $("#inside").replaceChildren();
};
document.addEventListener("fullscreenchange", () =>
  $("#full").setAttribute(
    "aria-label",
    document.fullscreenElement ? "Quitter le plein écran" : "Plein écran",
  ),
);
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || modal.open) return;
  const k = e.key.toLowerCase();
  if (
    k === "arrowright" ||
    k === "pagedown" ||
    (k === " " && !e.target.closest("button"))
  ) {
    e.preventDefault();
    advance();
  } else if (k === "arrowleft" || k === "pageup") {
    e.preventDefault();
    move(page - 1);
  } else if (k === "home") {
    e.preventDefault();
    move(0);
  } else if (k === "end") {
    e.preventDefault();
    move(9);
  } else if (k === "f") makeFull();
  else if (k === "s") contents();
  else if ("abcd".includes(k) && k.length === 1) {
    const b = panels[page].querySelectorAll("[data-pick]")["abcd".indexOf(k)];
    if (b) b.click();
  } else if (page === 8 && /^[1-4]$/.test(k)) renderJob(Number(k) - 1);
});
panels.forEach((s, i) => {
  const head = document.createElement("div");
  head.className = "smbrand";
  head.innerHTML =
    '<span class="brand">' +
    $("#home").innerHTML +
    '</span><span class="stamp">Scénario fictif &nbsp;·&nbsp; ' +
    two(i + 1) +
    " / 10</span>";
  s.prepend(head);
  const foot = document.createElement("div");
  foot.className = "sceneBreak";
  foot.textContent =
    i === 9
      ? "Construire Orée  ·  construire-oree.litique.net  ·  Illustrations générées par IA"
      : "Orée  /  Projet en conception";
  s.append(foot);
});
let prior, printJob;
window.addEventListener("beforeprint", () => {
  printJob = job;
  prior = [...Object.keys(prompts)].map((key) => [
    $("#" + key + " .reply").innerHTML,
    all("#" + key + " button").map((t) => t.getAttribute("aria-pressed")),
  ]);
  pick("cam", 1);
  pick("buyer", 0);
  pick("hold", printJob);
  $("#brief .printaddition").textContent =
    exercises[job][0] + " " + exercises[job][1];
  panels.forEach((s) => s.removeAttribute("aria-hidden"));
});
window.addEventListener("afterprint", () => {
  if (prior)
    Object.keys(prompts).forEach((k, i) => {
      $("#" + k + " .reply").innerHTML = prior[i][0];
      all("#" + k + " button").forEach((t, j) =>
        t.setAttribute("aria-pressed", prior[i][1][j] || "false"),
      );
    });
  if (prior) {
    $("#consequence").textContent =
      prior[0][1][0] === "true"
        ? "Camille lui montre trois photos. Marc en retient une."
        : prior[0][1][1] === "true"
          ? "Camille propose d’indiquer « Pièce unique, sans commande possible »."
          : "Camille présente Marc à l’équipe d’Orée.";
  }
  move(page);
});
move(0);
