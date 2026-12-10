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

// --- tangram : pentomino - defi-012
export const targetSolution = {
    "pantomino-001-Coin": { x: 76, y: 191, angle:270, isFixed: true },
    "pantomino-002-TMajuscule": { x: 406, y: 177, angle:90 },
    "pantomino-003-Ldroit": { x: 300, y: 93, angle:0, isFlipped: true },
    "pantomino-004-Aplein": { x: 209, y: 79, angle:90 },
    "pantomino-005-Biscornu": { x: 76, y: 128, angle:0, isFixed: true },
    "pantomino-006-DoubleV": { x: 392, y: 107, angle:90 },
    "pantomino-007-Chaise": { x: 111, y: 58, angle:90, isFlipped: true, isFixed: true },
    "pantomino-008-Croix": { x: 146, y: 163, angle:0 },
    "pantomino-009-TMinuscule": { x: 237, y: 142, angle:270, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 202, y: 178, angle:270 },
    "pantomino-011-Zebulon": { x: 321, y: 128, angle:90 },
    "pantomino-012-Barre": { x: 286, y: 233, angle:0 }
};
