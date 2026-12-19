
console.log("Combat_Simu");

let combattant1 = {
    nom: "Guerrier",
    pointsDeVie: 100,
    attaque: 20,
    precision: 0.8
};

let combattant2 = {
    nom: "Mage",
    pointsDeVie: 100,
    attaque: 15,
    precision: 0.6
};



// FONCTION DE PRÉCISION

function verifierPrecision(combattant) {

    let hasard = Math.random();

    if (hasard < combattant.precision) {
        return true;
    } else {
        return false;
    }
}


// FONCTION D'ATTAQUE


function attaquer(attaquant, defenseur) {

    console.log(attaquant.nom + " attaque " + defenseur.nom);

    if (verifierPrecision(attaquant)) {

        defenseur.pointsDeVie = defenseur.pointsDeVie - attaquant.attaque;

        console.log(
            attaquant.nom + " touche son adversaire et inflige "
            + attaquant.attaque + " dégâts"
        );

        console.log(
            defenseur.nom + " possède encore "
            + defenseur.pointsDeVie + " PV"
        );

    } else {

        console.log(attaquant.nom + " rate son attaque ");
    }
}



// DÉBUT DU COMBAT


console.log("DÉBUT DU COMBAT");

console.log(
    combattant1.nom + " possède "
    + combattant1.pointsDeVie + " PV"
);

console.log(
    combattant2.nom + " possède "
    + combattant2.pointsDeVie + " PV"
);


// BOUCLE DU COMBAT

while (
    combattant1.pointsDeVie > 0 &&
    combattant2.pointsDeVie > 0
) {


    attaquer(combattant1, combattant2);

    
    if (combattant2.pointsDeVie > 0) {

      
        attaquer(combattant2, combattant1);
    }
}



// RÉSULTAT

console.log("FIN DU COMBAT");

if (combattant1.pointsDeVie > 0) {

    console.log(
        "Le vainqueur est " + combattant1.nom
    );

} else {

    console.log(
        "Le vainqueur est " + combattant2.nom
    );
}