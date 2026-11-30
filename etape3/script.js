"use strict";

// ============================================================
// Etape 3 : insertion à partir d'un tableau d'objets "persons"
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

// Insertion d'une personne : on incrémente le compteur "lignes",
// on l'utilise comme numéro de ligne, puis on insère la ligne.
function doInsert(nom, prenom, points) {
    lignes++;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
}

// Initialisation : on parcourt le tableau "persons" avec une boucle
// for..of (cours : boucles) et on insère chaque objet.
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Affiche le contenu du tableau "persons" dans la console.
function consoleTableau() {
    console.log(persons);
}

// ============================================================
// Initialisation et attachement des événements
// ============================================================
init();

// Au clic sur "Ajouter" : insertion statique (comme à l'étape 2).
document.getElementById("ajouter").addEventListener("click", () => {
    doInsertRowTable(99, "nom", "prenom", 10);
});

// Au clic sur "Console Tableau" : affichage dans la console.
document.getElementById("console").addEventListener("click", consoleTableau);
