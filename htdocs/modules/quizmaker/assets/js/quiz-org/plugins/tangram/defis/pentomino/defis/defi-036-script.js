//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.6,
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

// --- tangram : pentomino - defi-036
export const targetSolution = {
    "pantomino-001-Coin": { x: 271, y: 115, angle:90 },
    "pantomino-002-TMajuscule": { x: 260, y: 283, angle:90 },
    "pantomino-003-Ldroit": { x: 18, y: 108, angle:90, isFlipped: true, isMasked: true },
    "pantomino-004-Aplein": { x: 260, y: 320, angle:270 },
    "pantomino-005-Biscornu": { x: 18, y: 260, angle:90, isMasked: true },
    "pantomino-006-DoubleV": { x: 250, y: 230, angle:90 },
    "pantomino-007-Chaise": { x: 14, y: 122, angle:180, isFlipped: true, isMasked: true },
    "pantomino-008-Croix": { x: 249, y: 36, angle:-1440 },
    "pantomino-009-TMinuscule": { x: 213, y: 205, angle:270, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 250, y: 8, angle:180 },
    "pantomino-011-Zebulon": { x: 250, y: 141, angle:90, isFlipped: true },
    "pantomino-012-Barre": { x: -29, y: 253, angle:-990, isMasked: true }
};
