// ==============================
// DONNEES SIMULEES (les films)
// ==============================

const films = [
  // --- ACTION ---
  {
    id: 1,
    titre: "Inception",
    categorie: "Action",
    description: "Un voleur s'introduit dans les rêves des gens pour leur dérober des secrets précieux.",
    image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
  },
  {
    id: 2,
    titre: "The Dark Knight",
    categorie: "Action",
    description: "Batman affronte le Joker, un criminel chaotique qui plonge Gotham City dans l'anarchie.",
    image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
  },
  {
    id: 3,
    titre: "John Wick",
    categorie: "Action",
    description: "Un ex-assassin reprend les armes pour venger la mort de son chien.",
    image: "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_SX300.jpg"
  },
  {
    id: 4,
    titre: "Mad Max: Fury Road",
    categorie: "Action",
    description: "Dans un monde post-apocalyptique, un groupe fuit un tyran à travers le désert.",
    image: "https://m.media-amazon.com/images/M/MV5BN2EwM2I5OWMtMGQyMi00Zjg1LWJkNTctZTdjYTA4OGUwZjMyXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
  },
  {
    id: 5,
    titre: "Gladiator",
    categorie: "Action",
    description: "Un général romain trahi est réduit en esclavage et devient gladiateur pour se venger.",
    image: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
  },
  {
    id: 6,
    titre: "Avengers: Endgame",
    categorie: "Action",
    description: "Les Avengers s'unissent pour annuler les actions de Thanos et restaurer l'univers.",
    image: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg"
  },
  {
    id: 7,
    titre: "Spider-Man: No Way Home",
    categorie: "Action",
    description: "Peter Parker demande à Doctor Strange un sort pour que le monde oublie qu'il est Spider-Man.",
    image: "https://preview.redd.it/say-something-nice-about-spider-man-no-way-home-v0-zgu5fjcs9zjf1.jpeg?width=1080&crop=smart&auto=webp&s=f35a1791590c57e7b2c6bae0d826693677f5a1bd"
  },
  {
    id: 8,
    titre: "Black Panther",
    categorie: "Action",
    description: "T'Challa retourne dans son pays, le Wakanda, pour prendre sa place en tant que roi.",
    image: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_SX300.jpg"
  },

  // --- COMEDIE ---
  {
    id: 9,
    titre: "The Hangover",
    categorie: "Comédie",
    description: "Trois amis doivent retrouver leur copain disparu après une soirée folle à Las Vegas.",
    image: "https://m.media-amazon.com/images/M/MV5BNGQwZjg5YmYtY2VkNC00NzliLTljYTctNzI5NmU3MjE2ODQzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
  },
  {
    id: 10,
    titre: "Superbad",
    categorie: "Comédie",
    description: "Deux lycéens veulent vivre leur dernière soirée mémorable avant d'entrer à l'université.",
    image: "https://m.media-amazon.com/images/I/91InXnC4EAL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: 11,
    titre: "Mr. Bean Holiday",
    categorie: "Comédie",
    description: "Mr. Bean part en vacances sur la Côte d'Azur et sème le chaos sur son passage.",
    image: "https://m.media-amazon.com/images/M/MV5BZTFlZTIxMzYtZTU4Ny00YjZiLTg0OGMtOTFmNmI1ZDVmODQ3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 12,
    titre: "Home Alone",
    categorie: "Comédie",
    description: "Un garçon de 8 ans est oublié chez lui et doit se défendre contre des cambrioleurs.",
    image: "https://m.media-amazon.com/images/M/MV5BNzNmNmQ2ZDEtMTc1MS00NjNiLThlMGUtZmQxNTg1Nzg5NWMzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 13,
    titre: "The Mask",
    categorie: "Comédie",
    description: "Un homme timide trouve un masque magique qui le transforme en personnage incontrôlable.",
    image: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/The_Mask_%28film%29_poster.jpg/250px-The_Mask_%28film%29_poster.jpg"
  },
  {
    id: 14,
    titre: "Rush Hour",
    categorie: "Comédie",
    description: "Un inspecteur de Hong Kong s'associe à un détective de Los Angeles pour libérer un otage.",
    image: "https://m.media-amazon.com/images/M/MV5BMjNlYjI3MDgtM2E5My00NmQ0LWI2OTMtZGVkMjIzZGI1NTAzXkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 15,
    titre: "Yes Man",
    categorie: "Comédie",
    description: "Un homme décide de dire oui à tout ce qu'on lui propose et sa vie change radicalement.",
    image: "https://m.media-amazon.com/images/M/MV5BZWQ4YzBiMzgtM2ZhZC00ZDQ5LWFiZjgtNmFlNzZlMTBkZTJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 16,
    titre: "Johnny English",
    categorie: "Comédie",
    description: "Un agent secret maladroit doit protéger les joyaux de la Couronne britannique.",
    image: "https://m.media-amazon.com/images/M/MV5BYjNhMTRlYWMtNGQzZS00OGFmLTlhOGUtODZlMDY4YzNlZDYwXkEyXkFqcGc@._V1_.jpg"
  },

  // --- DRAME ---
  {
    id: 17,
    titre: "Forrest Gump",
    categorie: "Drame",
    description: "L'histoire extraordinaire d'un homme simple qui traverse les grands événements américains.",
    image: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg"
  },
  {
    id: 18,
    titre: "Titanic",
    categorie: "Drame",
    description: "Une histoire d'amour à bord du célèbre paquebot lors de son naufrage tragique.",
    image: "https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 19,
    titre: "Joker",
    categorie: "Drame",
    description: "L'origine du Joker, un comédien raté qui bascule dans la folie criminelle.",
    image: "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg"
  },
  {
    id: 20,
    titre: "The Pursuit of Happyness",
    categorie: "Drame",
    description: "Un père sans abri lutte pour offrir un avenir meilleur à son fils.",
    image: "https://m.media-amazon.com/images/M/MV5BMTQ5NjQ0NDI3NF5BMl5BanBnXkFtZTcwNDI0MjEzMw@@._V1_SX300.jpg"
  },
  {
    id: 21,
    titre: "Fight Club",
    categorie: "Drame",
    description: "Un employé insomniaque fonde avec un vendeur de savon un club de combat clandestin.",
    image: "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg"
  },
  {
    id: 22,
    titre: "The Shawshank Redemption",
    categorie: "Drame",
    description: "Un homme condamné à tort pour meurtre trouve espoir et rédemption en prison.",
    image: "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg"
  },
  {
    id: 23,
    titre: "Interstellar",
    categorie: "Drame",
    description: "Des astronautes voyagent à travers un trou de ver pour trouver une nouvelle planète.",
    image: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10543523_p_v8_as.jpg"
  },
  {
    id: 24,
    titre: "The Green Mile",
    categorie: "Drame",
    description: "Un gardien de prison se lie d'amitié avec un condamné à mort qui possède des pouvoirs mystérieux.",
    image: "https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_SX300.jpg"
  },
];

