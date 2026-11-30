"use strict";

// ============================================================
// Etape 2 : insertion d'une nouvelle ligne dans le tableau
// ============================================================

// Fonction qui insère une ligne dans l'élément <table id="Table">.
// Manipulation du DOM : getElementById, createElement, setAttribute,
// appendChild / append (cours : manipulation du DOM).
function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("Table");

    // Création de la ligne <tr>
    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    // Création des 5 cellules <td>
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // Remplissage du texte des cellules (innerText)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // Checkbox de sélection dans la dernière colonne
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.appendChild(checkbox);

    // Application des classes CSS des colonnes
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // Assemblage de la ligne puis ajout à la fin du tableau
    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// Au clic sur le bouton "Ajouter", on insère une ligne statique.
// addEventListener (cours : gestion des événements).
document.getElementById("ajouter").addEventListener("click", () => {
    doInsertRowTable(99, "nom", "prenom", 10);
});
