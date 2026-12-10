//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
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


// --- tangram : pentomino - defi-021
export const targetSolution = {
    "pantomino-001-Coin": { x: 349, y: 86, angle:90 },
    "pantomino-002-TMajuscule": { x: 199, y: 86, angle:0 },
    "pantomino-003-Ldroit": { x: 19, y: 229, angle:270, isFlipped: true, isFixed: true },
    "pantomino-004-Aplein": { x: 153, y: 229, angle:90 },
    "pantomino-005-Biscornu": { x: 358, y: 219, angle:180 },
    "pantomino-006-DoubleV": { x: 120, y: 85, angle:0 },
    "pantomino-007-Chaise": { x: 81, y: 86, angle:0 },
    "pantomino-008-Croix": { x: 280, y: 164, angle:450 },
    "pantomino-009-TMinuscule": { x: 232, y: 267, angle:180 },
    "pantomino-010-Uluberlu": { x: 278, y: 118, angle:180 },
    "pantomino-011-Zebulon": { x: 161, y: 165, angle:0 },
    "pantomino-012-Barre": { x: 357, y: 166, angle:450, isFixed: true }
};
