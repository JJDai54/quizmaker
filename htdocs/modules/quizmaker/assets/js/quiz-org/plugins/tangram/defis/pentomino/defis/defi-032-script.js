//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.7,
    angleDeRotation : 45,
/*
    zoomDefi : 1,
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

// --- tangram : pentomino - defi-032
export const targetSolution = {
    "pantomino-001-Coin": { x: 334, y: 285, angle:225 },
    "pantomino-002-TMajuscule": { x: 29, y: 281, angle:0, isMasked: true },
    "pantomino-003-Ldroit": { x: 275, y: 249, angle:225, isFlipped: true },
    "pantomino-004-Aplein": { x: 129, y: 57, angle:225, isFlipped: true },
    "pantomino-005-Biscornu": { x: 31, y: 280, angle:0, isMasked: true },
    "pantomino-006-DoubleV": { x: 178, y: 132, angle:225 },
    "pantomino-007-Chaise": { x: 243, y: 178, angle:315, isFlipped: true },
    "pantomino-008-Croix": { x: 236, y: 81, angle:-1035 },
    "pantomino-009-TMinuscule": { x: 18, y: 287, angle:90, isFlipped: true, isMasked: true },
    "pantomino-010-Uluberlu": { x: 271, y: 59, angle:225 },
    "pantomino-011-Zebulon": { x: 149, y: 82, angle:135, isFlipped: true },
    "pantomino-012-Barre": { x: 246, y: 198, angle:-1035 }
};
