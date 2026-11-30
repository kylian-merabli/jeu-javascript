// TP : Jeu dont vous êtes le héros

// == Textes de l'histoire ==
const texteForet = `Vous poursuivez un ogre qui a enlevé la fille du forgeron. Dans la forêt sombre, le chemin se divise. À gauche, une caverne obscure. À droite, une ancienne construction en pierre. Que faites-vous ?`;

const texteTour = `Vous arrivez devant une vieille tour. Vous pouvez y entrer pour rencontrer son mystérieux habitant, explorer la clairière ou retourner dans la forêt.`;

const textePrairie = `Vous arrivez dans une vaste clairière. Un lac borde le chemin. Plus loin se dresse une vieille bâtisse en bois. Vous pouvez chercher une arme près du lac ou poursuivre votre route.`;

const textePrairieLumiere = `Votre lumière magique éclaire la clairière. Vous distinguez un vieux bâtiment en bois. Un chemin mène aussi au lac, où pourrait se trouver une arme.`;

const texteLac = `Au bord du lac, vous découvrez une épée ancienne abandonnée près des rochers. Vous la récupérez et la rangez dans votre inventaire.`;

const texteBat = `La bâtisse semble abandonnée. Une énigme est gravée sur la cheminée : « Je suis levé pour protéger, je repousse ce qui menace. Sans moi, le courage ne suffit pas. Qui suis-je ? »`;

const texteBatBouclier = `La cheminée s'ouvre et révèle un bouclier en acier ! Vous l'ajoutez à votre inventaire. Vous êtes désormais mieux protégé contre l'ogre.`;

const texteBatMort = `Une force mystérieuse surgit de la bâtisse. Vous disparaissez dans un éclair de lumière noire.`;

const texteMagicien = `Au sommet de la tour, un magicien vous accueille. Il vous avertit : la caverne de l'ogre est plongée dans l'obscurité et remplie de pièges. Il pose une énigme : « Je ne peux pas être vue, mais je guide tous les pas. Sans moi, le voyageur se perd. Qui suis-je ? »`;

const texteMagicienLumiere = `Bonne réponse ! Le magicien vous offre une orbe de lumière magique qui éclairera la caverne et vous aidera à éviter les pièges.`;

const texteMagicienMort = `Le visage du magicien se déforme. Il vous pousse du balcon. Vous faites une chute mortelle.`;

const texteGrotte = `Vous pénétrez dans la caverne sombre. L'air est glacial et le sol irrégulier. L'ogre se trouve quelque part au fond.`;

const texteGrotteLumiere = `Grâce à l'orbe magique, vous distinguez les pièges et pouvez avancer prudemment vers le repaire de l'ogre.`;

const texteGrotteMort = `Sans lumière, vous ne voyez pas le trou rempli de pics devant vous. Vous tombez : votre aventure s'arrête ici.`;

const texteOgre = `Dans une salle humide, la fille du forgeron est enfermée dans une cage. L'ogre vous aperçoit et lève sa massue !`;

const texteOgreVaincu = `L'ogre frappe avec sa massue, mais vous bloquez le coup avec votre bouclier. Vous contre-attaquez avec votre épée et terrassez l'ogre !`;

const texteOgreSansBouclier = `Vous attaquez avec votre épée, mais l'ogre esquive et vous assène un coup de massue fatal. La jeune fille reste prisonnière.`;

const texteOgreSansArme = `Sans épée, vous ne pouvez pas vaincre l'ogre. Il vous capture et votre aventure se termine tragiquement.`;

const texteVictoire = `Victoire ! Vous libérez la fille du forgeron. Elle est saine et sauve. Vous avez vaincu l'ogre et terminé l'aventure !`;

// == Éléments de la page ==
const sceneImage = document.querySelector("#scene-image");
const storyText = document.querySelector("#story-text");
const choicesDiv = document.querySelector("#choices");
const inventaireDiv = document.querySelector("#inventory");

// == Variables globales ==
let inventory = [];
let minuteurs = [];

// == Fonctions globales ==

// Annule les anciennes animations
function annulerAnimations() {
    minuteurs.forEach((minuteur) => clearTimeout(minuteur));
    minuteurs = [];
    sceneImage.style.opacity = "1";
}

// Affiche une nouvelle scène
function afficherScene(image, description, texte) {
    annulerAnimations();

    sceneImage.src = image;
    sceneImage.alt = description;

    storyText.textContent = texte;
    choicesDiv.innerHTML = "";
}

// Ajoute un choix cliquable
function ajouterChoix(texte, fonction) {
    const choix = document.createElement("p");
    choix.textContent = texte;

    choix.addEventListener("click", fonction);
    choicesDiv.appendChild(choix);
}

// Affiche l'image d'un objet dans l'inventaire
function inventoryImg(item) {
    const img = document.createElement("img");

    if (item === "épée") {
        img.src = "img/epee.png";
        img.alt = "Épée";
    }
    else if (item === "lumière") {
        img.src = "img/lumiere.png";
        img.alt = "Lumière magique";
    }
    else if (item === "bouclier") {
        img.src = "img/bouclier.png";
        img.alt = "Bouclier";
    }
    else {
        return;
    }

    img.classList.add("objet-inventaire");
    inventaireDiv.appendChild(img);
}

// Ajoute un objet sans doublon
function ajouterInventaire(item) {
    if (!inventory.includes(item)) {
        inventory.push(item);
        inventoryImg(item);
    }
}

