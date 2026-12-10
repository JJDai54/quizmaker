const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    zoomDefi : 0.9,
    angleDeRotation : 90,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : 'blue',
    couleurPiecesFixes : 'white',
    couleurPiecesRetournees : 'green',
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

    // 0. Pièce pantomino-001-Coin
    const p0 = creerElementSVG("path", {
        id: "pantomino-001-Coin",
        class: "tangram-piece",
        d: "M 44.168133,132.29166 V 88.238281 44.185674 H 88.203227 132.23832 V 0.1322915 H 88.203227 44.168133 0.1322915 V 44.185674 88.238281 132.29166 Z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 1. Pièce pantomino-002-TMajuscule
    const p1 = creerElementSVG("path", {
        id: "pantomino-002-TMajuscule",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 V 44.185668 H 44.168128 v 44.05261 44.053372 H 88.203222 V 88.238278 44.185668 H 132.2383 V 0.1322915 H 88.203222 44.168128 Z",
        fill: "#55deff",
        ...styleDefautPiece

    });

    // 2. Pièce pantomino-003-Ldroit
    const p2 = creerElementSVG("path", {
        id: "pantomino-003-Ldroit",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 H 44.167377 88.203233 132.23832 176.27411 V 44.185654 88.238278 H 132.23832 V 44.185654 H 88.203233 44.167377 0.1322915 Z",
        fill: "#00d500",
        ...styleDefautPiece

    });

    // 3. Pièce pantomino-004-Aplein
    const p3 = creerElementSVG("path", {
        id: "pantomino-004-Aplein",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 V 44.185657 88.238281 132.2909 H 44.168144 V 88.238281 H 88.203235 V 44.185657 0.1322915 H 44.168144 Z",
        fill: "#ff6600ff",
        ...styleDefautPiece

    });

    // 4. Pièce pantomino-005-Biscornu
    const p4 = creerElementSVG("path", {
        id: "pantomino-005-Biscornu",
        class: "tangram-piece",
        d: "M 88.203203,0.1322915 V 44.184875 H 132.23831 V 88.238243 H 88.203203 V 132.29086 H 44.168146 V 88.238243 44.184875 H 0.1322915 V 0.1322915 H 44.168146 Z",
        fill: "#ff00ff",
        ...styleDefautPiece

    });

    // 5. Pièce pantomino-006-DoubleV
    const p5 = creerElementSVG("path", {
        id: "pantomino-006-DoubleV",
        class: "tangram-piece",
        d: "M 0.1322915,44.18567 H 44.167377 v 44.052611 h 44.03585 V 132.29166 H 132.2383 V 88.238281 44.18567 H 88.203227 V 0.1322915 H 44.167375 0.1322915 Z",
        fill: "#c8ab37",
        ...styleDefautPiece

    });

    // 6. Pièce pantomino-007-Chaise
    const p6 = creerElementSVG("path", {
        id: "pantomino-007-Chaise",
        class: "tangram-piece",
        d: "M 44.16817,176.34423 V 132.29084 88.238246 H 0.1322915 V 44.185622 0.1322915 H 44.16817 V 44.185622 h 44.035084 v 44.052624 44.052594 44.05339 z",
        fill: "#70ff70",
        ...styleDefautPiece

    });

    // 7. Pièce pantomino-008-Croix
    const p7 = creerElementSVG("path", {
        id: "pantomino-008-Croix",
        class: "tangram-piece",
        d: "M 44.167375,0.1322915 V 44.184896 H 0.1322915 V 88.237505 H 44.090666 V 132.29086 H 88.125694 V 88.237505 h 0.07771 44.035146 V 44.184896 H 88.203546 V 0.1322915 Z",
        fill: "#ff8eff",
        ...styleDefautPiece

    });

    // 8. Pièce pantomino-009-TMinuscule
    const p8 = creerElementSVG("path", {
        id: "pantomino-009-TMinuscule",
        class: "tangram-piece",
        d: "M 88.203238,88.237476 V 44.184843 H 44.167383 0.1322915 V 0.1322915 H 44.167383 88.203238 132.23832 176.27338 V 44.184843 h -44.03506 v 44.052633 z",
        fill: "#de8787",
        ...styleDefautPiece

    });

    // 9. Pièce pantomino-010-Uluberlu
    const p9 = creerElementSVG("path", {
        id: "pantomino-010-Uluberlu",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 V 44.185668 88.238278 H 44.168173 88.203235 132.23912 V 44.185668 0.1322915 H 88.203235 V 44.185668 H 44.168173 V 0.1322915 Z",
        fill: "#7272ff",
        ...styleDefautPiece

    });

    // 10. Pièce pantomino-011-Zebulon
    const p10 = creerElementSVG("path", {
        id: "pantomino-011-Zebulon",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 H 44.168144 V 43.842588 44.185665 H 88.203233 132.23829 V 88.238286 132.2916 H 88.203233 V 88.238286 H 44.168144 V 87.895971 H 0.1322915 V 44.185665 43.842588 Z",
        fill: "#ff0000",
        ...styleDefautPiece

    });

    // 11. Pièce pantomino-012-Barre
    const p11 = creerElementSVG("path", {
        id: "pantomino-012-Barre",
        class: "tangram-piece",
        d: "M 0.1322915,0.1322915 V 44.184899 H 44.16817 88.203233 132.23909 176.27417 220.30925 V 0.1322915 H 176.27417 132.23909 88.203233 44.16817 Z",
        fill: "#0000ff",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 44.17, y: 132.29}, {x: 44.17, y: 88.24}, {x: 44.17, y: 44.19}, {x: 88.2, y: 44.19}, {x: 132.24, y: 44.19}, {x: 132.24, y: 0.13}, {x: 88.2, y: 0.13}, {x: 44.17, y: 0.13}, {x: 0.13, y: 0.13}, {x: 0.13, y: 44.19}, {x: 0.13, y: 88.24}, {x: 0.13, y: 132.29}];
    const pts1 = [{x: 0.13, y: 0.13}, {x: 0.13, y: 44.19}, {x: 44.17, y: 44.19}, {x: 44.17, y: 88.24}, {x: 44.17, y: 132.29}, {x: 88.2, y: 132.29}, {x: 88.2, y: 88.24}, {x: 88.2, y: 44.19}, {x: 132.24, y: 44.19}, {x: 132.24, y: 0.13}, {x: 88.2, y: 0.13}, {x: 44.17, y: 0.13}];
    const pts2 = [{x: 0.13, y: 0.13}, {x: 44.17, y: 0.13}, {x: 88.2, y: 0.13}, {x: 132.24, y: 0.13}, {x: 176.27, y: 0.13}, {x: 176.27, y: 44.19}, {x: 176.27, y: 88.24}, {x: 132.24, y: 88.24}, {x: 132.24, y: 44.19}, {x: 88.2, y: 44.19}, {x: 44.17, y: 44.19}, {x: 0.13, y: 44.19}];
    const pts3 = [{x: 0.13, y: 0.13}, {x: 0.13, y: 44.19}, {x: 0.13, y: 88.24}, {x: 0.13, y: 132.29}, {x: 44.17, y: 132.29}, {x: 44.17, y: 88.24}, {x: 88.2, y: 88.24}, {x: 88.2, y: 44.19}, {x: 88.2, y: 0.13}, {x: 44.17, y: 0.13}];
    const pts4 = [{x: 88.2, y: 0.13}, {x: 88.2, y: 44.18}, {x: 132.24, y: 44.18}, {x: 132.24, y: 88.24}, {x: 88.2, y: 88.24}, {x: 88.2, y: 132.29}, {x: 44.17, y: 132.29}, {x: 44.17, y: 88.24}, {x: 44.17, y: 44.18}, {x: 0.13, y: 44.18}, {x: 0.13, y: 0.13}, {x: 44.17, y: 0.13}];
    const pts5 = [{x: 0.13, y: 44.19}, {x: 44.17, y: 44.19}, {x: 44.17, y: 88.24}, {x: 88.2, y: 88.24}, {x: 88.2, y: 132.29}, {x: 132.24, y: 132.29}, {x: 132.24, y: 88.24}, {x: 132.24, y: 44.19}, {x: 88.2, y: 44.19}, {x: 88.2, y: 0.13}, {x: 44.17, y: 0.13}, {x: 0.13, y: 0.13}];
    const pts6 = [{x: 44.17, y: 176.34}, {x: 44.17, y: 132.29}, {x: 44.17, y: 88.24}, {x: 0.13, y: 88.24}, {x: 0.13, y: 44.19}, {x: 0.13, y: 0.13}, {x: 44.17, y: 0.13}, {x: 44.17, y: 44.19}, {x: 88.2, y: 44.19}, {x: 88.2, y: 88.24}, {x: 88.2, y: 132.29}, {x: 88.2, y: 176.34}];
    const pts7 = [{x: 44.17, y: 0.13}, {x: 44.17, y: 44.18}, {x: 0.13, y: 44.18}, {x: 0.13, y: 88.24}, {x: 44.09, y: 88.24}, {x: 44.09, y: 132.29}, {x: 88.13, y: 132.29}, {x: 88.13, y: 88.24}, {x: 88.2, y: 88.24}, {x: 132.24, y: 88.24}, {x: 132.24, y: 44.18}, {x: 88.2, y: 44.18}, {x: 88.2, y: 0.13}];
    const pts8 = [{x: 88.2, y: 88.24}, {x: 88.2, y: 44.18}, {x: 44.17, y: 44.18}, {x: 0.13, y: 44.18}, {x: 0.13, y: 0.13}, {x: 44.17, y: 0.13}, {x: 88.2, y: 0.13}, {x: 132.24, y: 0.13}, {x: 176.27, y: 0.13}, {x: 176.27, y: 44.18}, {x: 132.24, y: 44.18}, {x: 132.24, y: 88.24}];
    const pts9 = [{x: 0.13, y: 0.13}, {x: 0.13, y: 44.19}, {x: 0.13, y: 88.24}, {x: 44.17, y: 88.24}, {x: 88.2, y: 88.24}, {x: 132.24, y: 88.24}, {x: 132.24, y: 44.19}, {x: 132.24, y: 0.13}, {x: 88.2, y: 0.13}, {x: 88.2, y: 44.19}, {x: 44.17, y: 44.19}, {x: 44.17, y: 0.13}];
    const pts10 = [{x: 0.13, y: 0.13}, {x: 44.17, y: 0.13}, {x: 44.17, y: 43.84}, {x: 44.17, y: 44.19}, {x: 88.2, y: 44.19}, {x: 132.24, y: 44.19}, {x: 132.24, y: 88.24}, {x: 132.24, y: 132.29}, {x: 88.2, y: 132.29}, {x: 88.2, y: 88.24}, {x: 44.17, y: 88.24}, {x: 44.17, y: 87.9}, {x: 0.13, y: 87.9}, {x: 0.13, y: 44.19}, {x: 0.13, y: 43.84}];
    const pts11 = [{x: 0.13, y: 0.13}, {x: 0.13, y: 44.18}, {x: 44.17, y: 44.18}, {x: 88.2, y: 44.18}, {x: 132.24, y: 44.18}, {x: 176.27, y: 44.18}, {x: 220.31, y: 44.18}, {x: 220.31, y: 0.13}, {x: 176.27, y: 0.13}, {x: 132.24, y: 0.13}, {x: 88.2, y: 0.13}, {x: 44.17, y: 0.13}];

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
    const c9 = calculerCentrePiece(pts9);
    const c10 = calculerCentrePiece(pts10);
    const c11 = calculerCentrePiece(pts11);

    // Tableau de retour
    return [
        {
            id: "pantomino-001-Coin", type: "pantomino-001-Coin".split('-')[2], element: p0, points: pts0,
            isFixed: true, isMasked: false, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "pantomino-002-TMajuscule", type: "pantomino-002-TMajuscule".split('-')[2], element: p1, points: pts1,
            isFixed: false, isMasked: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "pantomino-003-Ldroit", type: "pantomino-003-Ldroit".split('-')[2], element: p2, points: pts2,
            isFixed: false, isMasked: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "pantomino-004-Aplein", type: "pantomino-004-Aplein".split('-')[2], element: p3, points: pts3,
            isFixed: false, isMasked: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "pantomino-005-Biscornu", type: "pantomino-005-Biscornu".split('-')[2], element: p4, points: pts4,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "pantomino-006-DoubleV", type: "pantomino-006-DoubleV".split('-')[2], element: p5, points: pts5,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "pantomino-007-Chaise", type: "pantomino-007-Chaise".split('-')[2], element: p6, points: pts6,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "pantomino-008-Croix", type: "pantomino-008-Croix".split('-')[2], element: p7, points: pts7,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 1800,
            isFlipAllowed: false, isFlipped: false,
            centerX: c7.centerX, centerY: c7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "pantomino-009-TMinuscule", type: "pantomino-009-TMinuscule".split('-')[2], element: p8, points: pts8,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c8.centerX, centerY: c8.centerY, couleurBase: p8.getAttribute("fill") 
        },
        {
            id: "pantomino-010-Uluberlu", type: "pantomino-010-Uluberlu".split('-')[2], element: p9, points: pts9,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c9.centerX, centerY: c9.centerY, couleurBase: p9.getAttribute("fill") 
        },
        {
            id: "pantomino-011-Zebulon", type: "pantomino-011-Zebulon".split('-')[2], element: p10, points: pts10,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 180,
            isFlipAllowed: true, isFlipped: false,
            centerX: c10.centerX, centerY: c10.centerY, couleurBase: p10.getAttribute("fill") 
        },
        {
            id: "pantomino-012-Barre", type: "pantomino-012-Barre".split('-')[2], element: p11, points: pts11,
            isFixed: false, isMasked: false, x: 160, y: 59, angle: 0, rotationStep: 1800,
            isFlipAllowed: false, isFlipped: false,
            centerX: c11.centerX, centerY: c11.centerY, couleurBase: p11.getAttribute("fill") 
        }
    ];
}
