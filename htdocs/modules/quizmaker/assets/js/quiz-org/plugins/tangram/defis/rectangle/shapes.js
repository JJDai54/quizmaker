const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    angleDeRotation : 45,
    zoomDefi : 1,
    orientationImg : 0,
    couleurPiecesMobiles : 'green',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : '#FFCC00',
    couleurApplicationMode : 1,
    globalStroke : "#000000",
    globalStrokeWidth : "1px",
    couleurSVGBackground : {
        type: "linear",
        anle: 0,
        colors: ["tomato", "sandybrown"]
    },
    bravoColor : "yellow",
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

    // 0. Pièce rect-001-Triangle
    const p0 = creerElementSVG("path", {
        id: "rect-001-Triangle",
        class: "tangram-piece",
        d: "m 220.02646,0.02645835 26.45438,0.002475 26.45438,0.002475 26.45438,0.002475 26.45438,0.002475 L 299.3896,26.490536 272.93522,52.944714 246.48084,79.398892 220.02646,105.85307 V 79.396417 52.939764 26.483111 Z",
        fill: "#0088aaff",
        ...styleDefautPiece

    });

    // 1. Pièce rect-002-Triangle
    const p1 = creerElementSVG("path", {
        id: "rect-002-Triangle",
        class: "tangram-piece",
        d: "m 220.02646,0.02645835 26.45438,0.0024 26.45438,0.0024 26.45438,0.0024 26.45438,0.0024 L 299.3896,26.490237 272.93522,52.944415 246.48084,79.398588 220.02646,105.85276 V 79.396118 52.939565 26.483012 Z",
        fill: "#d38d5fff",
        ...styleDefautPiece

    });

    // 2. Pièce rect-003-GrandTrapeze
    const p2 = creerElementSVG("path", {
        id: "rect-003-GrandTrapeze",
        class: "tangram-piece",
        d: "m 220.02681,0.03325835 18.70585,-0.0017 18.70585,-0.0017 18.70585,-0.0017 18.70585,-0.0017 8.7e-4,28.06072465 8.8e-4,28.060725 8.7e-4,28.060725 8.8e-4,28.060727 8.7e-4,28.06072 8.8e-4,28.06073 8.7e-4,28.06072 8.8e-4,28.06073 -18.70769,-18.70769 -18.70769,-18.70768 -18.70768,-18.70769 -18.70769,-18.70769 9e-5,-37.41206 8e-5,-37.412067 9e-5,-37.412063 z",
        fill: "#00d400ff",
        ...styleDefautPiece

    });

    // 3. Pièce rect-004-MoyenTrapeze
    const p3 = creerElementSVG("path", {
        id: "rect-004-MoyenTrapeze",
        class: "tangram-piece",
        d: "m 220.03326,0.02646735 37.41536,-4e-6 37.41536,-5e-6 -0.004,37.41201365 -0.003,37.412013 -18.70763,18.707751 -18.70763,18.707754 -18.70763,18.70775 -18.70763,18.70775 0.002,-37.41376 0.002,-37.413751 0.002,-37.413756 z",
        fill: "#80b3ffff",
        ...styleDefautPiece

    });

    // 4. Pièce rect-005-PetitTrapeze
    const p4 = creerElementSVG("path", {
        id: "rect-005-PetitTrapeze",
        class: "tangram-piece",
        d: "m 220.03256,0.10499835 26.45209,-0.03927 26.45209,-0.03927 V 26.483132 52.939795 l -13.22757,13.228331 -13.22757,13.228336 -13.22757,13.22833 -13.22757,13.228328 0.002,-26.437028 0.002,-26.437033 0.002,-26.43703 z",
        fill: "#c8ab37ff",
        ...styleDefautPiece

    });

    // 5. Pièce rect-006-PetitTrapeze
    const p5 = creerElementSVG("path", {
        id: "rect-006-PetitTrapeze",
        class: "tangram-piece",
        d: "m 272.93063,0.10499835 -26.45209,-0.03927 -26.45208,-0.03927 V 26.483133 52.939797 l 13.22757,13.228333 13.22757,13.228333 13.22757,13.228334 13.22757,13.228333 -0.002,-26.437033 -0.002,-26.437033 -0.002,-26.437033 z",
        fill: "#aa87deff",
        ...styleDefautPiece

    });

    // 6. Pièce rect-007-Maison
    const p6 = creerElementSVG("path", {
        id: "rect-007-Maison",
        class: "tangram-piece",
        d: "M 325.85311,0.02645835 V 26.461966 52.897474 79.332982 105.76849 l -26.45668,26.45818 -26.45667,26.45818 -26.45665,-26.45514 -26.45665,-26.45513 V 79.33755 52.900519 26.463489 0.02645835 h 26.45666 26.45666 26.45667 z",
        fill: "#ff9b1fff",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 220.03, y: 0.03}, {x: 246.48, y: 0.03}, {x: 272.94, y: 0.03}, {x: 299.39, y: 0.03}, {x: 325.84, y: 0.04}, {x: 299.39, y: 26.49}, {x: 272.94, y: 52.94}, {x: 246.48, y: 79.4}, {x: 220.03, y: 105.85}, {x: 220.03, y: 79.4}, {x: 220.03, y: 52.94}, {x: 220.03, y: 26.48}];
    const pts1 = [{x: 220.03, y: 0.03}, {x: 246.48, y: 0.03}, {x: 272.94, y: 0.03}, {x: 299.39, y: 0.03}, {x: 325.84, y: 0.04}, {x: 299.39, y: 26.49}, {x: 272.94, y: 52.94}, {x: 246.48, y: 79.4}, {x: 220.03, y: 105.85}, {x: 220.03, y: 79.4}, {x: 220.03, y: 52.94}, {x: 220.03, y: 26.48}];
    const pts2 = [{x: 220.03, y: 0.03}, {x: 238.73, y: 0.03}, {x: 257.44, y: 0.03}, {x: 276.14, y: 0.03}, {x: 294.85, y: 0.03}, {x: 294.85, y: 28.09}, {x: 294.85, y: 56.15}, {x: 294.85, y: 84.21}, {x: 294.85, y: 112.27}, {x: 294.85, y: 140.33}, {x: 294.86, y: 168.39}, {x: 294.86, y: 196.45}, {x: 294.86, y: 224.51}, {x: 276.15, y: 205.8}, {x: 257.44, y: 187.1}, {x: 238.73, y: 168.39}, {x: 220.03, y: 149.68}, {x: 220.03, y: 112.27}, {x: 220.03, y: 74.86}, {x: 220.03, y: 37.45}];
    const pts3 = [{x: 220.03, y: 0.03}, {x: 257.45, y: 0.03}, {x: 294.86, y: 0.03}, {x: 294.86, y: 37.44}, {x: 294.86, y: 74.85}, {x: 276.15, y: 93.56}, {x: 257.44, y: 112.27}, {x: 238.73, y: 130.97}, {x: 220.03, y: 149.68}, {x: 220.03, y: 112.27}, {x: 220.03, y: 74.85}, {x: 220.03, y: 37.44}];
    const pts4 = [{x: 220.03, y: 0.1}, {x: 246.48, y: 0.07}, {x: 272.94, y: 0.03}, {x: 272.94, y: 26.48}, {x: 272.94, y: 52.94}, {x: 259.71, y: 66.17}, {x: 246.48, y: 79.4}, {x: 233.25, y: 92.62}, {x: 220.03, y: 105.85}, {x: 220.03, y: 79.42}, {x: 220.03, y: 52.98}, {x: 220.03, y: 26.54}];
    const pts5 = [{x: 272.93, y: 0.1}, {x: 246.48, y: 0.07}, {x: 220.03, y: 0.03}, {x: 220.03, y: 26.48}, {x: 220.03, y: 52.94}, {x: 233.25, y: 66.17}, {x: 246.48, y: 79.4}, {x: 259.71, y: 92.62}, {x: 272.94, y: 105.85}, {x: 272.93, y: 79.42}, {x: 272.93, y: 52.98}, {x: 272.93, y: 26.54}];
    const pts6 = [{x: 325.85, y: 0.03}, {x: 325.85, y: 26.46}, {x: 325.85, y: 52.9}, {x: 325.85, y: 79.33}, {x: 325.85, y: 105.77}, {x: 299.4, y: 132.23}, {x: 272.94, y: 158.68}, {x: 246.48, y: 132.23}, {x: 220.03, y: 105.77}, {x: 220.03, y: 79.34}, {x: 220.03, y: 52.9}, {x: 220.03, y: 26.46}, {x: 220.03, y: 0.03}, {x: 246.48, y: 0.03}, {x: 272.94, y: 0.03}, {x: 299.4, y: 0.03}];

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
            id: "rect-001-Triangle", type: "rect-001-Triangle".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "rect-002-Triangle", type: "rect-002-Triangle".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "rect-003-GrandTrapeze", type: "rect-003-GrandTrapeze".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "rect-004-MoyenTrapeze", type: "rect-004-MoyenTrapeze".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "rect-005-PetitTrapeze", type: "rect-005-PetitTrapeze".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "rect-006-PetitTrapeze", type: "rect-006-PetitTrapeze".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "rect-007-Maison", type: "rect-007-Maison".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        }
    ];
}


