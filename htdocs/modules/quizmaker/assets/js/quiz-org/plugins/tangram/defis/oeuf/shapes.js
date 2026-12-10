const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    angleDeRotation : 22.5,
    zoomDefi : 1,
    orientationImg : 0,
    couleurPiecesMobiles : '#c8ab37',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'rosybrown',
    couleurApplicationMode : 0,
    globalStroke : "#996600",
    globalStrokeWidth : "1px",
    couleurSVGBackground : {
        type: "linear",
        angle: 45,
        colors: ["tan", "antiquewhite"]
    },
    bravoColor : "#006600",
}

const styleDefautPiece = {
    stroke: tangramConfig.globalStroke,
    "stroke-width": tangramConfig.globalStrokeWidth,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "paint-order": "fill markers stroke"
};

function creerElementSVG(nomTag, attributs) {
    let element = document.createElementNS(svgNS, nomTag);
    for (let cle in attributs) {
        element.setAttribute(cle, attributs[cle]);
    }
    return element;
}

function calculerCentrePiece(points) {
    if (!points || points.length === 0) return { centerX: 0, centerY: 0 };
    let twiceArea = 0, cx = 0, cy = 0, n = points.length;
    for (let i = 0; i < n; i++) {
        let p1 = points[i], p2 = points[(i + 1) % n];
        let cross = (p1.x * p2.y) - (p2.x * p1.y);
        twiceArea += cross;
        cx += (p1.x + p2.x) * cross;
        cy += (p1.y + p2.y) * cross;
    }
    let area = twiceArea * 0.5;
    if (Math.abs(area) < 1e-5) {
        let minX = Math.min(...points.map(p => p.x)), maxX = Math.max(...points.map(p => p.x));
        let minY = Math.min(...points.map(p => p.y)), maxY = Math.max(...points.map(p => p.y));
        return { centerX: (minX + maxX) / 2, centerY: (minY + maxY) / 2 };
    }
    let cxResult = isNaN(cx / (6 * area)) ? 0 : cx / (6 * area);
    let cyResult = isNaN(cy / (6 * area)) ? 0 : cy / (6 * area);
    return { centerX: cxResult, centerY: cyResult };
}

