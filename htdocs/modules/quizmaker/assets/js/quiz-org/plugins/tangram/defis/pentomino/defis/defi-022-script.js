//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.5,
    angleDeRotation : 45,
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

// --- tangram : pentomino - defi-022
export const targetSolution = {
    "pantomino-001-Coin": { x: 378, y: 314, angle:225 },
    "pantomino-002-TMajuscule": { x: 284, y: 204, angle:45 },
    "pantomino-003-Ldroit": { x: 346, y: 280, angle:45 },
    "pantomino-004-Aplein": { x: 160, y: 97, angle:135, isFlipped: true },
    "pantomino-005-Biscornu": { x: 304, y: 232, angle:315 },
    "pantomino-006-DoubleV": { x: 248, y: 176, angle:45 },
    "pantomino-007-Chaise": { x: 332, y: 256, angle:135 },
    "pantomino-008-Croix": { x: 123, y: 49, angle:-1035 },
    "pantomino-009-TMinuscule": { x: 198, y: 178, angle:225, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 97, y: 33, angle:135 },
    "pantomino-011-Zebulon": { x: 200, y: 125, angle:45, isFlipped: true },
    "pantomino-012-Barre": { x: 163, y: 102, angle:-1035 }
};
