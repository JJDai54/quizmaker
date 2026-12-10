// config.js
export let langueActuelle = 'fr';
export let activeTangram = 'classic'; // - hexagone
export let activeSolution = 'defi-001';



 
/*
export let activeTangram = 'rectangle'; // Valeur par défaut
export let activeSolution = 'defi-001'; // Valeur par défaut
*/

export function setActiveTangram(nouveauTangram) {
    activeTangram = nouveauTangram;
}

export function setActiveSolution(nouvelleSolution) {
    activeSolution = nouvelleSolution;
}


export const niveauxDifficulte = {
    facile:    { toleranceXY: 35, toleranceAngle: 15, toleranceGeometrique: 350},
    moyen:     { toleranceXY: 20, toleranceAngle: 10, toleranceGeometrique: 250},
    difficile: { toleranceXY: 10, toleranceAngle:  5, toleranceGeometrique: 150},
    expert:    { toleranceXY:  8, toleranceAngle:  3, toleranceGeometrique: 200}
};

// Valeurs par défaut initiales
export let toleranceXY = niveauxDifficulte.moyen.toleranceXY;
export let toleranceAngle = niveauxDifficulte.moyen.toleranceAngle;
export let toleranceGeometrique = niveauxDifficulte.moyen.toleranceGeometrique;
export let snapThreshold = 24; //magnetisme

export function changerDifficulte(nomNiveau) {
    if (niveauxDifficulte[nomNiveau]) {
        toleranceXY = niveauxDifficulte[nomNiveau].toleranceXY;
        toleranceAngle = niveauxDifficulte[nomNiveau].toleranceAngle;
        console.log(`Difficulté changée : ${nomNiveau}`);
    }
}

