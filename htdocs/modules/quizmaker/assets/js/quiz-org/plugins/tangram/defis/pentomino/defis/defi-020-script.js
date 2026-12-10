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


// --- tangram : pentomino - defi-020
export const targetSolution = {
    "pantomino-001-Coin": { x: 357, y: 213, angle:180 },
    "pantomino-002-TMajuscule": { x: 192, y: 81, angle:270 },
    "pantomino-003-Ldroit": { x: 365, y: 182, angle:90, isFlipped: true },
    "pantomino-004-Aplein": { x: 106, y: 214, angle:270, isFixed: true },
    "pantomino-005-Biscornu": { x: 286, y: 118, angle:180 },
    "pantomino-006-DoubleV": { x: 129, y: 182, angle:0 },
    "pantomino-007-Chaise": { x: 279, y: 182, angle:270 },
    "pantomino-008-Croix": { x: 208, y: 142, angle:0 },
    "pantomino-009-TMinuscule": { x: 35, y: 111, angle:270 },
    "pantomino-010-Uluberlu": { x: 114, y: 79, angle:270 },
    "pantomino-011-Zebulon": { x: 365, y: 63, angle:0, isFlipped: true, isFixed: true },
    "pantomino-012-Barre": { x: 246, y: 63, angle:0 }
};