// ==============================
// VARIABLES GLOBALES
// ==============================

let favoris = [];      // tableau des films favoris
let filmActif = null;  // film ouvert dans la modale

// ==============================
// NAVIGATION SMOOTH SCROLL WITH ACTIVE STATES
// ==============================

function naviguerVersSection(id, linkText = null) {
  // Scroll to section
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }

  // Update active nav link
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => link.classList.remove('active'));

  // Find and activate matching link
  let targetLink = null;
  if (linkText) {
    targetLink = Array.from(navLinks).find(link => link.textContent.trim() === linkText);
  } else {
    // Match by href or default
    targetLink = Array.from(navLinks).find(link => link.getAttribute('href') === `#${id}`);
  }
  if (targetLink) {
    targetLink.classList.add('active');
  }
}

// ==============================
// AFFICHER LES FILMS
// ==============================

function afficherFilms(liste) {
  const grille = document.getElementById("grille");
  if (!grille) return;

  grille.innerHTML = "";

  for (let i = 0; i < liste.length; i++) {
    const film = liste[i];

    const carte = document.createElement("div");
    carte.classList.add("carte");

    carte.innerHTML = `
      <img src="${film.image}" alt="${film.titre}" />
      <div class="carte-info">
        <h3>${film.titre}</h3>
        <p>${film.categorie}</p>
        <button class="btn-details" onclick="ouvrirModale(${film.id})">Voir détails</button>
      </div>
    `;

    grille.appendChild(carte);
  }
}

// ==============================
// RECHERCHE
// ==============================

function rechercherFilm() {
  const texte = document.getElementById("recherche").value.toLowerCase();
  const resultats = [];

  for (let i = 0; i < films.length; i++) {
    if (films[i].titre.toLowerCase().includes(texte)) {
      resultats.push(films[i]);
    }
  }

  afficherFilms(resultats);
}

// ==============================
// FILTRER PAR CATEGORIE
// ==============================

function filtrer(categorie) {
  // Mettre à jour les boutons
  const boutons = document.querySelectorAll(".filtre-btn");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].classList.remove("actif");
    if (boutons[i].textContent === categorie) {
      boutons[i].classList.add("actif");
    }
  }

  // Afficher tous les films ou filtrer
  if (categorie === "Tous") {
    afficherFilms(films);
    return;
  }

  const filmsFiltres = [];
  for (let i = 0; i < films.length; i++) {
    if (films[i].categorie === categorie) {
      filmsFiltres.push(films[i]);
    }
  }

  afficherFilms(filmsFiltres);
}

// ==============================
// MODALE — OUVRIR
// ==============================

function ouvrirModale(id) {
  // Trouver le film
  for (let i = 0; i < films.length; i++) {
    if (films[i].id === id) {
      filmActif = films[i];
    }
  }

  // Remplir la modale
  document.getElementById("modale-img").src = filmActif.image;
  document.getElementById("modale-titre").textContent = filmActif.titre;
  document.getElementById("modale-desc").textContent = filmActif.description;
  document.getElementById("modale-categorie").textContent = filmActif.categorie;

  // Mettre à jour le bouton favori
  mettreAJourBoutonFavori();

  // Afficher la modale
  document.getElementById("modale-fond").classList.add("ouverte");
}

