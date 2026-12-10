const svgNS = "http://www.w3.org/2000/svg";

//------------------------------------------------------------------------
// valeurs globales  qui peuvent etre individualisées pour chaque solution
//------------------------------------------------------------------------
export const tangramConfig = {
    zoomDefi : 1.8,
    angleDeRotation : 30,
    orientationImg : '0',
    couleurApplicationMode : 0,
    couleurPiecesMobiles : '#00CCFF',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : '#0066FF', // 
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

    // 0. Pièce lunette-001-demiCercle
    const p0 = creerElementSVG("path", {
        id: "lunette-001-demiCercle",
        class: "tangram-piece",
        d: "m 132.42395,0.1322915 c 0,11.8157995 -3.15183,23.1828395 -8.86186,33.0729095 -5.71003,9.89006 -13.97826,18.30315 -24.211059,24.21106 -10.2328,5.9079 -21.65286,8.86186 -33.07292,8.86185 -11.42006,0 -22.84012,-2.95395 -33.07292,-8.86186 -10.23279,-5.90791 -18.50102,-14.321 -24.2110395,-24.21106 -5.71003,-9.89006 -8.86186,-21.2571 -8.86186,-33.0728995 h 16.5364495 16.53646 16.53646 16.53646 16.53645 16.53646 16.536459 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 1. Pièce lunette-002-demiCercle
    const p1 = creerElementSVG("path", {
        id: "lunette-002-demiCercle",
        class: "tangram-piece",
        d: "m 132.42396,0.1322915 c 0,11.8158185 -3.15183,23.1828455 -8.86186,33.0729155 -5.71003,9.89006 -13.97825,18.303147 -24.211059,24.211067 -10.2328,5.9079 -21.65286,8.86186 -33.07292,8.86185 -11.42006,0 -22.84012,-2.95395 -33.07292,-8.86186 C 22.972411,51.508344 14.704181,43.095257 8.9941515,33.205197 3.2841215,23.315137 0.1322915,11.9481 0.1322915,0.1322925 h 16.5364595 16.53646 16.53646 16.53646 16.53645 16.53646 16.536459 z",
        fill: "#00ff00",
        ...styleDefautPiece

    });

    // 2. Pièce lunette-003-2Convexes
    const p2 = creerElementSVG("path", {
        id: "lunette-003-2Convexes",
        class: "tangram-piece",
        d: "m 33.205201,57.416133 c 4.57996,-2.64412 8.937,-5.92802 12.89634,-9.771152 3.95934,-3.84314 7.52097,-8.24551 10.510112,-13.12656 2.98913,-4.88105 5.40577,-10.24079 7.07511,-15.99866 1.66934,-5.75787 2.5914,-11.9138695 2.59137,-18.3874695 h -8.26824 -8.268222 -8.26823 -8.26823 -8.26823 -8.26823 -8.2682295 -8.26823 c 10e-6,5.9079 0.78798,11.7035995 2.2897,17.2585795 1.50171,5.55498 3.71718,10.86924 6.5722,15.81426 2.8550095,4.94502 6.3495695,9.52079 10.4094695,13.5988 4.0599,4.078012 8.68515,7.658252 13.80154,10.612202 z",
        fill: "#ff8080",
        ...styleDefautPiece

    });

    // 3. Pièce lunette-004-2Convexes
    const p3 = creerElementSVG("path", {
        id: "lunette-004-2Convexes",
        class: "tangram-piece",
        d: "m 33.205211,57.416122 c 4.57996,-2.64412 8.937,-5.92802 12.89634,-9.77115 3.95934,-3.84314 7.52097,-8.2455 10.51011,-13.12655 2.98914,-4.88106 5.40577,-10.2408 7.07511,-15.99867 1.66935,-5.75787 2.59139,-11.9138704 2.59136,-18.3874605 h -8.26823 -8.26823 -8.26822 -8.26823 -8.26823 -8.26823 -8.2682395 -8.26823 c 10e-6,5.9078901 0.78798,11.7035905 2.2897,17.2585705 1.50172,5.55498 3.71718,10.86925 6.57219,15.81427 2.8550095,4.94501 6.3495795,9.52079 10.4094895,13.5988 4.0599,4.078 8.68515,7.65824 13.80154,10.61219 z",
        fill: "#c8ab37",
        ...styleDefautPiece

    });

    // 4. Pièce lunette-005-1Concave1Convexe
    const p4 = creerElementSVG("path", {
        id: "lunette-005-1Concave1Convexe",
        class: "tangram-piece",
        d: "m 66.277791,0.13227651 c 0,0 -6.21605,3.51855899 -13.26425,5.73406599 -6.65822,2.092918 -14.02105,3.119892 -19.71614,3.127882 -5.69508,0.008 -11.3912,-0.71866 -16.94114,-2.180156 -5.54991,-1.46149 -10.9536495,-3.65783 -16.06396952,-6.58921999 l -0.04,4.6e-5 -0.04,3.8e-5 -0.04,4.7e-5 -0.04,4.6e-5 C 0.14879148,12.024248 3.3077315,23.37224 9.0171515,33.245339 c 5.7094195,9.873104 13.9693095,18.271314 24.1877195,24.17098 10.23279,-5.907905 18.50102,-14.320989 24.21105,-24.211057 5.71003,-9.890059 8.86186,-21.257096 8.86186,-33.07291349 v -2e-6 -1e-6 l -1e-5,-7e-6 z",
        fill: "#8080ff",
        ...styleDefautPiece

    });

    // 5. Pièce lunette-006-PetitConcave
    const p5 = creerElementSVG("path", {
        id: "lunette-006-PetitConcave",
        class: "tangram-piece",
        d: "m 66.278131,0.3172915 c -2e-5,-0.0154 -4e-5,-0.0308 -5e-5,-0.0463 -1e-5,-0.0154 -1e-5,-0.0308 -1e-5,-0.0462 0,-0.0154 0,-0.0308 1e-5,-0.0463 1e-5,-0.0154 3e-5,-0.0308 5e-5,-0.0462 H 49.741671 33.205211 16.668751 0.1322915 c 2e-5,11.8157895 3.15187,23.1828095 8.8619,33.0728495 5.7100295,9.89004 13.9782495,18.3031 24.2110295,24.211 6e-5,-11.79924 3.14317,-23.15162 8.83882,-33.03267 5.69565,-9.88105 13.94383,-18.2907695 24.154,-24.2046695 l 0.02,0.0346 0.02,0.0346 0.02,0.0346 z",
        fill: "#dd55ff",
        ...styleDefautPiece

    });

    // 6. Pièce lunette-007-GrandConcave
    const p6 = creerElementSVG("path", {
        id: "lunette-007-GrandConcave",
        class: "tangram-piece",
        d: "m 99.351041,57.416133 c -10.2328,5.9079 -21.65286,8.86186 -33.072916,8.86186 -11.42007,0 -22.84013,-2.95396 -33.072922,-8.86187 -10.23278,-5.90789 -18.50099,-14.32096 -24.2110215,-24.21099 -5.71003,-9.89004 -8.86187,-21.257052 -8.86189,-33.0728415 h 16.5364515 16.53646 16.536462 l 16.53646,10e-6 c -5e-5,8.77149 1.742136,17.3633715 5.034936,25.3129815 3.29279,7.9496 8.13618,15.25693 14.33855,21.45935 2.04377,2.04369 4.21709,3.94902 6.50523,5.7047 2.28814,1.75568 4.69111,3.36171 7.1942,4.8068 z",
        fill: "#eeffaa",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 132.42, y: 0.13}, {x: 123.56, y: 33.21}, {x: 99.35, y: 57.42}, {x: 66.28, y: 66.28}, {x: 33.21, y: 57.42}, {x: 8.99, y: 33.21}, {x: 0.13, y: 0.13}, {x: 16.67, y: 0.13}, {x: 33.21, y: 0.13}, {x: 49.74, y: 0.13}, {x: 66.28, y: 0.13}, {x: 82.81, y: 0.13}, {x: 99.35, y: 0.13}, {x: 115.89, y: 0.13}];
    const pts1 = [{x: 132.42, y: 0.13}, {x: 123.56, y: 33.21}, {x: 99.35, y: 57.42}, {x: 66.28, y: 66.28}, {x: 33.21, y: 57.42}, {x: 8.99, y: 33.21}, {x: 0.13, y: 0.13}, {x: 16.67, y: 0.13}, {x: 33.21, y: 0.13}, {x: 49.74, y: 0.13}, {x: 66.28, y: 0.13}, {x: 82.81, y: 0.13}, {x: 99.35, y: 0.13}, {x: 115.89, y: 0.13}];
    const pts2 = [{x: 33.21, y: 57.42}, {x: 46.1, y: 47.64}, {x: 56.61, y: 34.52}, {x: 63.69, y: 18.52}, {x: 66.28, y: 0.13}, {x: 58.01, y: 0.13}, {x: 49.74, y: 0.13}, {x: 41.47, y: 0.13}, {x: 33.21, y: 0.13}, {x: 24.94, y: 0.13}, {x: 16.67, y: 0.13}, {x: 8.4, y: 0.13}, {x: 0.13, y: 0.13}, {x: 2.42, y: 17.39}, {x: 8.99, y: 33.21}, {x: 19.4, y: 46.8}, {x: 33.21, y: 57.42}];
    const pts3 = [{x: 33.21, y: 57.42}, {x: 46.1, y: 47.64}, {x: 56.61, y: 34.52}, {x: 63.69, y: 18.52}, {x: 66.28, y: 0.13}, {x: 58.01, y: 0.13}, {x: 49.74, y: 0.13}, {x: 41.47, y: 0.13}, {x: 33.21, y: 0.13}, {x: 24.94, y: 0.13}, {x: 16.67, y: 0.13}, {x: 8.4, y: 0.13}, {x: 0.13, y: 0.13}, {x: 2.42, y: 17.39}, {x: 8.99, y: 33.21}, {x: 19.4, y: 46.8}, {x: 33.21, y: 57.42}];
    const pts4 = [{x: 66.28, y: 0.13}, {x: 53.01, y: 5.87}, {x: 33.3, y: 8.99}, {x: 16.36, y: 6.81}, {x: 0.29, y: 0.22}, {x: 0.25, y: 0.22}, {x: 0.21, y: 0.22}, {x: 0.17, y: 0.22}, {x: 0.13, y: 0.23}, {x: 9.02, y: 33.25}, {x: 33.2, y: 57.42}, {x: 57.42, y: 33.21}, {x: 66.28, y: 0.13}, {x: 66.28, y: 0.13}, {x: 66.28, y: 0.13}, {x: 66.28, y: 0.13}];
    const pts5 = [{x: 66.28, y: 0.32}, {x: 66.28, y: 0.27}, {x: 66.28, y: 0.22}, {x: 66.28, y: 0.18}, {x: 66.28, y: 0.13}, {x: 49.74, y: 0.13}, {x: 33.21, y: 0.13}, {x: 16.67, y: 0.13}, {x: 0.13, y: 0.13}, {x: 8.99, y: 33.21}, {x: 33.21, y: 57.42}, {x: 42.04, y: 24.38}, {x: 66.2, y: 0.18}, {x: 66.22, y: 0.21}, {x: 66.24, y: 0.25}, {x: 66.26, y: 0.28}];
    const pts6 = [{x: 99.35, y: 57.42}, {x: 66.28, y: 66.28}, {x: 33.21, y: 57.42}, {x: 8.99, y: 33.21}, {x: 0.13, y: 0.13}, {x: 16.67, y: 0.13}, {x: 33.21, y: 0.13}, {x: 49.74, y: 0.13}, {x: 66.28, y: 0.13}, {x: 71.31, y: 25.45}, {x: 85.65, y: 46.9}, {x: 92.16, y: 52.61}, {x: 99.35, y: 57.42}];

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
            id: "lunette-001-demiCercle", type: "lunette-001-demiCercle".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "lunette-002-demiCercle", type: "lunette-002-demiCercle".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "lunette-003-2Convexes", type: "lunette-003-2Convexes".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "lunette-004-2Convexes", type: "lunette-004-2Convexes".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "lunette-005-1Concave1Convexe", type: "lunette-005-1Concave1Convexe".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "lunette-006-PetitConcave", type: "lunette-006-PetitConcave".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: true,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "lunette-007-GrandConcave", type: "lunette-007-GrandConcave".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: true,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        }
    ];
}