export function initialiserPieces(svgContainer) {

    // 0. Pièce oeuf-001-HuitiemePetitCercle
    const p0 = creerElementSVG("path", {
        id: "oeuf-001-HuitiemePetitCercle",
        class: "tangram-piece",
        d: "M 0.13227231,0.140151 30.181741,0.136221 60.231209,0.132291 c -0.04472,7.7693114 -1.555982,15.17396 -4.533792,22.213949 -2.97781,7.039989 -7.422167,13.715317 -13.333071,20.025984 L 21.248309,21.256187 Z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 1. Pièce oeuf-002-HuitiemePetitCercle
    const p1 = creerElementSVG("path", {
        id: "oeuf-002-HuitiemePetitCercle",
        class: "tangram-piece",
        d: "M 0.13227231,0.140151 30.181741,0.136221 60.231209,0.132291 c -0.04472,7.7693114 -1.555982,15.17396 -4.533792,22.213949 -2.97781,7.039989 -7.422167,13.715317 -13.333071,20.025984 L 21.248309,21.256187 Z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 2. Pièce oeuf-003-ArcRectangle
    const p2 = creerElementSVG("path", {
        id: "oeuf-003-ArcRectangle",
        class: "tangram-piece",
        d: "m 0.132291,0.132291 15.009483,2e-6 15.00949,-1e-6 15.00948,9e-6 15.00949,1e-6 c -0.54147,17.035432 -2.80565,32.953005 -6.33704,47.650244 -3.53138,14.697246 -8.32997,28.174155 -13.94028,40.328255 -5.61032,12.154089 -12.03236,22.985379 -18.81062,32.391369 -6.77828,9.406 -13.91278,17.3867 -20.948022,23.83964 L 0.133777,108.28944 0.133282,72.237061 0.132786,36.184673 Z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 3. Pièce oeuf-004-ArcRectangle
    const p3 = creerElementSVG("path", {
        id: "oeuf-004-ArcRectangle",
        class: "tangram-piece",
        d: "m 0.132291,0.132291 15.009483,2e-6 15.00949,-1e-6 15.00948,9e-6 15.00949,1e-6 c -0.54147,17.035432 -2.80565,32.953005 -6.33704,47.650244 -3.53138,14.697246 -8.32997,28.174155 -13.94028,40.328255 -5.61032,12.154089 -12.03236,22.985379 -18.81062,32.391369 -6.77828,9.406 -13.91278,17.3867 -20.948022,23.83964 L 0.133777,108.28944 0.133282,72.237061 0.132786,36.184673 Z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 4. Pièce oeuf-005-GrandTriangle
    const p4 = creerElementSVG("path", {
        id: "oeuf-005-GrandTriangle",
        class: "tangram-piece",
        d: "m 0.132291,0.132291 h 25.43958 25.43959 25.43959 25.439579 l -25.426929,25.41361 -25.42694,25.4136 -25.42694,25.41361 -25.42693,25.413599 -0.0126,-25.413599 -0.0127,-25.41361 -0.0127,-25.4136 z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 5. Pièce oeuf-006-GrandTriangle
    const p5 = creerElementSVG("path", {
        id: "oeuf-006-GrandTriangle",
        class: "tangram-piece",
        d: "m 0.132291,0.132291 h 25.43958 25.43959 25.43959 25.439579 l -25.426929,25.41361 -25.42694,25.4136 -25.42694,25.41361 -25.42693,25.413599 -0.0126,-25.413599 -0.0127,-25.41361 -0.0127,-25.4136 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 6. Pièce oeuf-007-QuartDeCouronne
    const p6 = creerElementSVG("path", {
        id: "oeuf-007-QuartDeCouronne",
        class: "tangram-piece",
        d: "m 76.267231,67.746572 c 4.11596,-4.59669 7.78496,-9.57877 10.97243,-14.85178 3.18746,-5.27301 5.8934,-10.83696 8.08323,-16.5974 2.18983,-5.76045 3.86356,-11.717387 4.986609,-17.776387 1.12305,-6.058994 1.69543,-12.2200435 1.68256,-18.3887135 H 87.264001 72.535931 57.807871 43.079811 L 32.342931,10.868481 21.606051,21.604665 10.869171,32.340852 0.1322915,43.077032 v 14.72795 14.72794 14.72795 14.727948 c 4.15182,0 9.32961,-0.26743 15.1750395,-1.13676 5.84542,-0.869328 12.35847,-2.340548 19.18083,-4.748118 6.82235,-2.40757 13.95401,-5.7515 21.03663,-10.36624 7.08262,-4.61474 14.11621,-10.5003 20.74244,-17.99113 z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 7. Pièce oeuf-008-QuartDeCouronne
    const p7 = creerElementSVG("path", {
        id: "oeuf-008-QuartDeCouronne",
        class: "tangram-piece",
        d: "m 76.267231,67.746572 c 4.11596,-4.59669 7.78496,-9.57877 10.97243,-14.85178 3.18746,-5.27301 5.8934,-10.83696 8.08323,-16.5974 2.18983,-5.76045 3.86356,-11.717387 4.986609,-17.776387 1.12305,-6.058994 1.69543,-12.2200435 1.68256,-18.3887135 H 87.264001 72.535931 57.807871 43.079811 L 32.342931,10.868481 21.606051,21.604665 10.869171,32.340852 0.1322915,43.077032 v 14.72795 14.72794 14.72795 14.727948 c 4.15182,0 9.32961,-0.26743 15.1750395,-1.13676 5.84542,-0.869328 12.35847,-2.340548 19.18083,-4.748118 6.82235,-2.40757 13.95401,-5.7515 21.03663,-10.36624 7.08262,-4.61474 14.11621,-10.5003 20.74244,-17.99113 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 8. Pièce oeuf-009-PetitTriangle
    const p8 = creerElementSVG("path", {
        id: "oeuf-009-PetitTriangle",
        class: "tangram-piece",
        d: "m 60.438541,0.1322915 -15.07657,15.0765495 -15.07656,15.076561 -15.07656,15.07656 -15.0765595,15.07656 1.1e-4,-15.07645 1.1e-4,-15.07644 1.2e-4,-15.076441 1.1e-4,-15.0764395 15.0764495,-1.2e-4 15.07645,-1.1e-4 15.07645,-1.2e-4 z",
        fill: "#ff00ff",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 0.13, y: 0.14}, {x: 30.18, y: 0.14}, {x: 60.23, y: 0.13}, {x: 55.7, y: 22.35}, {x: 42.36, y: 42.37}, {x: 21.25, y: 21.26}];
    const pts1 = [{x: 0.13, y: 0.14}, {x: 30.18, y: 0.14}, {x: 60.23, y: 0.13}, {x: 55.7, y: 22.35}, {x: 42.36, y: 42.37}, {x: 21.25, y: 21.26}];
    const pts2 = [{x: 0.13, y: 0.13}, {x: 15.14, y: 0.13}, {x: 30.15, y: 0.13}, {x: 45.16, y: 0.13}, {x: 60.17, y: 0.13}, {x: 53.83, y: 47.78}, {x: 39.89, y: 88.11}, {x: 21.08, y: 120.5}, {x: 0.13, y: 144.34}, {x: 0.13, y: 108.29}, {x: 0.13, y: 72.24}, {x: 0.13, y: 36.18}];
    const pts3 = [{x: 0.13, y: 0.13}, {x: 15.14, y: 0.13}, {x: 30.15, y: 0.13}, {x: 45.16, y: 0.13}, {x: 60.17, y: 0.13}, {x: 53.83, y: 47.78}, {x: 39.89, y: 88.11}, {x: 21.08, y: 120.5}, {x: 0.13, y: 144.34}, {x: 0.13, y: 108.29}, {x: 0.13, y: 72.24}, {x: 0.13, y: 36.18}];
    const pts4 = [{x: 0.13, y: 0.13}, {x: 25.57, y: 0.13}, {x: 51.01, y: 0.13}, {x: 76.45, y: 0.13}, {x: 101.89, y: 0.13}, {x: 76.46, y: 25.55}, {x: 51.04, y: 50.96}, {x: 25.61, y: 76.37}, {x: 0.18, y: 101.79}, {x: 0.17, y: 76.37}, {x: 0.16, y: 50.96}, {x: 0.14, y: 25.55}];
    const pts5 = [{x: 0.13, y: 0.13}, {x: 25.57, y: 0.13}, {x: 51.01, y: 0.13}, {x: 76.45, y: 0.13}, {x: 101.89, y: 0.13}, {x: 76.46, y: 25.55}, {x: 51.04, y: 50.96}, {x: 25.61, y: 76.37}, {x: 0.18, y: 101.79}, {x: 0.17, y: 76.37}, {x: 0.16, y: 50.96}, {x: 0.14, y: 25.55}];
    const pts6 = [{x: 76.27, y: 67.75}, {x: 87.24, y: 52.89}, {x: 95.32, y: 36.3}, {x: 100.31, y: 18.52}, {x: 101.99, y: 0.13}, {x: 87.26, y: 0.13}, {x: 72.54, y: 0.13}, {x: 57.81, y: 0.13}, {x: 43.08, y: 0.13}, {x: 32.34, y: 10.87}, {x: 21.61, y: 21.6}, {x: 10.87, y: 32.34}, {x: 0.13, y: 43.08}, {x: 0.13, y: 57.8}, {x: 0.13, y: 72.53}, {x: 0.13, y: 87.26}, {x: 0.13, y: 101.99}, {x: 15.31, y: 100.85}, {x: 34.49, y: 96.1}, {x: 55.52, y: 85.74}, {x: 76.27, y: 67.75}];
    const pts7 = [{x: 76.27, y: 67.75}, {x: 87.24, y: 52.89}, {x: 95.32, y: 36.3}, {x: 100.31, y: 18.52}, {x: 101.99, y: 0.13}, {x: 87.26, y: 0.13}, {x: 72.54, y: 0.13}, {x: 57.81, y: 0.13}, {x: 43.08, y: 0.13}, {x: 32.34, y: 10.87}, {x: 21.61, y: 21.6}, {x: 10.87, y: 32.34}, {x: 0.13, y: 43.08}, {x: 0.13, y: 57.8}, {x: 0.13, y: 72.53}, {x: 0.13, y: 87.26}, {x: 0.13, y: 101.99}, {x: 15.31, y: 100.85}, {x: 34.49, y: 96.1}, {x: 55.52, y: 85.74}, {x: 76.27, y: 67.75}];
    const pts8 = [{x: 60.44, y: 0.13}, {x: 45.36, y: 15.21}, {x: 30.29, y: 30.29}, {x: 15.21, y: 45.36}, {x: 0.13, y: 60.44}, {x: 0.13, y: 45.36}, {x: 0.13, y: 30.29}, {x: 0.13, y: 15.21}, {x: 0.13, y: 0.13}, {x: 15.21, y: 0.13}, {x: 30.29, y: 0.13}, {x: 45.36, y: 0.13}];

    // Calcul unique des centres géométriques
    const c0 = calculerCentrePiece(pts0);
    const c1 = calculerCentrePiece(pts1);
    const c2 = calculerCentrePiece(pts2);
    const c3 = calculerCentrePiece(pts3);
    const c4 = calculerCentrePiece(pts4);
    const c5 = calculerCentrePiece(pts5);
    const c6 = calculerCentrePiece(pts6);
    const c7 = calculerCentrePiece(pts7);
    const c8 = calculerCentrePiece(pts8);

    // Tableau de retour
    return [
        {
            id: "oeuf-001-HuitiemePetitCercle", type: "oeuf-001-HuitiemePetitCercle".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "oeuf-002-HuitiemePetitCercle", type: "oeuf-002-HuitiemePetitCercle".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "oeuf-003-ArcRectangle", type: "oeuf-003-ArcRectangle".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "oeuf-004-ArcRectangle", type: "oeuf-004-ArcRectangle".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "oeuf-005-GrandTriangle", type: "oeuf-005-GrandTriangle".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "oeuf-006-GrandTriangle", type: "oeuf-006-GrandTriangle".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "oeuf-007-QuartDeCouronne", type: "oeuf-007-QuartDeCouronne".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "oeuf-008-QuartDeCouronne", type: "oeuf-008-QuartDeCouronne".split('-')[2], element: p7, points: pts7,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c7.centerX, centerY: c7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "oeuf-009-PetitTriangle", type: "oeuf-009-PetitTriangle".split('-')[2], element: p8, points: pts8,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c8.centerX, centerY: c8.centerY, couleurBase: p8.getAttribute("fill") 
        }
    ];

}
