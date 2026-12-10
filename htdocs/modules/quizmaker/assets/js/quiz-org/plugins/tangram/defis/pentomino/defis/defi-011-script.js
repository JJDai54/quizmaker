//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.8,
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

// --- tangram : pentomino - defi-011
export const targetSolution = {
    "pantomino-001-Coin": { x: 108, y: 92, angle:0 },
    "pantomino-002-TMajuscule": { x: 143, y: 192, angle:180 },
    "pantomino-003-Ldroit": { x: 355, y: 220, angle:180, isFlipped: true },
    "pantomino-004-Aplein": { x: 326, y: 93, angle:0, isFlipped: true },
    "pantomino-005-Biscornu": { x: 186, y: 99, angle:90, isFlipped: true },
    "pantomino-006-DoubleV": { x: 200, y: 177, angle:180 },
    "pantomino-007-Chaise": { x: 109, y: 135, angle:180, isFlipped: true },
    "pantomino-008-Croix": { x: 390, y: 128, angle:-1440, isFixed: true },
    "pantomino-009-TMinuscule": { x: 278, y: 199, angle:0, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 390, y: 86, angle:180 },
    "pantomino-011-Zebulon": { x: 249, y: 92, angle:90, isFlipped: true },
    "pantomino-012-Barre": { x: 3, y: 162, angle:-990, isFixed: true }
};
