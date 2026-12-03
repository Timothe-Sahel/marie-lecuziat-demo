// Données des livres — reprises du site actuel (marie-lecuziat.com/mes-livres)
const BOOKS = [
  {
    id: "balise-rouge", type: "Roman", title: "La Balise rouge", img: "img/balise-rouge.jpg", extra: "img/balise-rouge-2.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/products/le-livre-la-balise-rouge", illus: "Jeanne Gauthier", date: "Décembre 2026", age: "Dès 7 ans · 104 pages", color: "var(--sea)", isNew: true,
    hook: "Joséphine a grandi. Cette année, son petit cousin Arthur l’accompagne pour des vacances en bord de mer…",
    story: [
      "Dans ce roman illustré, Joséphine a grandi. 11 ans, l’âge qui commence à bousculer les regards que l’on porte sur les adultes et sa vie d’enfant que l’on quitte doucement.",
      "Cette année, son petit cousin Arthur l’accompagne pour des vacances en bord de mer. Entre les plaisirs de l’été, les habitudes retrouvées et la joie d’être ensemble, les deux cousins savourent ces précieux moments auprès de leur grand-père.",
      "Mais la mer n’a pas fini de leur réserver des surprises… Et voilà Joséphine et Arthur entraînés dans une aventure qu’ils ne sont pas près d’oublier !",
      "Une histoire de complicité, qui invite les jeunes lecteurs à larguer les amarres, à se laisser porter par les aventures du grand large et par ce qu’elles enseignent !"
    ]
  },
  {
    id: "bonjour-la-mer", type: "Album", title: "Bonjour, la mer !", img: "img/bonjour-la-mer.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Avril 2026", age: "De 0 à 2 ans", color: "var(--sun)", isNew: true,
    hook: "Des petits pas dans le sable… Une histoire comme un câlin pour les tout-petits.",
    story: [
      "Un album illustré pour les tout-petits de 0 à 2 ans.",
      "Des petits pas dans le sable… Petit Antoine est sur la plage, de grandes mains veillent sur lui, tout en lui laissant la liberté d’explorer là où le mènent ses petites jambes potelées !",
      "Une histoire comme un câlin pour mettre des mots sur les premières explorations des tout-petits, s’émerveiller avec eux de la beauté des bords de mer… et de la nature qui parfois nous joue des tours !"
    ]
  },
  {
    id: "iroquoises", type: "BD", title: "En terres iroquoises !", img: "img/iroquoises.jpg", extra: "img/iroquoises-2.jpg",
    publisher: "Éditions Milan – collection Les Aventureurs", publisherUrl: "https://www.editionsmilan.com/", illus: "Maxime Belloche", illusLabel: "Dessin et couleurs", coauthor: "François Cossart", date: "Juin 2025", age: "Dès 7 ans · 56 pages", color: "var(--leaf)",
    hook: "1635, port de Tadoussac : les premiers pas de Melchior et de son père dans le Nouveau Monde.",
    story: [
      "Suivez les premiers pas de Melchior et de son père Étienne dans le Nouveau Monde, et leur rencontre avec les Iroquois et les autres peuples natifs du Canada ! Une histoire sur les rives du Saint-Laurent.",
      "En 1635, dans le port de Tadoussac au Canada, Melchior et son père Étienne débarquent du Renard Noir. Engagés dans une expédition aux côtés du cruel comte de Monségur, ils n’ont qu’une chose en tête : découvrir ce Nouveau Monde riche de promesses.",
      "Mais alors qu’ils ont établi le campement, Melchior s’aventure seul, trop loin, et chute dans une cascade… Heureusement, le jeune Iroquois Wakiza, qui pêchait en contrebas, décide de le sauver. Étienne, fou d’inquiétude face à la disparition de son fils, se lance à sa poursuite contre l’avis du comte…"
    ]
  },
  {
    id: "abel-mandarine", type: "Album", title: "Abel et Mandarine", img: "img/abel-mandarine.jpg", extra: "img/abel-mandarine-2.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Avril 2024", color: "var(--pink)",
    hook: "Abel aime dessiner des fusées. Mandarine aime rêver en grand. Ensemble, ils foncent à vélo…",
    story: [
      "Abel aime les biscuits avec un goût de vanille, dessiner des fusées, la cabane du sentier côtier et tous les endroits où son vélo veut bien l’emmener !",
      "Mandarine aime écrire dans ses carnets, rêver en grand, foncer à vélo et le vieux châtaignier !",
      "Dans cet album, les deux enfants retrouvent avec joie leurs habitudes tout en se laissant guider et surprendre par la nature.",
      "Abel et Mandarine, c’est aussi l’histoire d’une amitié, de celles qui enveloppent et construisent. Ce livre explore les joies de l’enfance libre dans une nature propice aux jeux, aux rêves et aux secrets."
    ]
  },
  {
    id: "ascension", type: "BD", title: "Une ascension explosive", img: "img/ascension.jpg", extra: "img/ascension-2.jpg",
    publisher: "Éditions Milan – collection Les Aventureurs", publisherUrl: "https://www.editionsmilan.com/", illus: "Léa German", illusLabel: "Dessin", date: "Septembre 2023", age: "Dès 7 ans · 56 pages", color: "var(--coral)",
    hook: "Mehdi et April grimpent l’Etna, puis partent seuls explorer le Stromboli de nuit…",
    story: [
      "En vacances en Italie avec leurs familles, les amis d’enfance Mehdi et April grimpent l’Etna avec un guide sicilien, Lino. Séduit par leur enthousiasme et surtout par la passion de Mehdi pour les volcans, Lino les invite ensuite sur l’île volcanique de Stromboli.",
      "Alors que les adultes profitent du village, April et Mehdi partent seuls de nuit explorer le volcan et son dangereux tunnel de lave…"
    ]
  },
  {
    id: "freres", type: "Album", title: "Frères", img: "img/freres.jpg", extra: "img/freres-2.jpg",
    publisher: "L’Étagère du bas", illus: "Hua Ling Xu", date: "Juin 2023", age: "Dès 5 ans · 32 pages", color: "var(--sea)",
    hook: "Arùn est brun comme le café. Rey est blond comme les blés. Arùn et Rey sont frères.",
    story: [
      "Arùn est brun comme le café. Rey est blond comme les blés. L’un est grand, l’autre est petit. Ils ne sont pas amis, ni simples copains, ils ne sont pas voisins, ni même cousins. Arùn et Rey sont frères.",
      "En apparence, tout les oppose, personne n’y croit. Mais alors, que signifie être frères ?"
    ]
  },
  {
    id: "un-printemps", type: "Roman", title: "Un printemps", img: "img/un-printemps.png",
    publisher: "Éditions Milan", illus: null, date: "Mars 2023", color: "var(--sun)",
    hook: "« Je m’appelle Angèle. J’ai treize ans. Ma sœur est morte il y a quatre mois, et je ne crois pas que je puisse m’en remettre. Voilà. »",
    story: [
      "« Je m’appelle Angèle. J’ai treize ans. Ma sœur est morte il y a quatre mois, et je ne crois pas que je puisse m’en remettre. Voilà. »",
      "Alors Angèle prend un agenda, et elle écrit. Un agenda, parce qu’il y a un prénom sur chaque page, une nouvelle personne à qui parler chaque jour. Et parce que le temps qui passe finit toujours par faire revenir le soleil.",
      "Un objet singulier pour un principe narratif original. Dans son agenda, la narratrice adresse chaque jour son « journal » au saint du jour, en le prenant parfois à partie, en réagissant à son nom, en créant une réelle interaction avec lui. C’est pourquoi le livre lui-même a la forme d’un agenda, et que le lecteur peut y suivre la narration au jour le jour, y compris les jours où Angèle… n’écrit pas.",
      "Au-delà de l’approche très sensible du deuil, il est fondamentalement question de quête de soi : qui est-on quand on perd ce par quoi l’on se définissait ?"
    ],
    storyLabel: "Le mot de l’éditeur"
  },
  {
    id: "chachou", type: "Album", title: "Capitaine Chachou !", img: "img/chachou.jpg", extra: "img/chachou-2.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/products/le-livre-capitaine-chachou", illus: "Jeanne Gauthier", date: "Mars 2023", age: "De 0 à 4 ans", color: "var(--sea)",
    hook: "Chachou, un petit garçon amoureux de la mer et de son voilier, qu’il ne lâche jamais.",
    story: [
      "Chachou, c’est lui, un petit garçon amoureux de la mer et de son voilier, qu’il ne lâche jamais. Un voilier comme un doudou qu’il emporte partout…",
      "Chachou, c’est aussi le pouvoir magique de l’imagination qui fait de chaque jour une aventure !",
      "Avec ce livre, le tout-petit retrouve des images réconfortantes de ce qu’il connaît : la main de sa maman, le rituel de l’installation sur la plage… D’autres pages l’invitent à saisir la puissance de son imagination, celle qui l’emmène naviguer « pour de vrai » sur son voilier, qui fait de sa maman un phare et du goéland qui l’observe, un ami…"
    ]
  },
  {
    id: "nils", type: "Roman", title: "Le secret de Nils", img: "img/nils.jpg",
    publisher: "Bayard – J’aime Lire n°549", illus: "Aurélie Grand", date: "Octobre 2022", color: "var(--sea)",
    hook: "Nils souffre d’énurésie. Honteux, il préfère le cacher…",
    story: ["Nils souffre d’énurésie. Honteux, il préfère le cacher… Mais ce secret finit par l’isoler de tous, même de Siméon, son meilleur ami.", "Nils va trouver le moyen et le courage de s’en libérer !"]
  },
  {
    id: "goeland", type: "Roman", title: "Le jour du goéland", img: "img/goeland.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Avril 2022", color: "var(--sea)",
    hook: "Joséphine, 10 ans, retrouve son grand-père dans sa maison des bords de mer… jusqu’à la tempête.",
    story: [
      "Dans ce roman illustré, Joséphine, 10 ans, nous raconte son bonheur de retrouver son grand-père dans sa maison des bords de mer. Lors d’une sortie en mer, à bord du vaillant Goéland, le bateau de pêche de son grand-père, une tempête va bousculer leur tranquillité. Et en une journée, Joséphine va grandir bien plus vite qu’elle ne l’aurait imaginé !",
      "Une histoire pleine de rebondissements et d’émotions pour parler de transmission, d’amour de la mer et de ces évènements qui nous font grandir."
    ],
    birth: [
      "Un été, pas si lointain, j’étais en mer avec mon père et nous nous sommes fait surprendre par une tempête. J’ai eu l’impression d’avoir 10 ans ce jour-là.",
      "J’avais aussi envie de raconter l’amour de la mer, transmis par mes deux grands-pères. Et comme l’un des deux est aussi celui de Jeanne, l’illustratrice, c’est ensemble que nous avons eu envie de créer ce livre…"
    ]
  },
  {
    id: "wesley", type: "Album", title: "Wesley et moi", img: "img/wesley.jpg",
    publisher: "Éditions Les 400 coups", publisherUrl: "https://www.editions400coups.com/", illus: "Baptiste Amsallem", illusLabel: "Illustrateur", date: "Avril 2022", color: "var(--coral)",
    hook: "« Wesley est arrivé dans ma vie le jour de mes sept ans. Il était encore mieux que dans mes rêves ! »",
    story: ["« Wesley est arrivé dans ma vie le jour de mes sept ans. Je m’en souviens comme si c’était hier. Il était encore mieux que dans mes rêves ! »", "Une histoire d’amitié et de liberté entre une petite fille et son vélo."],
    birth: [
      "Le vélo de mon enfance était le compagnon de mes plus belles aventures ! Nous avons même partagé des secrets ensemble… C’est bien sûr en pensant à lui que j’ai écrit ce texte.",
      "L’équipe des éditions Les 400 coups a été séduite par cette histoire empreinte de nostalgie. Chère May, MERCI.",
      "Quand Baptiste Amsallem m’a envoyé ses premières esquisses, j’avais l’impression de retrouver mon vélo ! Ses illustrations pétillantes et remplies d’émotions font de ce livre un bel hommage à l’enfance et sa liberté."
    ]
  },
  {
    id: "pommier", type: "Album", title: "Le petit pommier et Eugène", img: "img/pommier.jpg", wide: true,
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Novembre 2021", color: "var(--leaf)",
    hook: "« Il était une fois un petit pommier qui avait un adorable petit garçon répondant au doux prénom d’Eugène… »",
    story: ["« Il était une fois un petit pommier qui avait un adorable petit garçon répondant au doux prénom d’Eugène… »", "Ce livre, un peu particulier, est tout à la fois une histoire où la nature nous invite en amie, un livre où l’on parle de transmission, et un livre où l’on propose aux enfants de continuer à créer en ajoutant les couleurs de leur choix…"],
    birth: ["Ce livre est né d’une envie commune avec Jeanne Gauthier, l’illustratrice, de mettre à l’honneur ce lien si particulier que les enfants ont avec la nature."]
  },
  {
    id: "crabes", type: "Album", title: "L’île aux crabes", img: "img/crabes.jpg", wide: true,
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Juin 2021", color: "var(--sea)",
    hook: "« Là-bas, il existe un rocher qui abrite des secrets… »",
    story: ["« Là-bas, il existe un rocher qui abrite des secrets… »", "Un enfant nous entraîne dans l’exploration de son petit monde, à la découverte de son rocher, son refuge. Une promesse d’évasion qui sent bon les embruns et la liberté, dans laquelle il est aussi question de transmission entre les générations."],
    birth: ["Mon rocher existe pour de vrai. Il est depuis toujours un lieu refuge. J’ai eu envie de vous y emmener.", "Dans ses illustrations, avec une grande délicatesse, Jeanne vous partage aussi le sien…"]
  },
  {
    id: "rendez-vous", type: "Album", title: "Le rendez-vous", img: "img/rendez-vous.jpg",
    publisher: "Éditions Marguerette", publisherUrl: "https://www.marguerette.com/", illus: "Jeanne Gauthier", date: "Décembre 2020", color: "var(--pink)",
    hook: "Gus a invité Suzine chez lui. Le rendez-vous a lieu aujourd’hui !",
    story: [
      "Gus a envoyé une lettre à Suzine pour l’inviter chez lui. Suzine a dit oui, et le rendez-vous a lieu aujourd’hui ! Gus s’applique à tout préparer pour l’arrivée de son amie, mais emporté par un tourbillon d’émotions, il renverse le délicieux repas par terre…",
      "Quelle tristesse ! Heureusement que Suzine arrive pour lui remonter le moral. Tandis qu’ils passent tous deux un moment merveilleux, leurs amis ont bien envie eux aussi de faire partie de la fête…"
    ],
    birth: [
      "Au printemps 2020, alors en plein confinement, Jeanne et moi-même avions besoin de créer ! Chacun cherchait sa fenêtre d’évasion… C’est ainsi que Gus est devenu notre évidence au fil des saisons.",
      "Ce petit album souple est le premier né de la collection Les petits mondes de Gus, chez Marguerette. Son histoire ne serait pas complète sans nommer Louise, éditrice bienveillante, qui a été au début de cette belle aventure !"
    ]
  },
  {
    id: "emergences", type: "Nouvelles", title: "Émergences", img: "img/emergences.jpg",
    publisher: "La Charte des auteurs et illustrateurs jeunesse", illus: null, date: "Octobre 2020", color: "var(--sun)",
    hook: "Ma nouvelle, L’annonce : maladie, guérison et espoir.",
    story: ["Dans ma nouvelle, intitulée L’annonce, il est question de maladie, de guérison, et d’espoir.", "Doc, le médecin qui suit Mathilde depuis des mois, lui annonce la bonne nouvelle : elle est guérie ! Alors qu’elle ne s’y attendait pas, la toute jeune fille est bouleversée. Tout se mélange dans sa tête, les mois parcourus à se battre et ceux à venir…"],
    birth: ["Ce livre est un recueil de douze nouvelles, publié dans le cadre du concours Émergences, organisé par la Charte afin d’accompagner les autrices et auteurs de littérature jeunesse émergents sur la voie de la professionnalisation.", "Ma nouvelle L’annonce est à retrouver <a href=\"https://kdrive.infomaniak.com/app/share/118494/991ffb67-ab1b-49aa-8ede-a6dc390cadd7/preview/pdf/56122\" target=\"_blank\" rel=\"noopener\">ici</a> avec celles des onze autres lauréat·es : Émergences 2020, 12 auteur·rices pour la jeunesse."]
  },
  {
    id: "goutte", type: "Album", title: "Mais où vas-tu petite goutte ?", img: "img/dscf8744.jpg",
    publisher: "Éditions Cépages", publisherUrl: "https://www.editionscepages.fr/", illus: "Jeanne Gauthier", date: "Novembre 2020", color: "var(--sea)",
    hook: "C’est l’automne. Ploc ! Une goutte tombe dans le creux de la main de Nami…",
    story: ["C’est l’automne, la saison préférée de Nami pour les balades en forêt. Ploc ! Une goutte tombe dans le creux de sa main… Laquelle des deux emmènera l’autre au bout du chemin ?", "Une douce histoire qui nous renvoie au cycle de la vie."],
    birth: ["L’idée de cet album est née un jour d’automne où le soleil nous offrait une belle lumière, presque inattendue… Avec Jeanne Gauthier, l’illustratrice, nous avons travaillé main dans la main sur ce projet, des premiers mots aux premières esquisses, nous en avons partagé chaque étape.", "Merci à Bénédicte pour sa confiance renouvelée et la place faite à cet album dans les belles collections des éditions Cépages."]
  },
  {
    id: "houston", type: "Album", title: "Houston ne répond plus", img: "img/houston.jpg",
    publisher: "Éditions Cépages", publisherUrl: "https://www.editionscepages.fr/", illus: "Nina Bénéteau", date: "Octobre 2018", color: "var(--coral)",
    hook: "Ce matin, le poisson rouge de Jean-Fred n’a pas l’air en forme. Houston ne répond plus !",
    story: ["Jean-Fred est inquiet. Ce matin, son poisson rouge n’a pas l’air en forme. C’est fini. Houston ne répond plus !", "Jean-Fred est triste mais il veut rendre un bel hommage à son petit compagnon. Houston mérite quelque chose de grand. Il y a une amitié à célébrer et plein de chouettes moments à se remémorer."],
    birth: [
      "Jean-Fred est né de morceaux d’enfance, d’un prénom entendu au coin d’une rue, d’une remarque d’un enfant sur la mort et d’une envie de traiter ce sujet.",
      "J’ai choisi Nina Bénéteau pour lui donner un visage, lui créer un univers et je n’aurais pas pu trouver mieux ! Son talent et sa sensibilité ont fait de ce Jean-Fred, rapidement devenu le nôtre, un petit garçon attachant et plein de vie.",
      "Jean-Fred n’aurait pas pu arriver jusqu’à vous sans Bénédicte, des éditions Cépages, qui nous a fait confiance et qui a fait évoluer ce livre avec pertinence."
    ]
  },
  {
    id: "amities", type: "Documentaire", title: "Amitiés extraordinaires", img: "img/amities.jpg",
    publisher: "Éditions Grenouille", illus: "Philippe Gaufreteau", illusLabel: "Illustrateur", date: "Septembre 2017", color: "var(--leaf)",
    hook: "Avec un ami, rien n’est impossible !",
    story: ["Avec un ami, rien n’est impossible !", "Dans ce livre, nous partons à la rencontre de drôles d’amis. Entre anecdotes et curiosités, il s’agit d’un plongeon dans le monde fascinant de la symbiose animale. Des amitiés extraordinaires, incroyables et toujours vraies !"],
    birth: ["Au début du projet, il y avait un souhait : celui de parler d’espoir, d’amitié et de solidarité. Florianne, des éditions Grenouille, a aimé le thème ainsi que le ton proposé dans le texte initial. Elle m’a proposé d’y ajouter un axe documentaire. J’ai accepté le défi !", "Philippe Gaufreteau a réalisé les illustrations et en septembre 2017, notre album documentaire « Amitiés extraordinaires » est sorti en librairie."]
  }
];

