"use strict";

// ============================================================
// Étape 6 : mini-application CRUD complète + 3 bonus
// (ajout, lecture, modification, suppression, sélection globale,
// recherche filtrée et tri par points)
// ============================================================

// Tableau d'objets : chaque objet représente une personne
// (cours : tableaux / objets).
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

// Compteur du nombre de lignes présentes (cours : variables).
let lignes = 0;
// Total des points de toutes les personnes (cours : variables).
let total_points = 0;
// Index de la personne en cours de modification (-1 = mode ajout).
let editIndex = -1;
// Sens du tri pour le bonus 3 : 1 = croissant, -1 = décroissant.
let ordre = 1;

// Fonction qui insère une ligne dans l'élément <table id="Table">.
// Manipulation du DOM : getElementById, createElement, setAttribute,
// appendChild / append, addEventListener (cours : manipulation du DOM).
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
    // Synchroniser la case maître #select_all lors de chaque changement individuel.
    checkbox.addEventListener("change", syncSelectAll);
    col5.appendChild(checkbox);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// Insertion d'une personne dans le DOM : mise à jour du compteur et du total,
// puis rafraîchissement de l'espace résumé.
function doInsert(nom, prenom, points) {
    lignes++;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    total_points += points;
    update_summary();
}

// Renumérote la colonne N° (1..N) après toute suppression pour garder
// une numérotation continue et cohérente avec le tableau "persons".
function renumberRows() {
    const rows = document.querySelectorAll("#Table tr.row");
    for (let i = 0; i < rows.length; i++) {
        const numCell = rows[i].querySelector("td.col_number");
        if (numCell) {
            numCell.innerText = i + 1;
        }
    }
}

// Synchronise l'état de la case maître #select_all avec les cases
// des lignes actuellement visibles dans le tableau.
function syncSelectAll() {
    const master = document.getElementById("select_all");
    const rows = document.querySelectorAll("#Table tr.row");
    let visibleCount = 0;
    let checkedVisibleCount = 0;

    for (const row of rows) {
        if (row.style.display !== "none") {
            visibleCount++;
            const checkbox = row.querySelector("td.col_chkbox input[type='checkbox']");
            if (checkbox && checkbox.checked) {
                checkedVisibleCount++;
            }
        }
    }

    master.checked = visibleCount > 0 && visibleCount === checkedVisibleCount;
}

// Réinitialise le formulaire et quitte le mode modification si actif.
function resetForm() {
    document.getElementById("form_nom").value = "";
    document.getElementById("form_prenom").value = "";
    document.getElementById("form_points").value = "";

    const rows = document.querySelectorAll("#Table tr.row");
    for (const row of rows) {
        row.classList.remove("editing");
    }

    editIndex = -1;
    document.getElementById("btn_add").innerText = "Ajouter";
    document.getElementById("btn_cancel").hidden = true;
}

// Initialisation : parcours du tableau "persons" avec une boucle
// for..of (cours : boucles).
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
    syncSelectAll();
}

// Met à jour l'espace "Résumé" (nombre de lignes + total des points).
// Manipulation du DOM : getElementById + innerText.
function update_summary() {
    const elt_lignes = document.getElementById("p2");
    const elt_points = document.getElementById("p3");
    elt_lignes.innerText = lignes + " ligne(s)";
    elt_points.innerText = "Total point(s)= " + total_points;
}

