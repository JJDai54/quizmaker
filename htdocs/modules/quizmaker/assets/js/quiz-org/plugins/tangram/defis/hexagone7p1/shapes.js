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

    // 0. Pièce hexagone7p1-001-Hexagone
    const p0 = creerElementSVG("path", {
        id: "hexagone7p1-001-Hexagone",
        class: "tangram-piece",
        d: "m 33.188841,0.13229152 16.518047,5e-6 16.51804,5e-6 16.51805,5e-6 16.51804,5e-6 8.259032,14.30578548 8.25902,14.305785 8.25902,14.305785 8.25902,14.305785 -8.25902,14.305787 -8.25902,14.305783 -8.25902,14.305788 -8.259022,14.30579 H 82.742988 66.224938 49.706888 33.188841 l -8.25902,-14.30579 -8.25902,-14.305788 -8.2590199,-14.305783 -8.259026,-14.305787 8.259026,-14.30579 8.2590199,-14.30579 8.25902,-14.30579 z",
        fill: "#ffd42a",
        ...styleDefautPiece

    });

    // 1. Pièce hexagone7p1-002-Losange
    const p1 = creerElementSVG("path", {
        id: "hexagone7p1-002-Losange",
        class: "tangram-piece",
        d: "m 66.207032,0.1322915 8.259022,14.3050465 8.259023,14.305048 8.259022,14.305047 8.259023,14.30505 -16.51869,5e-4 -16.51869,5e-4 -16.51869,5e-4 -16.51869,5e-4 -8.25902,-14.30505 L 16.650322,28.744376 8.3913022,14.439323 0.13228182,0.1342715 16.65097,0.1337765 l 16.518687,-4.95e-4 16.518688,-4.95e-4 z",
        fill: "#e580ff",
        ...styleDefautPiece

    });

    // 2. Pièce hexagone7p1-003-PetitTriangle
    const p2 = creerElementSVG("path", {
        id: "hexagone7p1-003-PetitTriangle",
        class: "tangram-piece",
        d: "M 0.22912961,0.1322915 H 16.747175 33.26522 49.783265 66.30131 L 58.042285,14.438081 49.78326,28.743871 41.524235,43.049661 33.26521,57.355451 25.00619,43.049661 16.74717,28.743871 8.4881496,14.438081 Z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 3. Pièce hexagone7p1-004-GrandTriangle
    const p3 = creerElementSVG("path", {
        id: "hexagone7p1-004-GrandTriangle",
        class: "tangram-piece",
        d: "M 132.37864,0.13229664 115.85931,28.743135 99.339973,57.353973 82.820643,85.964812 66.301313,114.57565 49.783263,85.965552 33.265223,57.355458 16.747173,28.745362 0.22913258,0.13526664 l 33.03738042,-7.43e-4 33.03737,-7.42e-4 33.03738,-7.43e-4 z",
        fill: "#ccff00",
        ...styleDefautPiece

    });

    // 4. Pièce hexagone7p1-005-Parallelograme
    const p4 = creerElementSVG("path", {
        id: "hexagone7p1-005-Parallelograme",
        class: "tangram-piece",
        d: "m 33.267805,0.1352967 33.03737,-7.5e-4 33.03737,-7.5e-4 33.037375,-7.5e-4 33.03737,-7.5e-4 -8.25967,14.3054103 -8.25967,14.30541 -8.25966,14.30541 -8.25967,14.30541 -33.037365,7.5e-4 -33.03737,7.5e-4 -33.03737,7.5e-4 -33.03737047,7.5e-4 8.25965997,-14.30541 8.2596705,-14.30541 8.25966,-14.30541 z",
        fill: "#ffccaa",
        ...styleDefautPiece

    });

    // 5. Pièce hexagone7p1-006-Trapeze
    const p5 = creerElementSVG("path", {
        id: "hexagone7p1-006-Trapeze",
        class: "tangram-piece",
        d: "m 132.28178,0.1352915 -33.03737,-7.5e-4 -33.03738,-7.5e-4 -33.03737,-7.5e-4 -33.03737819,-7.5e-4 8.25966499,14.3054195 8.2596652,14.30541 8.259665,14.30541 8.259663,14.30541 16.51869,5e-4 16.51868,5e-4 16.51869,5e-4 16.51868,5e-4 8.25903,-14.30516 8.25902,-14.30516 8.25903,-14.30516 z",
        fill: "#ff0000",
        ...styleDefautPiece

    });

    // 6. Pièce hexagone7p1-007-DoubleLosange
    const p6 = creerElementSVG("path", {
        id: "hexagone7p1-007-DoubleLosange",
        class: "tangram-piece",
        d: "m 0.13228182,57.355451 8.25901998,-14.30579 8.2590202,-14.30579 8.25902,-14.30579 8.25901,-14.3057895 H 49.686401 66.20445 82.722498 99.240545 l 8.259025,14.3057895 8.25902,14.30579 8.25902,14.30579 8.25902,14.30579 -8.25902,14.30578 -8.25902,14.30579 -8.25902,14.305789 L 99.240545,114.5786 90.981523,100.27281 82.7225,85.967021 74.463478,71.661231 66.204455,57.355441 H 49.686414 33.168372 16.650332 Z",
        fill: "#ffaaaa",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 33.19, y: 0.13}, {x: 49.71, y: 0.13}, {x: 66.22, y: 0.13}, {x: 82.74, y: 0.13}, {x: 99.26, y: 0.13}, {x: 107.52, y: 14.44}, {x: 115.78, y: 28.74}, {x: 124.04, y: 43.05}, {x: 132.3, y: 57.36}, {x: 124.04, y: 71.66}, {x: 115.78, y: 85.97}, {x: 107.52, y: 100.27}, {x: 99.26, y: 114.58}, {x: 82.74, y: 114.58}, {x: 66.22, y: 114.58}, {x: 49.71, y: 114.58}, {x: 33.19, y: 114.58}, {x: 24.93, y: 100.27}, {x: 16.67, y: 85.97}, {x: 8.41, y: 71.66}, {x: 0.15, y: 57.36}, {x: 8.41, y: 43.05}, {x: 16.67, y: 28.74}, {x: 24.93, y: 14.44}];
    const pts1 = [{x: 66.21, y: 0.13}, {x: 74.47, y: 14.44}, {x: 82.73, y: 28.74}, {x: 90.98, y: 43.05}, {x: 99.24, y: 57.35}, {x: 82.72, y: 57.35}, {x: 66.21, y: 57.35}, {x: 49.69, y: 57.35}, {x: 33.17, y: 57.35}, {x: 24.91, y: 43.05}, {x: 16.65, y: 28.74}, {x: 8.39, y: 14.44}, {x: 0.13, y: 0.13}, {x: 16.65, y: 0.13}, {x: 33.17, y: 0.13}, {x: 49.69, y: 0.13}];
    const pts2 = [{x: 0.23, y: 0.13}, {x: 16.75, y: 0.13}, {x: 33.27, y: 0.13}, {x: 49.78, y: 0.13}, {x: 66.3, y: 0.13}, {x: 58.04, y: 14.44}, {x: 49.78, y: 28.74}, {x: 41.52, y: 43.05}, {x: 33.27, y: 57.36}, {x: 25.01, y: 43.05}, {x: 16.75, y: 28.74}, {x: 8.49, y: 14.44}];
    const pts3 = [{x: 132.38, y: 0.13}, {x: 115.86, y: 28.74}, {x: 99.34, y: 57.35}, {x: 82.82, y: 85.96}, {x: 66.3, y: 114.58}, {x: 49.78, y: 85.97}, {x: 33.27, y: 57.36}, {x: 16.75, y: 28.75}, {x: 0.23, y: 0.14}, {x: 33.27, y: 0.13}, {x: 66.3, y: 0.13}, {x: 99.34, y: 0.13}];
    const pts4 = [{x: 33.27, y: 0.14}, {x: 66.31, y: 0.13}, {x: 99.34, y: 0.13}, {x: 132.38, y: 0.13}, {x: 165.42, y: 0.13}, {x: 157.16, y: 14.44}, {x: 148.9, y: 28.74}, {x: 140.64, y: 43.05}, {x: 132.38, y: 57.35}, {x: 99.34, y: 57.35}, {x: 66.3, y: 57.36}, {x: 33.27, y: 57.36}, {x: 0.23, y: 57.36}, {x: 8.49, y: 43.05}, {x: 16.75, y: 28.75}, {x: 25.01, y: 14.44}];
    const pts5 = [{x: 132.28, y: 0.14}, {x: 99.24, y: 0.13}, {x: 66.21, y: 0.13}, {x: 33.17, y: 0.13}, {x: 0.13, y: 0.13}, {x: 8.39, y: 14.44}, {x: 16.65, y: 28.74}, {x: 24.91, y: 43.05}, {x: 33.17, y: 57.35}, {x: 49.69, y: 57.35}, {x: 66.21, y: 57.35}, {x: 82.73, y: 57.36}, {x: 99.25, y: 57.36}, {x: 107.5, y: 43.05}, {x: 115.76, y: 28.75}, {x: 124.02, y: 14.44}];
    const pts6 = [{x: 0.13, y: 57.36}, {x: 8.39, y: 43.05}, {x: 16.65, y: 28.74}, {x: 24.91, y: 14.44}, {x: 33.17, y: 0.13}, {x: 49.69, y: 0.13}, {x: 66.2, y: 0.13}, {x: 82.72, y: 0.13}, {x: 99.24, y: 0.13}, {x: 107.5, y: 14.44}, {x: 115.76, y: 28.74}, {x: 124.02, y: 43.05}, {x: 132.28, y: 57.36}, {x: 124.02, y: 71.66}, {x: 115.76, y: 85.97}, {x: 107.5, y: 100.27}, {x: 99.24, y: 114.58}, {x: 90.98, y: 100.27}, {x: 82.72, y: 85.97}, {x: 74.46, y: 71.66}, {x: 66.2, y: 57.36}, {x: 49.69, y: 57.36}, {x: 33.17, y: 57.36}, {x: 16.65, y: 57.36}];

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
            id: "hexagone7p1-001-Hexagone", type: "hexagone7p1-001-Hexagone".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-002-Losange", type: "hexagone7p1-002-Losange".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 180,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-003-PetitTriangle", type: "hexagone7p1-003-PetitTriangle".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-004-GrandTriangle", type: "hexagone7p1-004-GrandTriangle".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-005-Parallelograme", type: "hexagone7p1-005-Parallelograme".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-006-Trapeze", type: "hexagone7p1-006-Trapeze".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "hexagone7p1-007-DoubleLosange", type: "hexagone7p1-007-DoubleLosange".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        }
    ];
}



