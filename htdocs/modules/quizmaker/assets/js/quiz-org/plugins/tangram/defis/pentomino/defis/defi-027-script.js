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

// --- tangram : pentomino - defi-027
export const targetSolution = {
    "pantomino-001-Coin": { x: 316, y: 179, angle:180 },
    "pantomino-002-TMajuscule": { x: 167, y: 95, angle:270 },
    "pantomino-003-Ldroit": { x: 254, y: 46, angle:0 },
    "pantomino-004-Aplein": { x: 11, y: 158, angle:0, isMasked: true },
    "pantomino-005-Biscornu": { x: 282, y: 88, angle:270 },
    "pantomino-006-DoubleV": { x: 168, y: 152, angle:270 },
    "pantomino-007-Chaise": { x: 211, y: 18, angle:270, isFlipped: true },
    "pantomino-008-Croix": { x: 182, y: 222, angle:-1440 },
    "pantomino-009-TMinuscule": { x: -49, y: 218, angle:270, isFlipped: true, isMasked: true },
    "pantomino-010-Uluberlu": { x: 182, y: 292, angle:0 },
    "pantomino-011-Zebulon": { x: 253, y: 152, angle:0, isFlipped: true },
    "pantomino-012-Barre": { x: -77, y: 207, angle:-990, isMasked: true }
};