// Recommence le jeu
function recommencer() {
    annulerAnimations();

    inventory = [];
    inventaireDiv.innerHTML = "";

    afficherScene(
        "img/start-game.jpg",
        "Début de l'aventure",
        "Cliquez sur l'image pour commencer votre aventure."
    );

    ajouterChoix("Commencer l'aventure", sceneForet);
}

// Affiche la mort du héros
function mort(texteMort) {
    annulerAnimations();

    storyText.textContent = texteMort;
    choicesDiv.innerHTML = "";

    sceneImage.style.transition = "opacity 1s";

    minuteurs.push(setTimeout(() => {
        sceneImage.style.opacity = "0";

        minuteurs.push(setTimeout(() => {
            sceneImage.src = "img/died.jpg";
            sceneImage.alt = "Image de la mort";
            sceneImage.style.opacity = "1";

            ajouterChoix("Recommencer", recommencer);
        }, 1000));

    }, 2000));
}

// Affiche la victoire
function victoire() {
    annulerAnimations();

    sceneImage.src = "img/victoire.jpg";
    sceneImage.alt = "Victoire du héros";

    storyText.textContent = texteVictoire;
    choicesDiv.innerHTML = "";

    ajouterChoix("Recommencer", recommencer);
}

// == Scènes de l'aventure ==

// Scène 1 : La forêt
function sceneForet() {
    afficherScene("img/foret.jpg", "Image de la forêt", texteForet);

    ajouterChoix(
        "Aller à gauche vers la caverne obscure",
        sceneGrotte
    );

    ajouterChoix(
        "Aller à droite vers la construction en pierre",
        sceneTour
    );
}

// Scène 2 : La tour
function sceneTour() {
    afficherScene("img/tour.jpg", "Image de la tour", texteTour);

    ajouterChoix("Entrer dans la tour", sceneMagicien);
    ajouterChoix("Aller vers la clairière", scenePrairie);
    ajouterChoix("Retourner vers la forêt", sceneForet);
}

// Scène 3 : La prairie
function scenePrairie() {
    afficherScene("img/prairie.jpg", "Image de la prairie", textePrairie);

    if (inventory.includes("lumière")) {
        storyText.textContent = textePrairieLumiere;
    }

    ajouterChoix("Explorer le bord du lac", sceneLac);
    ajouterChoix("Aller vers le vieux bâtiment en bois", sceneBat);
    ajouterChoix("Revenir vers la tour", sceneTour);
}

// Scène du lac : récupération de l'épée
function sceneLac() {
    afficherScene("img/lac.jpg", "Image du lac", texteLac);

    ajouterInventaire("épée");

    ajouterChoix("Aller vers le bâtiment en bois", sceneBat);
    ajouterChoix("Retourner dans la prairie", scenePrairie);
}

// Scène 4 : La bâtisse en bois
function sceneBat() {
    afficherScene("img/batiment.jpg", "Image du bâtiment", texteBat);

    ajouterChoix("Le casque", () => {
        mort(texteBatMort);
    });

    ajouterChoix("Le bouclier", () => {
        ajouterInventaire("bouclier");

        storyText.textContent = texteBatBouclier;
        choicesDiv.innerHTML = "";

        ajouterChoix("Aller vers la prairie", scenePrairie);
        ajouterChoix("Retourner vers la forêt", sceneForet);
    });

    ajouterChoix("L'épée", () => {
        mort(texteBatMort);
    });
}

// Scène 6 : Le magicien
function sceneMagicien() {
    afficherScene("img/magicien.jpg", "Image du magicien", texteMagicien);

    ajouterChoix("Le vent", () => {
        mort(texteMagicienMort);
    });

    ajouterChoix("La lumière", () => {
        ajouterInventaire("lumière");

        storyText.textContent = texteMagicienLumiere;
        choicesDiv.innerHTML = "";

        ajouterChoix("Aller vers la prairie", scenePrairie);
        ajouterChoix("Retourner vers la forêt", sceneForet);
    });

    ajouterChoix("L'ombre", () => {
        mort(texteMagicienMort);
    });
}

// Scène 7 : La grotte
function sceneGrotte() {
    afficherScene("img/grotte.jpg", "Image de la grotte", texteGrotte);

    if (inventory.includes("lumière")) {
        storyText.textContent = texteGrotteLumiere;

        ajouterChoix(
            "Avancer prudemment vers le repaire de l'ogre",
            sceneOgre
        );
    }
    else {
        mort(texteGrotteMort);
    }
}

// Scène 8 : Le combat contre l'ogre
function sceneOgre() {
    afficherScene("img/ogre.jpg", "Image de l'ogre", texteOgre);

    if (
        inventory.includes("épée") &&
        inventory.includes("bouclier")
    ) {
        storyText.textContent = texteOgreVaincu;

        minuteurs.push(setTimeout(() => {
            sceneImage.style.transition = "opacity 1s";
            sceneImage.style.opacity = "0";

            minuteurs.push(setTimeout(() => {
                victoire();
            }, 1000));

        }, 3000));
    }
    else if (inventory.includes("épée")) {
        mort(texteOgreSansBouclier);
    }
    else {
        mort(texteOgreSansArme);
    }
}

// == Démarrage du jeu ==
if (sceneImage && storyText && choicesDiv && inventaireDiv) {

    sceneImage.addEventListener("click", () => {
        if (sceneImage.src.includes("start")) {
            sceneForet();
        }
    });

    recommencer();
}