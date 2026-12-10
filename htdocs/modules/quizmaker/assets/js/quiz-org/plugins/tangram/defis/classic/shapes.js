const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    zoomDefi : 1,
    angleDeRotation : 22.5,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : 'blue',
    couleurPiecesFixes : '#806600ff',
    couleurPiecesRetournees : '#00CCFF',
    globalStroke : "aqua",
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

    // 0. Pièce classic-001-TriangleM
    const p0 = creerElementSVG("path", {
        id: "classic-001-TriangleM",
        class: "tangram-piece",
        d: "M 25.165794,21.088277 H 91.298398 157.43101 L 91.298398,87.220879 25.165794,153.35349 V 87.220879 Z",
        fill: "#ff00ff",
        ...styleDefautPiece

    });

    // 1. Pièce classic-002-TriangleP
    const p1 = creerElementSVG("path", {
        id: "classic-002-TriangleP",
        class: "tangram-piece",
        d: "m 25.271627,21.19411 46.76281,1e-5 46.762813,10e-6 -46.762813,46.7628 -46.76281,46.76281 V 67.95693 Z",
        fill: "#00ff00ff",
        ...styleDefautPiece

    });

    // 2. Pièce classic-003-TriangleP
    const p2 = creerElementSVG("path", {
        id: "classic-003-TriangleP",
        class: "tangram-piece",
        d: "m 25.271627,21.19411 46.762812,1e-5 46.762811,10e-6 -46.762811,46.7628 -46.762812,46.76281 V 67.95693 Z",
        fill: "#0000ffff",
        ...styleDefautPiece

    });

    // 3. Pièce classic-004-Carre
    const p3 = creerElementSVG("path", {
        id: "classic-004-Carre",
        class: "tangram-piece",
        d: "m 25.271627,21.19411 h 46.76282 46.762823 l 1e-5,46.76281 v 46.76281 l -46.762813,-1e-5 -46.76281,-10e-6 -10e-6,-46.7628 z",
        fill: "#c8ab37ff",
        ...styleDefautPiece

    });

    // 4. Pièce classic-005-Parallegrame
    const p4 = creerElementSVG("path", {
        id: "classic-005-Parallegrame",
        class: "tangram-piece",
        d: "M 157.5368,21.19411 H 91.404198 25.271608 l 33.0663,33.06628 33.06629,33.06629 H 157.5368 l 66.13259,1e-5 L 190.6031,54.2604 Z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 5. Pièce classic-006-TriangleG
    const p5 = creerElementSVG("path", {
        id: "classic-006-TriangleG",
        class: "tangram-piece",
        d: "m 25.271627,21.19411 h 93.525633 93.52563 l -93.52563,93.52559 -93.525633,93.5256 v -93.5256 z",
        fill: "#ffff00",
        ...styleDefautPiece

    });

    // 6. Pièce classic-007-TriangleG
    const p6 = creerElementSVG("path", {
        id: "classic-007-TriangleG",
        class: "tangram-piece",
        d: "m 25.271627,21.19411 h 93.525633 93.52564 l -93.52563,93.5256 -93.525643,93.5256 v -93.5256 z",
        fill: "#ff0000",
        ...styleDefautPiece
    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 25.17, y: 21.09}, {x: 91.3, y: 21.09}, {x: 157.43, y: 21.09}, {x: 91.3, y: 87.22}, {x: 25.17, y: 153.35}, {x: 25.17, y: 87.22}];
    const pts1 = [{x: 25.27, y: 21.19}, {x: 72.03, y: 21.19}, {x: 118.8, y: 21.19}, {x: 72.03, y: 67.96}, {x: 25.27, y: 114.72}, {x: 25.27, y: 67.96}];
    const pts2 = [{x: 25.27, y: 21.19}, {x: 72.03, y: 21.19}, {x: 118.8, y: 21.19}, {x: 72.03, y: 67.96}, {x: 25.27, y: 114.72}, {x: 25.27, y: 67.96}];
    const pts3 = [{x: 25.27, y: 21.19}, {x: 72.03, y: 21.19}, {x: 118.8, y: 21.19}, {x: 118.8, y: 67.96}, {x: 118.8, y: 114.72}, {x: 72.03, y: 114.72}, {x: 25.27, y: 114.72}, {x: 25.27, y: 67.96}];
    const pts4 = [{x: 157.54, y: 21.19}, {x: 91.4, y: 21.19}, {x: 25.27, y: 21.19}, {x: 58.34, y: 54.26}, {x: 91.4, y: 87.33}, {x: 157.54, y: 87.33}, {x: 223.67, y: 87.33}, {x: 190.6, y: 54.26}];
    const pts5 = [{x: 25.27, y: 21.19}, {x: 118.8, y: 21.19}, {x: 212.32, y: 21.19}, {x: 118.8, y: 114.72}, {x: 25.27, y: 208.25}, {x: 25.27, y: 114.72}];
    const pts6 = [{x: 25.27, y: 21.19}, {x: 118.8, y: 21.19}, {x: 212.32, y: 21.19}, {x: 118.8, y: 114.72}, {x: 25.27, y: 208.25}, {x: 25.27, y: 114.72}];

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
            id: "classic-001-TriangleM", type: "classic-001-TriangleM".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "classic-002-TriangleP", type: "classic-002-TriangleP".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "classic-003-TriangleP", type: "classic-003-TriangleP".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "classic-004-Carre", type: "classic-004-Carre".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 90,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "classic-005-Parallegrame", type: "classic-005-Parallegrame".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "classic-006-TriangleG", type: "classic-006-TriangleG".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "classic-007-TriangleG", type: "classic-007-TriangleG".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        }
    ];
}

