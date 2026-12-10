/**
 * Extrait les coordonnées de tous les points (segments) d'un objet Paper.js (Path ou CompoundPath)
 * @param {paper.Path|paper.CompoundPath} item - L'objet silhouette Paper.js
 * @returns {Array<{x: number, y: number}>} - Tableau des points
 */
export function extrairePointsPaper(item) {
    let points = [];
    if (!item) return points;
    
    if (item instanceof paper.CompoundPath) {
        item.children.forEach(subPath => {
            if (subPath.segments) {
                subPath.segments.forEach(seg => {
                    points.push({ x: seg.point.x, y: seg.point.y });
                });
            }
        });
    } else if (item instanceof paper.Path && item.segments) {
        item.segments.forEach(seg => {
            points.push({ x: seg.point.x, y: seg.point.y });
        });
    }
    return points;
}

/**
 * Calcule l'écart de position entre chaque point du tableau A et son voisin le plus proche dans le tableau B.
 * @param {Array<{x: number, y: number}>} pointsA - Points de référence (ex: joueur)
 * @param {Array<{x: number, y: number}>} pointsB - Points cibles (ex: modèle)
 * @returns {Object} - Statistiques et détails des écarts
 */
export function calculerEcartsPositions(pointsA, pointsB) {
    if (!pointsA || !pointsB || pointsA.length === 0 || pointsB.length === 0) {
        return { details: [], max: 0, moyen: 0 };
    }

    let details = [];
    let sommeDistances = 0;
    let maxDistance = 0;

    pointsA.forEach((ptA, index) => {
        let minDistance = Infinity;
        let ptProche = null;

        for (let ptB of pointsB) {
            let dist = Math.hypot(ptA.x - ptB.x, ptA.y - ptB.y);
            if (dist < minDistance) {
                minDistance = dist;
                ptProche = ptB;
            }
        }

        details.push({
            index: index,
            pointA: ptA,
            pointBProche: ptProche,
            ecart: minDistance
        });

        sommeDistances += minDistance;
        if (minDistance > maxDistance) {
            maxDistance = minDistance;
        }
    });

    return {
        details: details,
        max: maxDistance,
        moyen: sommeDistances / pointsA.length
    };
}

/**
 * Aimante les points du joueur sur les points du modèle les plus proches selon un seuil.
 * @param {Array<{x: number, y: number}>} pointsJoueur - Tableau des points du joueur
 * @param {Array<{x: number, y: number}>} pointsModele - Tableau des points du modèle
 * @param {number} seuil - Distance maximale en pixels pour déclencher l'aimantation
 * @returns {Array<{x: number, y: number}>} - Le tableau des points du joueur mis à jour
 */
export function aimanterPoints(pointsJoueur, pointsModele, seuil) {
    if (!pointsJoueur || !pointsModele) return pointsJoueur;

    pointsJoueur.forEach(ptJ => {
        let minDistance = Infinity;
        let ptCible = null;

        for (let ptM of pointsModele) {
            let dist = Math.hypot(ptJ.x - ptM.x, ptJ.y - ptM.y);
            if (dist < minDistance) {
                minDistance = dist;
                ptCible = ptM;
            }
        }

        // Si le point est dans la zone d'attraction, on l'aligne exactement sur le modèle
        if (minDistance <= seuil && ptCible) {
            ptJ.x = ptCible.x;
            ptJ.y = ptCible.y;
        }
    });

    return pointsJoueur;
}

/**
 * Aimante les sommets de la silhouette joueur sur le modèle et retourne le taux de réussite.
 * @returns {Object} { total: number, snapCount: number }
 */
export function aimanterEtCompterPoints(itemJoueur, itemModele, seuil) {
    if (!itemJoueur || !itemModele) return { total: 0, snapCount: 0 };
    
    let pointsModele = [];
    const collectPoints = (obj) => {
        if (obj instanceof paper.CompoundPath) {
            obj.children.forEach(collectPoints);
        } else if (obj instanceof paper.Path && obj.segments) {
            obj.segments.forEach(seg => pointsModele.push(seg.point));
        }
    };
    collectPoints(itemModele);

    if (pointsModele.length === 0) return { total: 0, snapCount: 0 };

    let total = 0;
    let snapCount = 0;

    const snapAndCount = (obj) => {
        if (obj instanceof paper.CompoundPath) {
            obj.children.forEach(snapAndCount);
        } else if (obj instanceof paper.Path && obj.segments) {
            obj.segments.forEach(seg => {
                total++;
                let minDistance = Infinity;
                let ptProche = null;

                for (let ptM of pointsModele) {
                    let dist = Math.hypot(seg.point.x - ptM.x, seg.point.y - ptM.y);
                    if (dist < minDistance) {
                        minDistance = dist;
                        ptProche = ptM;
                    }
                }

                if (minDistance <= seuil && ptProche) {
                    seg.point.x = ptProche.x;
                    seg.point.y = ptProche.y;
                    snapCount++;
                }
            });
        }
    };
    snapAndCount(itemJoueur);

    return { total, snapCount };
}

/**
 * Aimante directement les segments de la silhouette du joueur sur les points les plus proches du modèle.
 * @param {paper.Path|paper.CompoundPath} itemJoueur - La silhouette du joueur
 * @param {paper.Path|paper.CompoundPath} itemModele - La silhouette du modèle
 * @param {number} seuil - Seuil en pixels pour déclencher l'aimantation des sommets
 */
export function aimanterSilhouettePaper(itemJoueur, itemModele, seuil) {
    if (!itemJoueur || !itemModele) return;
    
    // 1. Collecter tous les points du modèle
    let pointsModele = [];
    const collectPoints = (obj) => {
        if (obj instanceof paper.CompoundPath) {
            obj.children.forEach(collectPoints);
        } else if (obj instanceof paper.Path && obj.segments) {
            obj.segments.forEach(seg => pointsModele.push(seg.point));
        }
    };
    collectPoints(itemModele);

    if (pointsModele.length === 0) return;

    // 2. Parcourir et modifier les segments du joueur
    const snapSegments = (obj) => {
        if (obj instanceof paper.CompoundPath) {
            obj.children.forEach(snapSegments);
        } else if (obj instanceof paper.Path && obj.segments) {
            obj.segments.forEach(seg => {
                let minDistance = Infinity;
                let ptProche = null;

                for (let ptM of pointsModele) {
                    let dist = Math.hypot(seg.point.x - ptM.x, seg.point.y - ptM.y);
                    if (dist < minDistance) {
                        minDistance = dist;
                        ptProche = ptM;
                    }
                }

                // Si le sommet est proche du modèle, on le colle exactement dessus
                if (minDistance <= seuil && ptProche) {
                    seg.point.x = ptProche.x;
                    seg.point.y = ptProche.y;
                }
            });
        }
    };
    snapSegments(itemJoueur);
}

/* *****************************************
*
* ****************************************** */
export function afficherCanvasDebug(silhouetteJoueur, silhouetteModele) {
        //if (!showDebugCanvas) return;

        silhouetteJoueur.fillColor = 'rgba(0, 255, 0, 0.4)';
        if (silhouetteModele) {
            silhouetteModele.fillColor = 'rgba(255, 165, 0, 0.4)';
            silhouetteModele.position = new paper.Point(300, 200);
        }
        silhouetteJoueur.position = new paper.Point(300, 200);
        paper.view.center = new paper.Point(300, 200);
        paper.view.draw();
    }