// ==============================
// MODALE — FERMER
// ==============================

function fermerModale() {
  document.getElementById("modale-fond").classList.remove("ouverte");
  filmActif = null;
}

// Fermer en cliquant sur le fond sombre
document.getElementById("modale-fond").addEventListener("click", function (e) {
  if (e.target === this) {
    fermerModale();
  }
});

// ==============================
// FAVORIS — AJOUTER / RETIRER
// ==============================

function toggleFavori() {
  let dejaFavori = false;
  let index = -1;

  for (let i = 0; i < favoris.length; i++) {
    if (favoris[i].id === filmActif.id) {
      dejaFavori = true;
      index = i;
    }
  }

  if (dejaFavori) {
    favoris.splice(index, 1);
  } else {
    favoris.push(filmActif);
  }

  mettreAJourBoutonFavori();

  // Rafraîchir la section favoris si elle existe sur la page
  if (document.getElementById("grille-fav-home")) {
    afficherFavorisAccueil();
  }
}

function mettreAJourBoutonFavori() {
  const btn = document.getElementById("btn-favori");
  let estFavori = false;

  for (let i = 0; i < favoris.length; i++) {
    if (favoris[i].id === filmActif.id) {
      estFavori = true;
    }
  }

  if (estFavori) {
    btn.textContent = "♥ Retirer des favoris";
    btn.classList.add("en-favori");
  } else {
    btn.textContent = "♡ Ajouter aux favoris";
    btn.classList.remove("en-favori");
  }
}

// ==============================
// FAVORIS SUR L'ACCUEIL
// ==============================

function afficherFavorisAccueil() {
  const grille = document.getElementById("grille-fav-home");
  const msg = document.getElementById("msg-fav-home");
  if (!grille) return;

  grille.innerHTML = "";

  if (favoris.length === 0) {
    msg.textContent = "Vous n'avez pas encore de favoris.";
    return;
  }

  msg.textContent = "";

  for (let i = 0; i < favoris.length; i++) {
    const film = favoris[i];
    const carte = document.createElement("div");
    carte.classList.add("carte");
    carte.innerHTML = `
      <img src="${film.image}" alt="${film.titre}" />
      <div class="carte-info">
        <h3>${film.titre}</h3>
        <p>${film.categorie}</p>
        <button class="btn-details" onclick="ouvrirModale(${film.id})">Voir détails</button>
      </div>
    `;
    grille.appendChild(carte);
  }
}

// ==============================
// PAGE FAVORIS (favoris.html)
// ==============================

function afficherFavoris() {
  const grille = document.getElementById("grille-favoris");
  const msg = document.getElementById("message-vide");
  if (!grille) return;

  grille.innerHTML = "";

  if (favoris.length === 0) {
    msg.textContent = "Vous n'avez pas encore de favoris.";
    return;
  }

  msg.textContent = "";

  for (let i = 0; i < favoris.length; i++) {
    const film = favoris[i];
    const carte = document.createElement("div");
    carte.classList.add("carte");
    carte.innerHTML = `
      <img src="${film.image}" alt="${film.titre}" />
      <div class="carte-info">
        <h3>${film.titre}</h3>
        <p>${film.categorie}</p>
        <button class="btn-retirer" onclick="retirerFavori(${film.id})">✕ Retirer</button>
      </div>
    `;
    grille.appendChild(carte);
  }
}

function retirerFavori(id) {
  for (let i = 0; i < favoris.length; i++) {
    if (favoris[i].id === id) {
      favoris.splice(i, 1);
    }
  }
  afficherFavoris();
}



// ==============================
  // THEME TOGGLE
  // ==============================
  
  function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('cinevia-theme', isLight ? 'light' : 'dark');
    const btn = document.querySelector('.theme-toggle');
    btn.textContent = isLight ? '☀️' : '🌙';
  }
  
  function initTheme() {
    const savedTheme = localStorage.getItem('cinevia-theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      document.querySelector('.theme-toggle').textContent = '☀️';
    }
  }

  function toggleMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navOverlay = document.querySelector('.nav-overlay');
    menuToggle.classList.toggle('ouverte');
    navLinks.classList.toggle('ouverte');
    navOverlay.classList.toggle('ouverte');
  }
  
  // ==============================
  // INIT
  // ==============================
  
  // Auto-scroll si hash dans URL
  window.addEventListener('load', function() {
    initTheme();
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => naviguerVersSection(id), 100);
    }
  });

// Page accueil
if (document.getElementById("grille")) {
  afficherFilms(films);
  afficherFavorisAccueil();
}

// Page favoris
if (document.getElementById("grille-favoris")) {
  afficherFavoris();
}
