//-------------------------------------------------------
// valeurs individualis�es si besoin pour chaque solution
//-------------------------------------------------------
export const defiConfig = {
    zoomDefi : 0.7,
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

// --- tangram : pentomino - defi-017
export const targetSolution = {
    "pantomino-001-Coin": { x: 45, y: 216, angle:270 },
    "pantomino-002-TMajuscule": { x: 45, y: 161, angle:0 },
    "pantomino-003-Ldroit": { x: 198, y: 242, angle:180, isFlipped: true },
    "pantomino-004-Aplein": { x: 359, y: 162, angle:0, isFlipped: true },
    "pantomino-005-Biscornu": { x: 420, y: 199, angle:90, isFlipped: true },
    "pantomino-006-DoubleV": { x: 94, y: 204, angle:180, isFixed: true },
    "pantomino-007-Chaise": { x: 160, y: 168, angle:270, isFlipped: true },
    "pantomino-008-Croix": { x: 229, y: 162, angle:0, isFixed: true },
    "pantomino-009-TMinuscule": { x: 137, y: 161, angle:0 },
    "pantomino-010-Uluberlu": { x: 414, y: 156, angle:180 },
    "pantomino-011-Zebulon": { x: 290, y: 162, angle:90, isFlipped: true },
    "pantomino-012-Barre": { x: 322, y: 255, angle:0 }
};