function credit(b) {
  if (!b.illus) return b.publisher;
  const lbl = b.illusLabel ? b.illusLabel.toLowerCase().replace("dessin et couleurs", "dessin") : "illustrations";
  return `${lbl === "dessin" ? "Dessin" : "Illustrations"} : ${b.illus}`;
}

function bookCard(b) {
  return `<button class="book" data-id="${b.id}" data-type="${b.type}" style="--c:${b.color}">
    <span class="book__img${b.wide ? " book__img--wide" : ""}">${b.isNew ? '<span class="badge">Nouveauté</span>' : ""}<img src="${b.img}" alt="Couverture de ${b.title}" loading="lazy"></span>
    <span class="book__meta"><span class="tag">${b.type}</span><span class="year">${b.date.split(" ").pop()}</span></span>
    <span class="book__title">${b.title}</span>
    <span class="book__credit">${credit(b)}</span>
    <span class="book__hook">${b.hook}</span>
    <span class="book__more">Découvrir le livre <span aria-hidden="true">→</span></span>
  </button>`;
}

function openBook(id) {
  const b = BOOKS.find(x => x.id === id);
  if (!b) return;
  const dlg = document.getElementById("book-dialog");
  const pub = b.publisherUrl ? `<a href="${b.publisherUrl}" target="_blank" rel="noopener">${b.publisher}</a>` : b.publisher;
  dlg.querySelector(".dlg__body").innerHTML = `
    <div class="dlg__cover" style="--c:${b.color}"><img src="${b.img}" alt="Couverture de ${b.title}">${b.extra ? `<img src="${b.extra}" alt="">` : ""}</div>
    <div class="dlg__text">
      <span class="tag" style="--c:${b.color}">${b.type}</span>
      <h2>${b.title}</h2>
      <dl class="facts">
        <div><dt>Texte</dt><dd>Marie Le Cuziat${b.coauthor ? ` et ${b.coauthor}` : ""}</dd></div>
        ${b.illus ? `<div><dt>${b.illusLabel || "Illustrations"}</dt><dd>${b.illus}</dd></div>` : ""}
        <div><dt>Éditeur</dt><dd>${pub}</dd></div>
        <div><dt>Parution</dt><dd>${b.date}</dd></div>
        ${b.age ? `<div><dt>Pour qui ?</dt><dd>${b.age}</dd></div>` : ""}
      </dl>
      <h3>${b.storyLabel || "L’histoire"}</h3>
      ${b.story.map(p => `<p>${p}</p>`).join("")}
      ${b.birth ? `<h3>La naissance de ce livre</h3>${b.birth.map(p => `<p>${p}</p>`).join("")}` : ""}
    </div>`;
  dlg.showModal();
  dlg.scrollTop = 0;
}

document.addEventListener("click", e => {
  const card = e.target.closest(".book");
  if (card) openBook(card.dataset.id);
  const close = e.target.closest("[data-close]");
  if (close) close.closest("dialog").close();
  const dlg = e.target.closest("dialog");
  if (dlg && e.target === dlg) dlg.close();
});

// menu mobile
document.addEventListener("click", e => {
  const t = e.target.closest(".nav-toggle");
  if (t) document.body.classList.toggle("nav-open");
});
