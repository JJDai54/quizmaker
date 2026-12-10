//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.8,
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

// --- tangram : pentomino - defi-031
export const targetSolution = {
    "pantomino-001-Coin": { x: 167, y: 132, angle:45 },
    "pantomino-002-TMajuscule": { x: 217, y: 238, angle:225 },
    "pantomino-003-Ldroit": { x: 323, y: 78, angle:315 },
    "pantomino-004-Aplein": { x: 408, y: 92, angle:225 },
    "pantomino-005-Biscornu": { x: 182, y: 176, angle:135 },
    "pantomino-006-DoubleV": { x: 295, y: 136, angle:315 },
    "pantomino-007-Chaise": { x: 45, y: 30, angle:0, isMasked: true },
    "pantomino-008-Croix": { x: 102, y: 189, angle:-1035 },
    "pantomino-009-TMinuscule": { x: 266, y: 222, angle:135, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 63, y: 245, angle:45 },
    "pantomino-011-Zebulon": { x: 14, y: 15, angle:90, isFlipped: true, isMasked: true },
    "pantomino-012-Barre": { x: -56, y: 85, angle:-990, isMasked: true }
};
