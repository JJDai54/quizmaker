const svgNS = "http://www.w3.org/2000/svg";

//--------------------------------------------------
// valeur globale  qui peuvent etre individualisé dans chaque solution
//--------------------------------------------------
export const tangramConfig = {
    angleDeRotation : 15,
    zoomDefi : 1,
    orientationImg : 0,
    couleurPiecesMobiles : 'green',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'darkolivegreen',
    couleurApplicationMode : 1,
    globalStroke : "navajowhite",
    globalStrokeWidth : "1px",
    couleurSVGBackground : {
        type: "linear",
        angle: 45,  
        colors: ["#2c3e50", "#4ca1af"]
    },
    bravoColor : "lime",
}

//--------------------------------------------------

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

    // 0. Pièce cercle-001-ArcRectangle
    const p0 = creerElementSVG("path", {
        id: "cercle-001-ArcRectangle",
        class: "tangram-piece",
        d: "m 139.88014,84.301731 c -0.57214,-1.07517 -2.88547,-4.7608 -4.44379,-7.0799 -8.26509,-12.30018 -18.72274,-23.29382 -30.61837,-32.18771 -10.561586,-7.89646 -22.083406,-14.07657 -34.656516,-18.589135 -1.618,-0.580712 -3.19563,-1.128753 -3.50584,-1.217871 -0.31022,-0.08912 -1.76312,-0.526191 -3.22868,-0.971275 -10.8754,-3.302806 -24.59225,-5.43424 -35.04027,-5.444837 l -2.70907,-0.0027 v 32.946538 32.94655 h 57.2076 57.207596 z",
        fill: "#aad400",
        ...styleDefautPiece

    });

    // 1. Pièce cercle-002-ArcRectangle
    const p1 = creerElementSVG("path", {
        id: "cercle-002-ArcRectangle",
        class: "tangram-piece",
        d: "m 139.88014,84.301731 c -0.57214,-1.07517 -2.88547,-4.7608 -4.44379,-7.0799 -8.26509,-12.30018 -18.72274,-23.29382 -30.61837,-32.18771 -10.561586,-7.89646 -22.083406,-14.07657 -34.656516,-18.589135 -1.618,-0.580712 -3.19563,-1.128753 -3.50584,-1.217871 -0.31022,-0.08912 -1.76312,-0.526191 -3.22868,-0.971275 -10.8754,-3.302806 -24.59225,-5.43424 -35.04027,-5.444837 l -2.70907,-0.0027 v 32.946538 32.94655 h 57.2076 57.207596 z",
        fill: "#37abc8ff",
        ...styleDefautPiece

    });

    // 2. Pièce cercle-003-TriangleArrondi
    const p2 = creerElementSVG("path", {
        id: "cercle-003-TriangleArrondi",
        class: "tangram-piece",
        d: "m 157.34212,80.554171 c -0.48615,-16.70744 -4.21933,-33.154699 -11.13663,-49.0646 -1.04062,-2.39344 -4.11224,-8.580633 -5.46677,-11.011793 l -0.89062,-1.598475 -57.085266,-0.0355 -57.085272,-0.0355 65.802062,32.848859 c 36.191126,18.066879 65.841526,32.848869 65.889766,32.848869 0.0482,0 0.036,-1.77832 -0.0273,-3.95182 z",
        fill: "#ff8080",
        ...styleDefautPiece

    });

    // 3. Pièce cercle-004-TriangleArrondi
    const p3 = creerElementSVG("path", {
        id: "cercle-004-TriangleArrondi",
        class: "tangram-piece",
        d: "m 157.34212,80.554171 c -0.48615,-16.70744 -4.21933,-33.154699 -11.13663,-49.0646 -1.04062,-2.39344 -4.11224,-8.580633 -5.46677,-11.011793 l -0.89062,-1.598475 -57.085266,-0.0355 -57.085272,-0.0355 65.802062,32.848859 c 36.191126,18.066879 65.841526,32.848869 65.889766,32.848869 0.0482,0 0.036,-1.77832 -0.0273,-3.95182 z",
        fill: "#ffff00",
        ...styleDefautPiece

    });

    // 4. Pièce cercle-005-Triangle
    const p4 = creerElementSVG("path", {
        id: "cercle-005-Triangle",
        class: "tangram-piece",
        d: "m 25.677604,18.808303 132.404186,0.0671 -132.404186,66.07057 z",
        fill: "#ff00ff",
        ...styleDefautPiece

    });

    // 5. Pièce cercle-006-Triangle
    const p5 = creerElementSVG("path", {
        id: "cercle-006-Triangle",
        class: "tangram-piece",
        d: "m 25.677604,18.808303 132.404186,0.0671 -132.404186,66.07057 z",
        fill: "#0000ffff",
        ...styleDefautPiece

    });

    // 6. Pièce cercle-007-Triangle
    const p6 = creerElementSVG("path", {
        id: "cercle-007-Triangle",
        class: "tangram-piece",
        d: "m 25.677604,18.808303 132.404186,0.0671 -132.404186,66.07057 z",
        fill: "#7fff2a",
        ...styleDefautPiece

    });

    // 7. Pièce cercle-008-Triangle
    const p7 = creerElementSVG("path", {
        id: "cercle-008-Triangle",
        class: "tangram-piece",
        d: "m 25.677604,18.808303 132.404186,0.0671 -132.404186,66.07057 z",
        fill: "#00ffff",
        ...styleDefautPiece

    });

    // 8. Pièce cercle-009-ArcQuart
    const p8 = creerElementSVG("path", {
        id: "cercle-009-ArcQuart",
        class: "tangram-piece",
        d: "M 147.73881,150.29775 C 120.11469,148.1177 94.090329,137.50432 72.834279,119.74983 68.524229,116.14978 61.619484,109.33951 57.876684,104.99688 47.055984,92.442125 38.640914,77.961165 33.209734,62.549165 c -4.42449,-12.5553 -6.99501,-26.0212 -7.37779,-38.64919 l -0.15434,-5.09168 65.977525,33.01454 65.977571,33.01453 0.0797,8.5146 c 0.0438,4.68303 0.002,19.473955 -0.0931,32.868795 l -0.17279,24.35424 -3.5388,-0.0348 c -1.94634,-0.0192 -4.72231,-0.12824 -6.16883,-0.2424 z",
        fill: "#ffb380ff",
        ...styleDefautPiece

    });

    // 9. Pièce cercle-010-ArcQuart
    const p9 = creerElementSVG("path", {
        id: "cercle-010-ArcQuart",
        class: "tangram-piece",
        d: "M 147.73881,150.29775 C 120.11469,148.1177 94.090329,137.50432 72.834279,119.74983 68.524229,116.14978 61.619484,109.33951 57.876684,104.99688 47.055984,92.442125 38.640914,77.961165 33.209734,62.549165 c -4.42449,-12.5553 -6.99501,-26.0212 -7.37779,-38.64919 l -0.15434,-5.09168 65.977525,33.01454 65.977571,33.01453 0.0797,8.5146 c 0.0438,4.68303 0.002,19.473955 -0.0931,32.868795 l -0.17279,24.35424 -3.5388,-0.0348 c -1.94634,-0.0192 -4.72231,-0.12824 -6.16883,-0.2424 z",
        fill: "#c8ab37",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 139.88, y: 84.3}, {x: 135.44, y: 77.22}, {x: 104.82, y: 45.03}, {x: 70.16, y: 26.44}, {x: 66.66, y: 25.23}, {x: 63.43, y: 24.26}, {x: 28.39, y: 18.81}, {x: 25.68, y: 18.81}, {x: 25.68, y: 51.75}, {x: 25.68, y: 84.7}, {x: 82.89, y: 84.7}, {x: 140.09, y: 84.7}];
    const pts1 = [{x: 139.88, y: 84.3}, {x: 135.44, y: 77.22}, {x: 104.82, y: 45.03}, {x: 70.16, y: 26.44}, {x: 66.66, y: 25.23}, {x: 63.43, y: 24.26}, {x: 28.39, y: 18.81}, {x: 25.68, y: 18.81}, {x: 25.68, y: 51.75}, {x: 25.68, y: 84.7}, {x: 82.89, y: 84.7}, {x: 140.09, y: 84.7}];
    const pts2 = [{x: 157.34, y: 80.55}, {x: 146.21, y: 31.49}, {x: 140.74, y: 20.48}, {x: 139.85, y: 18.88}, {x: 82.76, y: 18.84}, {x: 25.68, y: 18.81}, {x: 91.48, y: 51.66}, {x: 157.37, y: 84.51}, {x: 157.34, y: 80.55}];
    const pts3 = [{x: 157.34, y: 80.55}, {x: 146.21, y: 31.49}, {x: 140.74, y: 20.48}, {x: 139.85, y: 18.88}, {x: 82.76, y: 18.84}, {x: 25.68, y: 18.81}, {x: 91.48, y: 51.66}, {x: 157.37, y: 84.51}, {x: 157.34, y: 80.55}];
    const pts4 = [{x: 25.68, y: 18.81}, {x: 158.08, y: 18.88}, {x: 25.68, y: 84.95}];
    const pts5 = [{x: 25.68, y: 18.81}, {x: 158.08, y: 18.88}, {x: 25.68, y: 84.95}];
    const pts6 = [{x: 158.08, y: 18.88}, {x: 25.68, y: 84.95}, {x: 25.68, y: 18.81}];
    const pts7 = [{x: 158.08, y: 18.88}, {x: 25.68, y: 84.95}, {x: 25.68, y: 18.81}];
    const pts8 = [{x: 147.74, y: 150.3}, {x: 72.83, y: 119.75}, {x: 57.88, y: 105}, {x: 33.21, y: 62.55}, {x: 25.83, y: 23.9}, {x: 25.68, y: 18.81}, {x: 91.66, y: 51.82}, {x: 157.63, y: 84.84}, {x: 157.71, y: 93.35}, {x: 157.62, y: 126.22}, {x: 157.45, y: 150.58}, {x: 153.91, y: 150.54}, {x: 147.74, y: 150.3}];
    const pts9 = [{x: 147.74, y: 150.3}, {x: 72.83, y: 119.75}, {x: 57.88, y: 105}, {x: 33.21, y: 62.55}, {x: 25.83, y: 23.9}, {x: 25.68, y: 18.81}, {x: 91.66, y: 51.82}, {x: 157.63, y: 84.84}, {x: 157.71, y: 93.35}, {x: 157.62, y: 126.22}, {x: 157.45, y: 150.58}, {x: 153.91, y: 150.54}, {x: 147.74, y: 150.3}];



