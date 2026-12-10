//--------------------------------------------------
// valeurs spécifiques au tangram : cercle - defi-012
//--------------------------------------------------
export const defiConfig = {
    angleDeRotation : 45,
    couleurPiecesMobiles : 'springgreen',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'green',
    couleurSVGBackground : {
    type: "linear",
    angle: 45,
    colors: ["#2c3e50", "#4ca1af"]
    },
/*
    zoomDefi : 1,
    orientationImg : 0,
    couleurApplicationMode : 0,
    globalStroke : "#000000",
    globalStrokeWidth : "2px",

*/
}

// --- tangram : cercle - defi-012
export const targetSolution = {
    "cercle-001-ArcRectangle": { x: 190, y: 35, angle: 270 },
    "cercle-002-ArcRectangle": { x: 244, y: 34, angle: 90, isFlipped: true },
    "cercle-003-TriangleArrondi": { x: 242, y: 283, angle: 26.5 },
    "cercle-004-TriangleArrondi": { x: 115, y: 284, angle: -27, isFlipped: true },
    "cercle-005-Triangle": { x: 168, y: 228, angle: -207 },
    "cercle-006-Triangle": { x: 267, y: 226, angle: 206.5, isFlipped: true },
    "cercle-007-Triangle": { x: 239, y: 140, angle: 270, isFlipped: true, isFixed: true },
    "cercle-008-Triangle": { x: 195, y: 140, angle: 90, isFixed: true },
    "cercle-009-ArcQuart": { x: 109, y: 88, angle: 37 },
    "cercle-010-ArcQuart": { x: 273, y: 86, angle: 322.5, isFlipped: true }
};
