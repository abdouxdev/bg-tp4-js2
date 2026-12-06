"use strict";

// ============================================================
// Etape 5 : insertion via des champs de saisie (formulaire)
// ============================================================

// Tableau d'objets : chaque objet représente une personne
// (cours : tableaux / objets).
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

// Compteur du nombre de lignes insérées (cours : variables).
let lignes = 0;
// Total des points (cours : variables).
let total_points = 0;

// Fonction qui insère une ligne dans l'élément <table id="Table">.
// Manipulation du DOM : getElementById, createElement, setAttribute,
// appendChild / append (cours : manipulation du DOM).
function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("Table");

    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.appendChild(checkbox);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// Insertion d'une personne : mise à jour du compteur et du total,
// puis rafraîchissement de l'espace résumé.
function doInsert(nom, prenom, points) {
    lignes++;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    total_points += points;
    update_summary();
}

// Initialisation : parcours du tableau "persons" avec une boucle
// for..of (cours : boucles).
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Met à jour l'espace "Résumé" (nombre de lignes + total des points).
// Manipulation du DOM : getElementById + innerText.
function update_summary() {
    const elt_lignes = document.getElementById("p2");
    const elt_points = document.getElementById("p3");
    elt_lignes.innerText = lignes + " ligne(s)";
    elt_points.innerText = "Total point(s)= " + total_points;
}

// Lit les valeurs du formulaire, contrôle la saisie, insère la personne
// dans le tableau DOM et dans "persons", puis vide les champs.
function doNewData() {
    // Récupération des champs de saisie (cours : manipulation du DOM).
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    // Lecture et nettoyage des valeurs saisies (suppression des espaces superflus).
    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    const rawPoints = elt_points.value.trim();
    // parseInt en base 10 convertit le texte saisi en entier (cours : conversion de types).
    const points = parseInt(rawPoints, 10);

    // Saisie contrôlée : aucun champ ne doit être vide et les points doivent être un entier positif ou nul.
    if (nom === "" || prenom === "" || rawPoints === "" || Number.isNaN(points) || points < 0 || !/^\d+$/.test(rawPoints)) {
        // alert() de l'objet Window pour prévenir l'utilisateur.
        alert("Formulaire incomplet ou points invalides !");
        return;
    }

    // Insertion dans le tableau DOM.
    doInsert(nom, prenom, points);

    // Insertion de la même donnée dans le tableau "persons"
    // (exemple d'insertion d'un objet : persons.push(...)).
    persons.push({ nom: nom, prenom: prenom, points: points });

    // Vidage des champs pour préparer une nouvelle saisie.
    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";
}

// Affiche le contenu du tableau "persons" dans la console.
function consoleTableau() {
    console.log(persons);
}

// ============================================================
// Initialisation et attachement des événements
// ============================================================
init();

// Au clic sur "Ajouter" : lecture des champs via doNewData.
document.getElementById("btn_add").addEventListener("click", doNewData);

// Au clic sur "Console Tableau" : affichage dans la console.
document.getElementById("console").addEventListener("click", consoleTableau);