// Fonction pour appliquer un ajustement de centre selon le type ou l'ID si nécessaire
    function corrigerCentre(type, c) {
        let correctionX = 0;
        let correctionY = 0;

        switch (type) {
            case "ArcQuart":
                // Ajustez ces valeurs selon le décalage constaté à l'écran
                correctionX = 0; 
                correctionY = 0;
                break;
            case "Triangle":
                correctionX = 0;
                correctionY = 0;
                break;
            case "ArcRectangle":
                correctionX = 0;
                correctionY = 0;
                break;
            case "TriangleArrondi":
                correctionX = 0;
                correctionY = 0;
                break;
        }

        return {
            centerX: c.centerX + correctionX,
            centerY: c.centerY + correctionY
        };
    }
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

    const cc0 = corrigerCentre("ArcRectangle", c0);
    const cc1 = corrigerCentre("ArcRectangle", c1);
    const cc2 = corrigerCentre("TriangleArrondi", c2);
    const cc3 = corrigerCentre("TriangleArrondi", c3);
    const cc4 = corrigerCentre("Triangle", c4);
    const cc5 = corrigerCentre("Triangle", c5);
    const cc6 = corrigerCentre("Triangle", c6);
    const cc7 = corrigerCentre("Triangle", c7);
    const cc8 = corrigerCentre("ArcQuart", c8);
    const cc9 = corrigerCentre("ArcQuart", c9);



    // Tableau de retour
    return [
        {
            id: "cercle-001-ArcRectangle", type: "cercle-001-ArcRectangle".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc0.centerX, centerY: cc0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "cercle-002-ArcRectangle", type: "cercle-002-ArcRectangle".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc1.centerX, centerY: cc1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "cercle-003-TriangleArrondi", type: "cercle-003-TriangleArrondi".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc2.centerX, centerY: cc2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "cercle-004-TriangleArrondi", type: "cercle-004-TriangleArrondi".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc3.centerX, centerY: cc3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "cercle-005-Triangle", type: "cercle-005-Triangle".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc4.centerX, centerY: cc4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "cercle-006-Triangle", type: "cercle-006-Triangle".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc5.centerX, centerY: cc5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "cercle-007-Triangle", type: "cercle-007-Triangle".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc6.centerX, centerY: cc6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "cercle-008-Triangle", type: "cercle-008-Triangle".split('-')[2], element: p7, points: pts7,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc7.centerX, centerY: cc7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "cercle-009-ArcQuart", type: "cercle-009-ArcQuart".split('-')[2], element: p8, points: pts8,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc8.centerX, centerY: cc8.centerY, couleurBase: p8.getAttribute("fill") 
        },
        {
            id: "cercle-010-ArcQuart", type: "cercle-010-ArcQuart".split('-')[2], element: p9, points: pts9,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: cc9.centerX, centerY: cc9.centerY, couleurBase: p9.getAttribute("fill") 
        }
    ];
}
