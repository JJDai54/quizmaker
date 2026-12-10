//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.5,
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

// --- tangram : pentomino - defi-034
export const targetSolution = {
    "pantomino-001-Coin": { x: 257, y: 38, angle:0 },
    "pantomino-002-TMajuscule": { x: 32, y: 307, angle:0, isMasked: true },
    "pantomino-003-Ldroit": { x: 257, y: 82, angle:90, isFlipped: true },
    "pantomino-004-Aplein": { x: 263, y: 281, angle:0, isFlipped: true },
    "pantomino-005-Biscornu": { x: 257, y: 135, angle:180, isFlipped: true },
    "pantomino-006-DoubleV": { x: 249, y: 215, angle:270 },
    "pantomino-007-Chaise": { x: 253, y: 81, angle:0, isFlipped: true },
    "pantomino-008-Croix": { x: 27, y: 277, angle:-1440, isMasked: true },
    "pantomino-009-TMinuscule": { x: 263, y: 264, angle:90, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 258, y: 325, angle:0 },
    "pantomino-011-Zebulon": { x: 256, y: 171, angle:0, isFlipped: true },
    "pantomino-012-Barre": { x: -75, y: 199, angle:-630, isMasked: true }
};
