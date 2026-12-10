const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    zoomDefi : 1,
    angleDeRotation : 22.5,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : '#996600',
    couleurPiecesFixes : '#666600',
    couleurPiecesRetournees : '#669900',
    globalStroke : "#000000",
    globalStrokeWidth : "1px",
    
    //Fond du svg avec juste une couleur de fond
    //couleurSVGBackground : "darkseagreen",

    //ou bien : Fond du svg avec deux couleur en dégradé linear ou radial
    couleurSVGBackground : {
        type: "linear",
        angle: 45,
        colors: ["tan", "antiquewhite"]
    },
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

    // 0. Pièce pythagore-001-GranCarre
    const p0 = creerElementSVG("path", {
        id: "pythagore-001-GranCarre",
        class: "tangram-piece",
        d: "m 0.132292,0.132292 h 33.004914 33.004915 33.004914 33.004915 v 33.005439 33.00544 33.005439 33.00544 H 99.147035 66.142121 33.137206 0.132292 V 99.14861 66.143171 33.137731 Z",
        fill: "#ff8080",
        ...styleDefautPiece

    });

    // 1. Pièce pythagore-002-PetitCarre
    const p1 = creerElementSVG("path", {
        id: "pythagore-002-PetitCarre",
        class: "tangram-piece",
        d: "m 0.13339,0.132292 h 23.338 l 23.33799,1e-5 h 23.338 23.338 v 23.338737 23.338736 l 10e-6,23.338737 v 23.338736 l -23.1441,0.119868 -23.1441,0.119867 -23.1441,0.119868 L 0.90899,93.966718 0.71509,70.508112 0.52119,47.049505 0.32729,23.590899 Z",
        fill: "#c8ab37",
        ...styleDefautPiece

    });

    // 2. Pièce pythagore-003-GrandTriangle
    const p2 = creerElementSVG("path", {
        id: "pythagore-003-GrandTriangle",
        class: "tangram-piece",
        d: "m 0.132292,0.132292 h 33.005445 33.00545 33.00545 33.005453 L 99.148637,33.137734 66.143187,66.143179 33.137737,99.148619 0.132292,132.15406 V 99.148619 66.143179 33.137734 Z",
        fill: "#80b3ff",
        ...styleDefautPiece

    });

    // 3. Pièce pythagore-004-GrandTriangle
    const p3 = creerElementSVG("path", {
        id: "pythagore-004-GrandTriangle",
        class: "tangram-piece",
        d: "m 0.132292,0.132292 h 33.00545 33.00545 33.00545 33.005448 L 99.148642,33.137732 66.143192,66.143176 33.137742,99.148616 0.132292,132.15406 V 99.148616 66.143176 33.137732 Z",
        fill: "#0088aa",
        ...styleDefautPiece

    });

    // 4. Pièce pythagore-005-PetitTriangle
    const p4 = creerElementSVG("path", {
        id: "pythagore-005-PetitTriangle",
        class: "tangram-piece",
        d: "M 0.13229399,0.132292 H 23.470654 46.809014 l 23.33836,1e-5 h 23.33836 l -23.33801,23.33801 -23.338,23.338 -23.33801,23.33801 -23.33801001,23.33801 -3.5e-4,-23.33801 -3.5e-4,-23.33801 -3.6e-4,-23.33801 z",
        fill: "#aa87de",
        ...styleDefautPiece

    });

    // 5. Pièce pythagore-006-PetitTriangle
    const p5 = creerElementSVG("path", {
        id: "pythagore-006-PetitTriangle",
        class: "tangram-piece",
        d: "m 0.13229399,0.132292 h 23.33836001 23.33836 23.33836 23.33836 l -23.33801,23.33802 -23.33801,23.338 -23.338,23.33801 -23.33801001,23.338008 -3.5e-4,-23.338008 -3.6e-4,-23.33801 -3.5e-4,-23.33801 z",
        fill: "#5a2ca0",
        ...styleDefautPiece

    });

    // 6. Pièce pythagore-007-Parallelogramme
    const p6 = creerElementSVG("path", {
        id: "pythagore-007-Parallelogramme",
        class: "tangram-piece",
        d: "m 280.37986,0.132312 -23.33837,23.33837 -23.33837,23.33836 -23.33836,23.33837 -23.33837,23.338366 -46.67675,-1e-5 -46.676757,-10e-6 H 46.996133 L 0.31938112,93.485748 23.657751,70.147382 46.996113,46.809022 70.334483,23.470652 93.672853,0.132292 H 140.3496 l 46.67675,1e-5 h 46.67676 z",
        fill: "#00d400",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 0.13, y: 0.13}, {x: 33.14, y: 0.13}, {x: 66.14, y: 0.13}, {x: 99.15, y: 0.13}, {x: 132.15, y: 0.13}, {x: 132.15, y: 33.14}, {x: 132.15, y: 66.14}, {x: 132.15, y: 99.15}, {x: 132.15, y: 132.15}, {x: 99.15, y: 132.15}, {x: 66.14, y: 132.15}, {x: 33.14, y: 132.15}, {x: 0.13, y: 132.15}, {x: 0.13, y: 99.15}, {x: 0.13, y: 66.14}, {x: 0.13, y: 33.14}];
    const pts1 = [{x: 0.13, y: 0.13}, {x: 23.47, y: 0.13}, {x: 46.81, y: 0.13}, {x: 70.15, y: 0.13}, {x: 93.49, y: 0.13}, {x: 93.49, y: 23.47}, {x: 93.49, y: 46.81}, {x: 93.49, y: 70.15}, {x: 93.49, y: 93.49}, {x: 70.34, y: 93.61}, {x: 47.2, y: 93.73}, {x: 24.05, y: 93.85}, {x: 0.91, y: 93.97}, {x: 0.72, y: 70.51}, {x: 0.52, y: 47.05}, {x: 0.33, y: 23.59}];
    const pts2 = [{x: 0.13, y: 0.13}, {x: 33.14, y: 0.13}, {x: 66.14, y: 0.13}, {x: 99.15, y: 0.13}, {x: 132.15, y: 0.13}, {x: 99.15, y: 33.14}, {x: 66.14, y: 66.14}, {x: 33.14, y: 99.15}, {x: 0.13, y: 132.15}, {x: 0.13, y: 99.15}, {x: 0.13, y: 66.14}, {x: 0.13, y: 33.14}];
    const pts3 = [{x: 0.13, y: 0.13}, {x: 33.14, y: 0.13}, {x: 66.14, y: 0.13}, {x: 99.15, y: 0.13}, {x: 132.15, y: 0.13}, {x: 99.15, y: 33.14}, {x: 66.14, y: 66.14}, {x: 33.14, y: 99.15}, {x: 0.13, y: 132.15}, {x: 0.13, y: 99.15}, {x: 0.13, y: 66.14}, {x: 0.13, y: 33.14}];
    const pts4 = [{x: 0.13, y: 0.13}, {x: 23.47, y: 0.13}, {x: 46.81, y: 0.13}, {x: 70.15, y: 0.13}, {x: 93.49, y: 0.13}, {x: 70.15, y: 23.47}, {x: 46.81, y: 46.81}, {x: 23.47, y: 70.15}, {x: 0.13, y: 93.48}, {x: 0.13, y: 70.15}, {x: 0.13, y: 46.81}, {x: 0.13, y: 23.47}];
    const pts5 = [{x: 0.13, y: 0.13}, {x: 23.47, y: 0.13}, {x: 46.81, y: 0.13}, {x: 70.15, y: 0.13}, {x: 93.49, y: 0.13}, {x: 70.15, y: 23.47}, {x: 46.81, y: 46.81}, {x: 23.47, y: 70.15}, {x: 0.13, y: 93.48}, {x: 0.13, y: 70.15}, {x: 0.13, y: 46.81}, {x: 0.13, y: 23.47}];
    const pts6 = [{x: 280.38, y: 0.13}, {x: 257.04, y: 23.47}, {x: 233.7, y: 46.81}, {x: 210.36, y: 70.15}, {x: 187.03, y: 93.49}, {x: 140.35, y: 93.49}, {x: 93.67, y: 93.49}, {x: 47, y: 93.49}, {x: 0.32, y: 93.49}, {x: 23.66, y: 70.15}, {x: 47, y: 46.81}, {x: 70.33, y: 23.47}, {x: 93.67, y: 0.13}, {x: 140.35, y: 0.13}, {x: 187.03, y: 0.13}, {x: 233.7, y: 0.13}];

    // Calcul unique des centres géométriques
    const c0 = calculerCentrePiece(pts0);
    const c1 = calculerCentrePiece(pts1);
    const c2 = calculerCentrePiece(pts2);
    const c3 = calculerCentrePiece(pts3);
    const c4 = calculerCentrePiece(pts4);
    const c5 = calculerCentrePiece(pts5);
    const c6 = calculerCentrePiece(pts6);

    // Tableau de retour
    return [
        {
            id: "pythagore-001-GranCarre", type: "pythagore-001-GranCarre".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 90,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "pythagore-002-PetitCarre", type: "pythagore-002-PetitCarre".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 90,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "pythagore-003-GrandTriangle", type: "pythagore-003-GrandTriangle".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "pythagore-004-GrandTriangle", type: "pythagore-004-GrandTriangle".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "pythagore-005-PetitTriangle", type: "pythagore-005-PetitTriangle".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "pythagore-006-PetitTriangle", type: "pythagore-006-PetitTriangle".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "pythagore-007-Parallelogramme", type: "pythagore-007-Parallelogramme".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        }
    ];
}

