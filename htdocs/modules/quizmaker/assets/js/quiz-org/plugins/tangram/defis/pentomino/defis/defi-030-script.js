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

// --- tangram : pentomino - defi-030
export const targetSolution = {
    "pantomino-001-Coin": { x: 231, y: 291, angle:270 },
    "pantomino-002-TMajuscule": { x: 160, y: 53, angle:0 },
    "pantomino-003-Ldroit": { x: 13, y: 299, angle:0, isMasked: true },
    "pantomino-004-Aplein": { x: 125, y: 68, angle:180, isFlipped: true },
    "pantomino-005-Biscornu": { x: 50, y: 196, angle:0, isMasked: true },
    "pantomino-006-DoubleV": { x: 216, y: 53, angle:270 },
    "pantomino-007-Chaise": { x: 223, y: 122, angle:0, isFlipped: true },
    "pantomino-008-Croix": { x: 301, y: 263, angle:-1440 },
    "pantomino-009-TMinuscule": { x: 217, y: 242, angle:270, isFlipped: true },
    "pantomino-010-Uluberlu": { x: 357, y: 277, angle:270 },
    "pantomino-011-Zebulon": { x: 15, y: 195, angle:90, isMasked: true },
    "pantomino-012-Barre": { x: 231, y: 158, angle:-990 }
};
