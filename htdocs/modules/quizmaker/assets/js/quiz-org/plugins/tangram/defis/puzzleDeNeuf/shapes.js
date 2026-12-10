const svgNS = "http://www.w3.org/2000/svg";

//--------------------------------------------------
// valeur globale  qui peuvent etre individualisé dans chaque solution
//--------------------------------------------------
export const tangramConfig = {
    angleDeRotation : 30,
    zoomDefi : 1,
    orientationImg : 0,
    couleurPiecesMobiles : 'blue',
    couleurPiecesFixes : 'red',
    couleurPiecesRetournees : 'green',
    couleurApplicationMode : 1,
    globalStroke : "#00CCFF",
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

    // 0. Pièce PuzzleDeNeuf-001-GrandTriangleIsocele
    const p0 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-001-GrandTriangleIsocele",
        class: "tangram-piece",
        d: "M 66.248732,114.67481 49.719619,86.03918 33.190507,57.40355 16.661394,28.767921 0.13228133,0.132291 H 33.190506 66.248731 99.306955 132.36518 L 115.83607,28.767921 99.306956,57.40355 82.777844,86.03918 Z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 1. Pièce PuzzleDeNeuf-002-GrandTriangleIsocele
    const p1 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-002-GrandTriangleIsocele",
        class: "tangram-piece",
        d: "M 66.248739,114.67482 49.719624,86.039192 33.19051,57.403552 16.661396,28.767922 0.13228133,0.132291 H 33.190512 66.248742 99.306973 132.3652 l -16.52911,28.635631 -16.529119,28.63563 -16.529116,28.63564 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 2. Pièce PuzzleDeNeuf-003-PetitTriangleIsocele
    const p2 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-003-PetitTriangleIsocele",
        class: "tangram-piece",
        d: "m 88.302241,0.132291 -22.04249,0.002 -22.04249,0.002 -22.04249,0.002 -22.04248968,0.002 11.01940968,19.08617 11.0194,19.08617 11.01941,19.08618 11.01941,19.08617 11.02308,-19.08842 11.02308,-19.08843 11.02309,-19.08842 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 3. Pièce PuzzleDeNeuf-004-PetitTriangleIsocele
    const p3 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-004-PetitTriangleIsocele",
        class: "tangram-piece",
        d: "m 88.302261,0.132291 -22.0425,0.0023 -22.04249,0.0023 -22.0425,0.0023 -22.04248968,0.0023 11.01939968,19.086174 11.01941,19.086174 11.0194,19.086174 11.01941,19.086174 11.02309,-19.088424 11.02309,-19.088424 11.02309,-19.088424 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 4. Pièce PuzzleDeNeuf-005-GrandTriangleRectangle
    const p4 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-005-GrandTriangleRectangle",
        class: "tangram-piece",
        d: "m 0.132301,0.132291 h 38.18083 38.180829 38.18083 38.18083 l -38.18083,22.03881 -38.180835,22.03881 -38.180834,22.0388 -38.18083,22.03881 v -22.03881 l 1e-5,-22.0388 v -22.03881 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 5. Pièce PuzzleDeNeuf-006-MoyenTriangleRectangle
    const p5 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-006-MoyenTriangleRectangle",
        class: "tangram-piece",
        d: "m 0.132291,76.494009 0.0018,-19.087229 0.0018,-19.08723 0.0018,-19.087229 0.0018,-19.08723 33.063743,-0.0032 33.06374,-0.0032 33.06375,-0.0032 33.063736,-0.0032 -33.065486,19.090412 -33.0655,19.090412 -33.06549,19.090412 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 6. Pièce PuzzleDeNeuf-007-PetitTriangleRectangle
    const p6 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-007-PetitTriangleRectangle",
        class: "tangram-piece",
        d: "m 0.132291,0.132291 38.174508,0.004 38.1745,0.004 -19.08618,11.0194 -19.08618,11.01941 -19.086184,11.0194 -19.086184,11.01941 -0.0021,-22.04231 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 7. Pièce PuzzleDeNeuf-008-Trapeze
    const p7 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-008-Trapeze",
        class: "tangram-piece",
        d: "m 88.399132,0.13231107 -5.511538,9.54414503 -5.511537,9.5441449 -5.511538,9.544145 -5.511538,9.544145 -11.021262,10e-4 -11.021263,10e-4 -11.021262,0.001 -11.021263,10e-4 -5.509702,-9.543087 -5.509702,-9.543088 -5.5097029,-9.5430869 -5.50970201,-9.54308803 22.04250291,-0.0021 22.042502,-0.0021 22.042503,-0.0021 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // 8. Pièce PuzzleDeNeuf-009-Trapeze
    const p8 = creerElementSVG("path", {
        id: "PuzzleDeNeuf-009-Trapeze",
        class: "tangram-piece",
        d: "m 88.399176,0.14058284 -5.509698,9.54308496 -5.509698,9.5430852 -5.509699,9.543085 -5.509698,9.543085 -11.02126,-10e-4 -11.02126,-10e-4 -11.02126,-0.001 -11.02126,-10e-4 L 16.763801,28.76477 11.252253,19.220618 5.7407127,9.6764658 0.22917273,0.13231284 l 22.04250127,0.0021 22.042501,0.0021 22.0425,0.0021 z",
        fill: "#d5e5ff",
        ...styleDefautPiece

    });

    // Injection dans le conteneur SVG

    // Définition des tableaux de points
    const pts0 = [{x: 66.25, y: 114.67}, {x: 49.72, y: 86.04}, {x: 33.19, y: 57.4}, {x: 16.66, y: 28.77}, {x: 0.13, y: 0.13}, {x: 33.19, y: 0.13}, {x: 66.25, y: 0.13}, {x: 99.31, y: 0.13}, {x: 132.37, y: 0.13}, {x: 115.84, y: 28.77}, {x: 99.31, y: 57.4}, {x: 82.78, y: 86.04}];
    const pts1 = [{x: 66.25, y: 114.67}, {x: 49.72, y: 86.04}, {x: 33.19, y: 57.4}, {x: 16.66, y: 28.77}, {x: 0.13, y: 0.13}, {x: 33.19, y: 0.13}, {x: 66.25, y: 0.13}, {x: 99.31, y: 0.13}, {x: 132.37, y: 0.13}, {x: 115.84, y: 28.77}, {x: 99.31, y: 57.4}, {x: 82.78, y: 86.04}];
    const pts2 = [{x: 88.3, y: 0.13}, {x: 66.26, y: 0.13}, {x: 44.22, y: 0.14}, {x: 22.17, y: 0.14}, {x: 0.13, y: 0.14}, {x: 11.15, y: 19.23}, {x: 22.17, y: 38.31}, {x: 33.19, y: 57.4}, {x: 44.21, y: 76.48}, {x: 55.23, y: 57.4}, {x: 66.26, y: 38.31}, {x: 77.28, y: 19.22}];
    const pts3 = [{x: 88.3, y: 0.13}, {x: 66.26, y: 0.13}, {x: 44.22, y: 0.14}, {x: 22.17, y: 0.14}, {x: 0.13, y: 0.14}, {x: 11.15, y: 19.23}, {x: 22.17, y: 38.31}, {x: 33.19, y: 57.4}, {x: 44.21, y: 76.49}, {x: 55.23, y: 57.4}, {x: 66.26, y: 38.31}, {x: 77.28, y: 19.22}];
    const pts4 = [{x: 0.13, y: 0.13}, {x: 38.31, y: 0.13}, {x: 76.49, y: 0.13}, {x: 114.67, y: 0.13}, {x: 152.86, y: 0.13}, {x: 114.67, y: 22.17}, {x: 76.49, y: 44.21}, {x: 38.31, y: 66.25}, {x: 0.13, y: 88.29}, {x: 0.13, y: 66.25}, {x: 0.13, y: 44.21}, {x: 0.13, y: 22.17}];
    const pts5 = [{x: 0.13, y: 76.49}, {x: 0.13, y: 57.41}, {x: 0.14, y: 38.32}, {x: 0.14, y: 19.23}, {x: 0.14, y: 0.15}, {x: 33.2, y: 0.14}, {x: 66.27, y: 0.14}, {x: 99.33, y: 0.14}, {x: 132.39, y: 0.13}, {x: 99.33, y: 19.22}, {x: 66.26, y: 38.31}, {x: 33.2, y: 57.4}];
    const pts6 = [{x: 0.13, y: 0.13}, {x: 38.31, y: 0.14}, {x: 76.48, y: 0.14}, {x: 57.4, y: 11.16}, {x: 38.31, y: 22.18}, {x: 19.22, y: 33.2}, {x: 0.14, y: 44.22}, {x: 0.13, y: 22.18}];
    const pts7 = [{x: 88.4, y: 0.13}, {x: 82.89, y: 9.68}, {x: 77.38, y: 19.22}, {x: 71.86, y: 28.76}, {x: 66.35, y: 38.31}, {x: 55.33, y: 38.31}, {x: 44.31, y: 38.31}, {x: 33.29, y: 38.31}, {x: 22.27, y: 38.31}, {x: 16.76, y: 28.77}, {x: 11.25, y: 19.23}, {x: 5.74, y: 9.68}, {x: 0.23, y: 0.14}, {x: 22.27, y: 0.14}, {x: 44.31, y: 0.14}, {x: 66.36, y: 0.13}];
    const pts8 = [{x: 88.4, y: 0.14}, {x: 82.89, y: 9.68}, {x: 77.38, y: 19.23}, {x: 71.87, y: 28.77}, {x: 66.36, y: 38.31}, {x: 55.34, y: 38.31}, {x: 44.32, y: 38.31}, {x: 33.3, y: 38.31}, {x: 22.28, y: 38.31}, {x: 16.76, y: 28.76}, {x: 11.25, y: 19.22}, {x: 5.74, y: 9.68}, {x: 0.23, y: 0.13}, {x: 22.27, y: 0.13}, {x: 44.31, y: 0.14}, {x: 66.36, y: 0.14}];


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
            id: "PuzzleDeNeuf-001-GrandTriangleIsocele", type: "PuzzleDeNeuf-001-GrandTriangleIsocele".split('-')[2], element: p0, points: pts0,
            isFixed: true, x: 230, y: 19, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c0.centerX, centerY: c0.centerY, couleurBase: p0.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-002-GrandTriangleIsocele", type: "PuzzleDeNeuf-002-GrandTriangleIsocele".split('-')[2], element: p1, points: pts1,
            isFixed: false, x: 231, y: 159, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c1.centerX, centerY: c1.centerY, couleurBase: p1.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-003-PetitTriangleIsocele", type: "PuzzleDeNeuf-003-PetitTriangleIsocele".split('-')[2], element: p2, points: pts2,
            isFixed: false, x: 160, y: 247, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c2.centerX, centerY: c2.centerY, couleurBase: p2.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-004-PetitTriangleIsocele", type: "PuzzleDeNeuf-004-PetitTriangleIsocele".split('-')[2], element: p3, points: pts3,
            isFixed: false, x: 319, y: 247, angle: 0, rotationStep: 120,
            isFlipAllowed: false, isFlipped: false,
            centerX: c3.centerX, centerY: c3.centerY, couleurBase: p3.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-005-GrandTriangleRectangle", type: "PuzzleDeNeuf-005-GrandTriangleRectangle".split('-')[2], element: p4, points: pts4,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c4.centerX, centerY: c4.centerY, couleurBase: p4.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-006-MoyenTriangleRectangle", type: "PuzzleDeNeuf-006-MoyenTriangleRectangle".split('-')[2], element: p5, points: pts5,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c5.centerX, centerY: c5.centerY, couleurBase: p5.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-007-PetitTriangleRectangle", type: "PuzzleDeNeuf-007-PetitTriangleRectangle".split('-')[2], element: p6, points: pts6,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: true, isFlipped: false,
            centerX: c6.centerX, centerY: c6.centerY, couleurBase: p6.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-008-Trapeze", type: "PuzzleDeNeuf-008-Trapeze".split('-')[2], element: p7, points: pts7,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c7.centerX, centerY: c7.centerY, couleurBase: p7.getAttribute("fill") 
        },
        {
            id: "PuzzleDeNeuf-009-Trapeze", type: "PuzzleDeNeuf-009-Trapeze".split('-')[2], element: p8, points: pts8,
            isFixed: false, x: 160, y: 59, angle: 0, rotationStep: 0,
            isFlipAllowed: false, isFlipped: false,
            centerX: c8.centerX, centerY: c8.centerY, couleurBase: p8.getAttribute("fill") 
        }
    ];
}

