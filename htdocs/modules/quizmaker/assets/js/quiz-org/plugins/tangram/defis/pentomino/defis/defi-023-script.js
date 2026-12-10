//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.7,

    angleDeRotation : 90,
/*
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

// --- tangram : pentomino - defi-023
export const targetSolution = {
    "pantomino-001-Coin": { x: 203, y: 223, angle:180 },
    "pantomino-002-TMajuscule": { x: 270, y: 222, angle:180 },
    "pantomino-003-Ldroit": { x: 23, y: 246, angle:180, isFlipped: true },
    "pantomino-004-Aplein": { x: 201, y: 122, angle:90 },
    "pantomino-005-Biscornu": { x: 123, y: 140, angle:90, isFlipped: true },
    "pantomino-006-DoubleV": { x: 411, y: 134, angle:270 },
    "pantomino-007-Chaise": { x: 79, y: 165, angle:270 },
    "pantomino-008-Croix": { x: 331, y: 196, angle:0 },
    "pantomino-009-TMinuscule": { x: 226, y: 171, angle:270 },
    "pantomino-010-Uluberlu": { x: 331, y: 159, angle:180 },
    "pantomino-011-Zebulon": { x: 147, y: 198, angle:0, isFlipped: true },
    "pantomino-012-Barre": { x: 300, y: 134, angle:0 }
};
