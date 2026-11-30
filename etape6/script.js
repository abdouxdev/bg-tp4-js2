"use strict";

// ============================================================
// Etape 6 : suppression des lignes sélectionnées + bonus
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

    // Lecture des valeurs saisies.
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    // parseInt convertit le texte saisi en entier (cours : conversion de types).
    const points = parseInt(elt_points.value);

    // Saisie contrôlée : aucun champ ne doit être vide.
    if (nom === "" || prenom === "" || isNaN(points)) {
        alert("Formulaire incomplet !");
        return;
    }

    // Insertion dans le tableau DOM.
    doInsert(nom, prenom, points);

    // Insertion de la même donnée dans le tableau "persons".
    persons.push({ nom: nom, prenom: prenom, points: points });

    // Vidage des champs pour préparer une nouvelle saisie.
    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";
}

// Supprime du tableau les lignes dont la case est cochée.
function deleteRow() {
    // Étape 1 : vérifier si le tableau est vide.
    if (lignes === 0) {
        alert("Le tableau est vide !");
        return;
    }

    // Étape 2 : récupérer la liste des checkbox cochées.
    // querySelectorAll cible les checkbox à l'intérieur de .col_chkbox.
    const checked = document.querySelectorAll(".col_chkbox input[type='checkbox']:checked");

    // Étape 3 : vérifier qu'au moins une case est cochée.
    if (checked.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // Étape 4 : demander confirmation avant suppression.
    if (!confirm("Voulez-vous vraiment supprimer les lignes sélectionnées ?")) {
        return;
    }

    // Étape 5 : parcourir toutes les lignes du tableau.
    const rows = document.querySelectorAll("#Table tr");
    for (let i = 1; i < rows.length; i++) { // on saute la ligne d'entête
        const row = rows[i];
        const checkbox = row.querySelector("input[type='checkbox']");

        if (checkbox && checkbox.checked) {
            const cells = row.querySelectorAll("td");
            const nom = cells[1].innerText;
            const prenom = cells[2].innerText;
            const points = parseInt(cells[3].innerText);

            // Étape 6 : mettre à jour le total et le compteur.
            total_points -= points;
            lignes--;

            // Supprimer la ligne du DOM.
            row.remove();

            // Supprimer l'entrée correspondante dans "persons".
            const index = persons.findIndex(
                (p) => p.nom === nom && p.prenom === prenom && p.points === points
            );
            if (index !== -1) {
                persons.splice(index, 1);
            }
        }
    }

    // Étape 7 : message de succès et mise à jour du résumé.
    alert("Suppression effectuée !");
    update_summary();
}

// Affiche le contenu du tableau "persons" dans la console.
function consoleTableau() {
    console.log(persons);
}

// ============================================================
// Bonus : 3 fonctionnalités supplémentaires
// ============================================================

// Bonus 1 : tout sélectionner / tout désélectionner.
function toggleAll(master) {
    const checkboxes = document.querySelectorAll(".col_chkbox input[type='checkbox']");
    for (const cb of checkboxes) {
        cb.checked = master.checked;
    }
}

// Bonus 2 : filtrer les lignes par nom/prénom.
function searchPerson() {
    const q = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#Table tr");
    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].querySelectorAll("td");
        const text = (cells[1].innerText + " " + cells[2].innerText).toLowerCase();
        rows[i].style.display = text.includes(q) ? "" : "none";
    }
}

// Bonus 3 : trier les personnes par points (croissant puis décroissant).
let ordre = 1;
function sortByPoints() {
    persons.sort((a, b) => ordre * (a.points - b.points));
    ordre = -ordre; // inverser le sens au prochain clic

    // Reconstruire le tableau DOM à partir de "persons".
    const table = document.getElementById("Table");
    const rows = table.querySelectorAll("tr");
    for (let i = rows.length - 1; i >= 1; i--) {
        rows[i].remove();
    }
    lignes = 0;
    total_points = 0;
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// ============================================================
// Initialisation et attachement des événements
// ============================================================
init();

// Événements des boutons et champs (cours : addEventListener).
document.getElementById("btn_add").addEventListener("click", doNewData);
document.getElementById("console").addEventListener("click", consoleTableau);
document.getElementById("supprimer").addEventListener("click", deleteRow);

// Événements des fonctionnalités bonus.
document.getElementById("select_all").addEventListener("change", function () {
    toggleAll(this);
});
document.getElementById("search").addEventListener("input", searchPerson);
document.getElementById("sort").addEventListener("click", sortByPoints);
