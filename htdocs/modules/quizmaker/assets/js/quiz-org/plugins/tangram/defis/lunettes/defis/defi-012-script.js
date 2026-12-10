//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 1.4,
/*
    zoomDefi : 1,
    angleDeRotation : 22.5,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : 'blue',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'green',
    globalStroke : "#000000",
    globalStrokeWidth : "2px",
    
    //Fond du svg avec juste une couleur de fond
    //couleurSVGBackground : "darkseagreen",

    //ou bien : Fond du svg avec deux couleur en d�grad� linear ou radial
    couleurSVGBackground : {
        type: "linear",
        angle: 45,
        colors: ["tan", "antiquewhite"]
    },
*/
}


// --- tangram : lunettes - defi-012
export const targetSolution = {
    "lunette-001-demiCercle": { x: 266, y: 185, angle: 60 },
    "lunette-002-demiCercle": { x: 147, y: 183, angle: 300 },
    "lunette-003-2Convexes": { x: 293, y: 306, angle: 60, isFixed: true },
    "lunette-004-2Convexes": { x: 208, y: 306, angle: 300, isFixed: true },
    "lunette-005-1Concave1Convexe": { x: 351, y: 67, angle: 300 },
    "lunette-006-PetitConcave": { x: 356, y: 129, angle: 240 },
    "lunette-007-GrandConcave": { x: 137, y: 82, angle: 120, isFlipped: true }
};