// Charge la personne sélectionnée dans le formulaire pour la modifier (Update).
// Exige qu'exactement une ligne soit cochée.
function startEdit() {
    if (lignes === 0) {
        alert("Le tableau est vide !");
        return;
    }

    const rows = document.querySelectorAll("#Table tr.row");
    const selectedIndices = [];

    // Recherche des indices des lignes cochées (cours : boucles / tableaux).
    for (let i = 0; i < rows.length; i++) {
        const checkbox = rows[i].querySelector("td.col_chkbox input[type='checkbox']");
        if (checkbox && checkbox.checked) {
            selectedIndices.push(i);
        }
    }

    if (selectedIndices.length !== 1) {
        alert("Sélectionnez exactement une ligne à modifier !");
        return;
    }

    // Réinitialiser un éventuel surlignage précédent avant d'activer l'édition.
    for (const row of rows) {
        row.classList.remove("editing");
    }

    editIndex = selectedIndices[0];
    const person = persons[editIndex];
    rows[editIndex].classList.add("editing");

    // Pré-remplissage du formulaire avec les valeurs actuelles de la personne.
    const elt_nom = document.getElementById("form_nom");
    elt_nom.value = person.nom;
    document.getElementById("form_prenom").value = person.prenom;
    document.getElementById("form_points").value = person.points;

    document.getElementById("btn_add").innerText = "Enregistrer";
    document.getElementById("btn_cancel").hidden = false;

    if (typeof elt_nom.focus === "function") {
        elt_nom.focus();
    }
}

// Lit les valeurs du formulaire, contrôle la saisie, puis ajoute une nouvelle
// personne (Create) ou enregistre la modification en cours (Update).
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

    // Saisie contrôlée : champs non vides et points entiers positifs ou nuls.
    if (nom === "" || prenom === "" || rawPoints === "" || Number.isNaN(points) || points < 0 || !/^\d+$/.test(rawPoints)) {
        alert("Formulaire incomplet ou points invalides !");
        return;
    }

    // Mode modification (Update) : mettre à jour la personne existante.
    if (editIndex !== -1 && editIndex < persons.length) {
        const oldPoints = persons[editIndex].points;
        persons[editIndex] = { nom: nom, prenom: prenom, points: points };

        const rows = document.querySelectorAll("#Table tr.row");
        const row = rows[editIndex];
        const cells = row.querySelectorAll("td");
        cells[1].innerText = nom;
        cells[2].innerText = prenom;
        cells[3].innerText = points;

        const checkbox = row.querySelector("td.col_chkbox input[type='checkbox']");
        if (checkbox) {
            checkbox.checked = false;
        }

        total_points = total_points - oldPoints + points;
        update_summary();
        resetForm();
        // Ré-appliquer le filtre actif et synchroniser #select_all.
        searchPerson();
        return;
    }

    // Mode ajout (Create) : insertion synchronisée dans "persons" et dans le DOM.
    persons.push({ nom: nom, prenom: prenom, points: points });
    doInsert(nom, prenom, points);

    // Vidage du formulaire puis ré-application du filtre actif.
    resetForm();
    searchPerson();
}

// Supprime du tableau DOM et du tableau "persons" les lignes dont la case est cochée.
function deleteRow() {
    // Étape 1 : vérifier si le tableau est vide.
    if (lignes === 0) {
        alert("Le tableau est vide !");
        return;
    }

    // Étape 2 : récupérer uniquement les checkbox cochées des lignes de données (td),
    // sans jamais inclure la case maître #select_all située dans l'entête (th).
    const checked = document.querySelectorAll("td.col_chkbox input[type='checkbox']:checked");

    // Étape 3 : vérifier qu'au moins une case est cochée.
    if (checked.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // Étape 4 : demander confirmation avant suppression.
    if (!confirm("Voulez-vous vraiment supprimer les lignes sélectionnées ?")) {
        return;
    }

    // Quitter un éventuel mode modification avant de modifier les indices.
    if (editIndex !== -1) {
        resetForm();
    }

    // Étape 5 : parcourir les lignes de données à rebours (de la fin vers le début)
    // afin que persons.splice(i, 1) reste toujours parfaitement synchronisé avec le DOM.
    const rows = document.querySelectorAll("#Table tr.row");
    for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i];
        const checkbox = row.querySelector("td.col_chkbox input[type='checkbox']");

        if (checkbox && checkbox.checked) {
            // Étape 6 : mettre à jour le total, le compteur, "persons" et le DOM.
            total_points -= persons[i].points;
            lignes--;
            persons.splice(i, 1);
            row.remove();
        }
    }

    // Renuméroter les lignes restantes (1..N), réinitialiser #select_all et le résumé.
    renumberRows();
    document.getElementById("select_all").checked = false;
    syncSelectAll();
    update_summary();

    // Étape 7 : message de confirmation de la suppression.
    alert("Suppression effectuée !");
}

