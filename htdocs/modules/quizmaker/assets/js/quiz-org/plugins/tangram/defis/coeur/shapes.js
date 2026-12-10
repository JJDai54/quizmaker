const svgNS = "http://www.w3.org/2000/svg";
//--------------------------------------------------
// valeur globale  qui peuvent etre individualisé dans chaque solution
//--------------------------------------------------
export const tangramConfig = {
    angleDeRotation : 22.5,
    zoomDefi : 1.2,
    orientationImg : 0,
    couleurPiecesMobiles : 'red', 
    couleurPiecesFixes : '#9900FF',
    couleurPiecesRetournees : 'violet',
    couleurApplicationMode : 0,
    globalStroke : "#000000",
    globalStrokeWidth : "1px",
    couleurSVGBackground : {
        type: "radial",
        colors: ["plum", "lightpink"]
    },
    bravoColor : "#006600",
}

//---------------------------------------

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

    // 0. Pièce coeur-001-cercle4
    const p0 = creerElementSVG("path", {
        id: "coeur-001-cercle4",
        class: "tangram-piece",
        d: "M 77.420408,0.02645835 A 77.393137,77.393947 45 0 1 0.02645835,77.420418 l 4.1e-4,-77.39354965 z",
        fill: "#0000ff",
        ...styleDefautPiece

    });

    // 1. Pièce coeur-002-cercle4
    const p1 = creerElementSVG("path", {
        id: "coeur-002-cercle4",
        class: "tangram-piece",
        d: "M 77.419996,0.02685835 A 77.393947,77.393137 45 0 1 0.02685835,77.419996 l -4e-4,-77.39353765 z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 2. Pièce coeur-003-cercle4
    const p2 = creerElementSVG("path", {
        id: "coeur-003-cercle4",
        class: "tangram-piece",
        d: "M 77.420028,0.02684835 A 77.393947,77.393137 45 0 1 0.02686835,77.419998 l -4.1e-4,-77.39353965 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 3. Pièce coeur-004-cercle8
    const p3 = creerElementSVG("path", {
        id: "coeur-004-cercle8",
        class: "tangram-piece",
        d: "M 77.419995,0.02645835 A 77.393137,77.393947 45 0 1 54.751665,54.752075 L 0.02645461,0.02686835 Z",
        fill: "#ffff00",
        ...styleDefautPiece

    });

    // 4. Pièce coeur-005-cercle8
    const p4 = creerElementSVG("path", {
        id: "coeur-005-cercle8",
        class: "tangram-piece",
        d: "M 77.419584,0.02645835 A 77.393137,77.393947 0 0 1 54.751665,54.752237 L 0.02645461,0.02645835 Z",
        fill: "#ffaaaa",
        ...styleDefautPiece

    });

    // 5. Pièce coeur-006-carre
    const p5 = creerElementSVG("path", {
        id: "coeur-006-carre",
        class: "tangram-piece",
        d: "m 77.503951,0.02645835 -4e-4,77.47708965 -77.47709265,4e-4 4.1e-4,-77.47708965 z",
        fill: "#ff9955",
        ...styleDefautPiece

    });

    // 6. Pièce coeur-007-trapeze
    const p6 = creerElementSVG("path", {
        id: "coeur-007-trapeze",
        class: "tangram-piece",
        d: "m 77.504108,0.02645835 -77.47724965,4e-4 -4e-4,77.47722965 0.0826,-5.8e-4 -4e-4,77.477272 77.47760965,-77.477642 -0.0826,5.7e-4 -5.8e-4,-5.8e-4 z",
        fill: "#008000",
        ...styleDefautPiece

    });

    // 7. Pièce coeur-008-parallelograme
    const p7 = creerElementSVG("path", {
        id: "coeur-008-parallelograme",
        class: "tangram-piece",
        d: "M 0.02645462,0.08515835 109.5376,0.02645835 164.32278,54.928098 H 54.753085 Z",
        fill: "#c8ab37",
        ...styleDefautPiece

    });

    // 8. Pièce coeur-009-triangle
    const p8 = creerElementSVG("path", {
        id: "coeur-009-triangle",
        class: "tangram-piece",
        d: "m 0.02645835,77.503968 4.2e-4,-77.47708965 77.47707965,-4.2e-4 z",
        fill: "#ff5555",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG
    //[p0, p1, p2, p3, p4, p5, p6, p7, p8].forEach(p => svgContainer.appendChild(p));


    // Définition des tableaux de points
    const pts0 = [{x: 77.42, y: 0.03}, {x: 0.03, y: 77.42}, {x: 0.03, y: 0.03}];
    const pts1 = [{x: 77.42, y: 0.03}, {x: 0.03, y: 77.42}, {x: 0.03, y: 0.03}];
    const pts2 = [{x: 77.42, y: 0.03}, {x: 0.03, y: 77.42}, {x: 0.03, y: 0.03}];
    const pts3 = [{x: 77.42, y: 0.03}, {x: 54.75, y: 54.75}, {x: 0.03, y: 0.03}];
    const pts4 = [{x: 77.42, y: 0.03}, {x: 54.75, y: 54.75}, {x: 0.03, y: 0.03}];
    const pts5 = [{x: 77.5, y: 0.03}, {x: 77.5, y: 77.5}, {x: 0.03, y: 77.5}, {x: 0.03, y: 0.03}];
    const pts6 = [{x: 77.5, y: 0.03}, {x: 0.03, y: 0.03}, {x: 0.03, y: 77.5}, {x: 0.11, y: 77.5}, {x: 0.11, y: 154.98}, {x: 77.59, y: 77.5}, {x: 77.5, y: 77.5}, {x: 77.5, y: 77.5}];
    const pts7 = [{x: 0.03, y: 0.09}, {x: 109.54, y: 0.03}, {x: 164.32, y: 54.93}, {x: 54.75, y: 54.93}];
    const pts8 = [{x: 0.03, y: 77.5}, {x: 0.03, y: 0.03}, {x: 77.5, y: 0.03}];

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
            id: "coeur-001-cercle4", type: "coeur-001-cercle4".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "coeur-002-cercle4", type: "coeur-002-cercle4".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "coeur-003-cercle4", type: "coeur-003-cercle4".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "coeur-004-cercle8", type: "coeur-004-cercle8".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "coeur-005-cercle8", type: "coeur-005-cercle8".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "coeur-006-carre", type: "coeur-006-carre".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 90,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "coeur-007-trapeze", type: "coeur-007-trapeze".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "coeur-008-parallelograme", type: "coeur-008-parallelograme".split('-')[2], element: p7, points: pts7,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c7.centerX, centerY: c7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "coeur-009-triangle", type: "coeur-009-triangle".split('-')[2], element: p8, points: pts8,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c8.centerX, centerY: c8.centerY, couleurBase: p8.getAttribute("fill") 
        }
    ];
}
