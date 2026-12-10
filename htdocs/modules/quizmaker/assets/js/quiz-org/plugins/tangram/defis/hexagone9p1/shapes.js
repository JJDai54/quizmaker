const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    zoomDefi : 1,
    angleDeRotation : 30,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : 'blue',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'green',
    globalStroke : "green",
    globalStrokeWidth : "1px",
    
    //Fond du svg avec juste une couleur de fond
    //couleurSVGBackground : "darkseagreen",

    //ou bien : Fond du svg avec deux couleur en dégradé linear ou radial
    couleurSVGBackground : {
        type: "linear",
        angle: 45,
        colors: ["tan", "antiquewhite"]
    },
    bravoColor : "#006600",
}

const styleDefautPiece = {
    stroke: `${tangramConfig.globalStroke}`,
    "stroke-width": `${tangramConfig.globalStrokeWidth}`,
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

    // 0. Pièce Hexagone-001-Losange
    const p0 = creerElementSVG("path", {
        id: "Hexagone-001-Losange",
        class: "tangram-piece",
        d: "m 33.11505,0.1322915 16.491387,2.5e-6 16.491388,2.5e-6 16.491387,2.5e-6 16.491388,2.5e-6 -8.245693,14.2819595 -8.245692,14.28196 -8.245693,14.28196 -8.245692,14.28196 -16.491387,-3e-6 -16.491387,-2e-6 -16.491387,-3e-6 -16.49138719,-2e-6 8.24569209,-14.28196 8.2456921,-14.28196 8.245692,-14.28196 z",
        fill: "#c8c4b7",
        ...styleDefautPiece

    });

    // 1. Pièce Hexagone-002-DoubleLosange
    const p1 = creerElementSVG("path", {
        id: "Hexagone-002-DoubleLosange",
        class: "tangram-piece",
        d: "M 0.13228181,57.260131 8.3779769,42.978171 16.623672,28.696211 24.869367,14.414251 33.115062,0.1322915 h 16.491383 16.491383 16.491383 16.491383 l 8.245686,14.2819575 8.24569,14.281957 8.24568,14.281958 8.24569,14.281957 -8.24569,14.28196 -8.24568,14.281959 -8.24569,14.28196 -8.245686,14.28196 L 90.834903,100.106 82.589211,85.82404 74.34352,71.542081 l -8.245691,-14.28196 -16.491387,2e-6 -16.491387,3e-6 -16.491386,2e-6 z",
        fill: "#ffd5d5",
        ...styleDefautPiece

    });

    // 2. Pièce Hexagone-003-Trapeze
    const p2 = creerElementSVG("path", {
        id: "Hexagone-003-Trapeze",
        class: "tangram-piece",
        d: "M 132.06336,0.1322915 H 99.08059 66.097821 33.115051 0.13228181 l 8.24569999,14.2819595 8.2456952,14.28195 8.245697,14.28196 8.245697,14.28196 h 16.491381 16.49138 l 16.491381,1e-5 h 16.49138 l 8.245687,-14.28196 8.2457,-14.28196 8.24569,-14.28196 z",
        fill: "#ff0000",
        ...styleDefautPiece

    });

    // 3. Pièce Hexagone-004-Trapeze
    const p3 = creerElementSVG("path", {
        id: "Hexagone-004-Trapeze",
        class: "tangram-piece",
        d: "m 0.22913555,0.1322915 8.24568995,14.2819595 8.2457005,14.28196 8.24569,14.281959 8.24569,14.28196 h 16.491388 16.491389 16.491388 16.491388 l 8.245691,-14.28196 8.24569,-14.281959 8.2457,-14.28196 8.24569,-14.2819595 H 99.177455 66.194682 33.211906 Z",
        fill: "#cdde87",
        ...styleDefautPiece

    });

    // 4. Pièce Hexagone-005-Tarabiscote
    const p4 = creerElementSVG("path", {
        id: "Hexagone-005-Tarabiscote",
        class: "tangram-piece",
        d: "M 0.13228181,0.1322915 16.623672,28.696205 l 16.49139,28.563914 16.49139,28.56391 16.4914,28.563911 h 16.49138 16.49138 l 16.491378,1e-5 h 16.49138 l 8.24569,-14.28196 8.24569,-14.281961 8.2457,-14.28195 8.24569,-14.28196 H 148.55476 132.06338 115.57199 99.080622 l -8.2457,-14.28196 -8.24569,-14.281954 -8.24569,-14.281958 -8.24569,-14.2819555 h -16.4914 -16.49139 -16.49139 z",
        fill: "#ffaaaa",
        ...styleDefautPiece

    });

    // 5. Pièce Hexagone-006-Parallelogramme
    const p5 = creerElementSVG("path", {
        id: "Hexagone-006-Parallelogramme",
        class: "tangram-piece",
        d: "m 33.211896,57.26012 32.98277,-3e-6 32.98277,-2e-6 32.982784,-3e-6 32.98277,-2e-6 L 156.8973,42.978155 148.6516,28.6962 140.40591,14.414246 132.16022,0.1322915 H 99.177446 66.194676 33.211906 0.22913557 l 8.24569003,14.2819565 8.2456904,14.281957 8.24569,14.281958 z",
        fill: "#ffccaa",
        ...styleDefautPiece

    });

    // 6. Pièce Hexagone-007-PetitTriangle
    const p6 = creerElementSVG("path", {
        id: "Hexagone-007-PetitTriangle",
        class: "tangram-piece",
        d: "m 0.22913554,0.1322915 h 16.49139046 16.49138 16.49139 16.49139 l -8.2457,14.2819595 -8.24569,14.28196 -8.2457,14.28196 -8.24569,14.28196 -8.24569,-14.28196 -8.2457,-14.28196 -8.2456905,-14.28196 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 7. Pièce Hexagone-008-PetitTriangle
    const p7 = creerElementSVG("path", {
        id: "Hexagone-008-PetitTriangle",
        class: "tangram-piece",
        d: "m 33.115088,57.260121 8.245687,-14.28196 8.245688,-14.28196 8.245687,-14.28195 8.245688,-14.2819595 H 49.606449 33.11506 16.623671 0.13228181 l 8.24570149,14.2819595 8.2457017,14.28195 8.245701,14.28196 z",
        fill: "#f6ffd5",
        ...styleDefautPiece

    });

    // 8. Pièce Hexagone-009-PetitTriangle
    const p8 = creerElementSVG("path", {
        id: "Hexagone-009-PetitTriangle",
        class: "tangram-piece",
        d: "M 66.194678,0.1322915 57.948985,14.414251 49.703293,28.696211 41.4576,42.978171 33.211908,57.260131 24.966215,42.978171 16.720522,28.696211 8.4748286,14.414251 0.22913559,0.1322915 H 16.720521 33.211907 49.703292 Z",
        fill: "#b3ff80",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 33.12, y: 0.13}, {x: 49.61, y: 0.13}, {x: 66.1, y: 0.13}, {x: 82.59, y: 0.13}, {x: 99.08, y: 0.13}, {x: 90.83, y: 14.41}, {x: 82.59, y: 28.7}, {x: 74.34, y: 42.98}, {x: 66.1, y: 57.26}, {x: 49.61, y: 57.26}, {x: 33.12, y: 57.26}, {x: 16.62, y: 57.26}, {x: 0.13, y: 57.26}, {x: 8.38, y: 42.98}, {x: 16.62, y: 28.7}, {x: 24.87, y: 14.41}];
    const pts1 = [{x: 0.13, y: 57.26}, {x: 8.38, y: 42.98}, {x: 16.62, y: 28.7}, {x: 24.87, y: 14.41}, {x: 33.12, y: 0.13}, {x: 49.61, y: 0.13}, {x: 66.1, y: 0.13}, {x: 82.59, y: 0.13}, {x: 99.08, y: 0.13}, {x: 107.33, y: 14.41}, {x: 115.57, y: 28.7}, {x: 123.82, y: 42.98}, {x: 132.06, y: 57.26}, {x: 123.82, y: 71.54}, {x: 115.57, y: 85.82}, {x: 107.33, y: 100.11}, {x: 99.08, y: 114.39}, {x: 90.83, y: 100.11}, {x: 82.59, y: 85.82}, {x: 74.34, y: 71.54}, {x: 66.1, y: 57.26}, {x: 49.61, y: 57.26}, {x: 33.12, y: 57.26}, {x: 16.62, y: 57.26}];
    const pts2 = [{x: 132.06, y: 0.13}, {x: 99.08, y: 0.13}, {x: 66.1, y: 0.13}, {x: 33.12, y: 0.13}, {x: 0.13, y: 0.13}, {x: 8.38, y: 14.41}, {x: 16.62, y: 28.7}, {x: 24.87, y: 42.98}, {x: 33.12, y: 57.26}, {x: 49.61, y: 57.26}, {x: 66.1, y: 57.26}, {x: 82.59, y: 57.26}, {x: 99.08, y: 57.26}, {x: 107.33, y: 42.98}, {x: 115.57, y: 28.7}, {x: 123.82, y: 14.41}];
    const pts3 = [{x: 0.23, y: 0.13}, {x: 8.47, y: 14.41}, {x: 16.72, y: 28.7}, {x: 24.97, y: 42.98}, {x: 33.21, y: 57.26}, {x: 49.7, y: 57.26}, {x: 66.19, y: 57.26}, {x: 82.69, y: 57.26}, {x: 99.18, y: 57.26}, {x: 107.42, y: 42.98}, {x: 115.67, y: 28.7}, {x: 123.91, y: 14.41}, {x: 132.16, y: 0.13}, {x: 99.18, y: 0.13}, {x: 66.19, y: 0.13}, {x: 33.21, y: 0.13}];
    const pts4 = [{x: 0.13, y: 0.13}, {x: 16.62, y: 28.7}, {x: 33.12, y: 57.26}, {x: 49.61, y: 85.82}, {x: 66.1, y: 114.39}, {x: 82.59, y: 114.39}, {x: 99.08, y: 114.39}, {x: 115.57, y: 114.39}, {x: 132.06, y: 114.39}, {x: 140.31, y: 100.11}, {x: 148.55, y: 85.82}, {x: 156.8, y: 71.54}, {x: 165.05, y: 57.26}, {x: 148.55, y: 57.26}, {x: 132.06, y: 57.26}, {x: 115.57, y: 57.26}, {x: 99.08, y: 57.26}, {x: 90.83, y: 42.98}, {x: 82.59, y: 28.7}, {x: 74.34, y: 14.41}, {x: 66.1, y: 0.13}, {x: 49.61, y: 0.13}, {x: 33.12, y: 0.13}, {x: 16.62, y: 0.13}];
    const pts5 = [{x: 33.21, y: 57.26}, {x: 66.19, y: 57.26}, {x: 99.18, y: 57.26}, {x: 132.16, y: 57.26}, {x: 165.14, y: 57.26}, {x: 156.9, y: 42.98}, {x: 148.65, y: 28.7}, {x: 140.41, y: 14.41}, {x: 132.16, y: 0.13}, {x: 99.18, y: 0.13}, {x: 66.19, y: 0.13}, {x: 33.21, y: 0.13}, {x: 0.23, y: 0.13}, {x: 8.47, y: 14.41}, {x: 16.72, y: 28.7}, {x: 24.97, y: 42.98}];
    const pts6 = [{x: 0.23, y: 0.13}, {x: 16.72, y: 0.13}, {x: 33.21, y: 0.13}, {x: 49.7, y: 0.13}, {x: 66.19, y: 0.13}, {x: 57.95, y: 14.41}, {x: 49.7, y: 28.7}, {x: 41.46, y: 42.98}, {x: 33.21, y: 57.26}, {x: 24.97, y: 42.98}, {x: 16.72, y: 28.7}, {x: 8.47, y: 14.41}];
    const pts7 = [{x: 33.12, y: 57.26}, {x: 41.36, y: 42.98}, {x: 49.61, y: 28.7}, {x: 57.85, y: 14.41}, {x: 66.1, y: 0.13}, {x: 49.61, y: 0.13}, {x: 33.12, y: 0.13}, {x: 16.62, y: 0.13}, {x: 0.13, y: 0.13}, {x: 8.38, y: 14.41}, {x: 16.62, y: 28.7}, {x: 24.87, y: 42.98}];
    const pts8 = [{x: 66.19, y: 0.13}, {x: 57.95, y: 14.41}, {x: 49.7, y: 28.7}, {x: 41.46, y: 42.98}, {x: 33.21, y: 57.26}, {x: 24.97, y: 42.98}, {x: 16.72, y: 28.7}, {x: 8.47, y: 14.41}, {x: 0.23, y: 0.13}, {x: 16.72, y: 0.13}, {x: 33.21, y: 0.13}, {x: 49.7, y: 0.13}];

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
            id: "Hexagone-001-Losange", type: "Hexagone-001-Losange".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 180,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "Hexagone-002-DoubleLosange", type: "Hexagone-002-DoubleLosange".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "Hexagone-003-Trapeze", type: "Hexagone-003-Trapeze".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "Hexagone-004-Trapeze", type: "Hexagone-004-Trapeze".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "Hexagone-005-Tarabiscote", type: "Hexagone-005-Tarabiscote".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "Hexagone-006-Parallelogramme", type: "Hexagone-006-Parallelogramme".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "Hexagone-007-PetitTriangle", type: "Hexagone-007-PetitTriangle".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "Hexagone-008-PetitTriangle", type: "Hexagone-008-PetitTriangle".split('-')[2], element: p7, points: pts7,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c7.centerX, centerY: c7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "Hexagone-009-PetitTriangle", type: "Hexagone-009-PetitTriangle".split('-')[2], element: p8, points: pts8,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c8.centerX, centerY: c8.centerY, couleurBase: p8.getAttribute("fill") 
        }
    ];
}