// Affiche le contenu du tableau "persons" dans la console.
function consoleTableau() {
    console.log(persons);
}

// ============================================================
// Bonus : 3 fonctionnalités supplémentaires
// ============================================================

// Bonus 1 : tout sélectionner / tout désélectionner uniquement sur les lignes visibles.
function toggleAll(master) {
    const rows = document.querySelectorAll("#Table tr.row");
    let visibleCount = 0;

    for (const row of rows) {
        if (row.style.display !== "none") {
            visibleCount++;
            const checkbox = row.querySelector("td.col_chkbox input[type='checkbox']");
            if (checkbox) {
                checkbox.checked = master.checked;
            }
        }
    }

    // Si aucune ligne n'est visible, la case maître reste décochée.
    if (visibleCount === 0) {
        master.checked = false;
    }
}

// Bonus 2 : filtrer les lignes par nom/prénom.
// Décoche les lignes masquées pour éviter toute suppression involontaire.
function searchPerson() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    const rows = document.querySelectorAll("#Table tr.row");

    for (const row of rows) {
        const cells = row.querySelectorAll("td");
        const text = (cells[1].innerText + " " + cells[2].innerText).toLowerCase();
        const visible = text.includes(q);
        row.style.display = visible ? "" : "none";

        if (!visible) {
            const checkbox = row.querySelector("td.col_chkbox input[type='checkbox']");
            if (checkbox) {
                checkbox.checked = false;
            }
        }
    }

    syncSelectAll();
}

// Bonus 3 : trier les personnes par points (croissant puis décroissant)
// tout en conservant l'état du filtre de recherche actif.
function sortByPoints() {
    // Ne rien faire si le tableau est vide.
    if (persons.length === 0) {
        return;
    }

    // Quitter un éventuel mode modification avant de réordonner les lignes.
    if (editIndex !== -1) {
        resetForm();
    }

    const currentOrder = ordre;
    persons.sort((a, b) => currentOrder * (a.points - b.points));
    ordre = -ordre; // inverser le sens au prochain clic

    // Indiquer le sens de tri actuel sur le bouton (↑ croissant / ↓ décroissant).
    const sortBtn = document.getElementById("sort");
    sortBtn.innerText = currentOrder === 1 ? "Trier par points ↑" : "Trier par points ↓";

    // Reconstruire les lignes de données du DOM à partir de "persons".
    const rows = document.querySelectorAll("#Table tr.row");
    for (let i = rows.length - 1; i >= 0; i--) {
        rows[i].remove();
    }
    lignes = 0;
    total_points = 0;
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }

    // Réinitialiser #select_all et ré-appliquer le filtre de recherche éventuel.
    document.getElementById("select_all").checked = false;
    searchPerson();
}

// ============================================================
// Initialisation et attachement des événements
// ============================================================
init();

// Événements des boutons CRUD (cours : addEventListener).
document.getElementById("btn_add").addEventListener("click", doNewData);
document.getElementById("btn_cancel").addEventListener("click", resetForm);
document.getElementById("console").addEventListener("click", consoleTableau);
document.getElementById("modifier").addEventListener("click", startEdit);
document.getElementById("supprimer").addEventListener("click", deleteRow);

// Événements des fonctionnalités bonus.
document.getElementById("select_all").addEventListener("change", function () {
    toggleAll(this);
});
document.getElementById("search").addEventListener("input", searchPerson);
document.getElementById("sort").addEventListener("click", sortByPoints);
