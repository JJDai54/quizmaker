import { langueActuelle, activeTangram, activeSolution, toleranceXY, toleranceAngle, toleranceGeometrique, snapThreshold, setActiveSolution, setActiveTangram} from './tangram-config.js';
import { extrairePointsPaper, calculerEcartsPositions, aimanterEtCompterPoints, aimanterSilhouettePaper, afficherCanvasDebug } from './tangram-functions.js';
        
        const showDebugCanvas = false; // Mettez à true si vous voulez le revoir
        var showDebugDelta = 0; // Mettez à true si vous voulez le revoir
    var debugTrace = {
        "nbElementsJoueur"  : 0,
        "nbElementsModele"  : 0,
    };

  const tangramBtn = {
      'win'         : 'btn-toggle-win-svg',
      'test'        : 'btn-test-svg',
      'pattern'     : 'btn-pattern-svg',
      'silhouette'  : 'btn-silhouette-svg',
      'reset'       : 'btn-reset-svg',
      'undo'        : 'btn-undo-svg',
  }
    
export class TangramQuiz {
    constructor(optionsArr = {}) {
    
        // 1. Déstructuration des options avec valeurs par défaut sur une ligne séparée
        const { 
            prefixId = 'tgm', 
            profile = 'dev',      
            showSilhouette = 0,
            silhouetteOpacity = 0.5,      
            silhouetteColor = 'silver',      
            fillColor = 0,
            defisUrl = '../defis',
            snapThreshold = 10, //seuil d'accrochage
            bolCheckWinCondition = true,
            gameBoardMarge = 12,
            seuilAimantationVertices = 12,
            facteurDeGonflement = 1.02,
            randomPosition = 1,
            flippedAllowed = 1, // <-- 1. Ajouter la valeur par défaut ici            
            tangramPath = "../../defis",    
            messagesPath = "./languages",
        } = optionsArr;

        //----------------------------------------------------
        // recupe des options du tableau passé en parametre
        //----------------------------------------------------
        this.prefixId = prefixId;
        this.profile = profile;        
        this.showSilhouette = showSilhouette;
        this.silhouetteOpacity = silhouetteOpacity;        
        this.silhouetteColor = silhouetteColor;        
        this.fillColor = fillColor;
        this.imgSrcUrl = defisUrl;    
        this.snapThreshold = snapThreshold;
        this.bolCheckWinCondition = bolCheckWinCondition;
        this.gameBoardMarge = gameBoardMarge;
        this.seuilAimantationVertices = seuilAimantationVertices;
        this.facteurDeGonflement = facteurDeGonflement;
        this.flippedAllowed = flippedAllowed; // <-- 2. Assigner la propriété    
        this.randomPosition = randomPosition;
        this.tangramPath = tangramPath;    
        this.messagesPath = messagesPath;
        //----------------------------------------------------
        // Propriétés internes
        this.slideId = this.getId('gameBoard');
        this.svgSize = { w: 600, h: 400 };
        this.initialiserPiecesFn = null;
        this.messages = {};
        this.targetSolution = {};
        this.allPieces = [];
        this.svgContainer = null;
        this.savedPiecesState = null;
        this.historiqueEtats = [];
        this.TAILLE_MAX_HISTORIQUE = 50;
        this.SILHOUETTE_GROUP_ID = "silhouette-group";
        this.isPuzzleSolved = false;
        this.dernierePieceUtilisee = null;
        this.isDragging = false;
        this.tangramConfig = null;
       
    }


//alert(`Class TangramQuiz :\n slideId = ${this.slideId} \n prefixId =  ${this.prefixId}`);    
//alert(`this.profile = ${this.profile}`)    


    getId(id) {
        if(this.prefixId){
            return `${this.prefixId}-${id}`;
        }else{
            return id;
        }
    }

    getTangramConfigDefault() {
        this.tangramConfig = {
            zoomShapes: 1,
            zoomDefi: 1,
            angleDeRotation: 90,
            orientationImg: 0,
            couleurPiecesMobiles: undefined,
            couleurPiecesFixes: undefined,
            couleurPiecesRetournees: 'blue',
            //couleurApplicationMode: undefined, //obsolette : remplacé par fillcolor
            couleurSVGBackground: undefined,
            globalStroke: "red",
            globalStrokeWidth: "1px",
        };
    }
    
    setNewDefi(newDefi, newTangram = null){
        if(newTangram){
            setActiveTangram(newTangram)
        }
        setActiveSolution(newDefi);
    }
    
    
    
    appliquerCouleurSelonRegle(pieceData) {
        if (pieceData.isMasked) return;
        let couleurAPliquer = null;

        if (pieceData.isFixed) {
            couleurAPliquer = this.tangramConfig.couleurPiecesFixes !== undefined ? this.tangramConfig.couleurPiecesFixes : pieceData.couleurBase;
            pieceData.element.classList.add("tangram-fixed");
        } else {
            pieceData.element.classList.remove("tangram-fixed");
            if (pieceData.isFlipped && this.fillColor == 2 && this.tangramConfig.couleurPiecesRetournees !== undefined) {
                couleurAPliquer = this.tangramConfig.couleurPiecesRetournees;
            } else if (this.fillColor > 0) {
                couleurAPliquer = this.tangramConfig.couleurPiecesMobiles !== undefined ? this.tangramConfig.couleurPiecesMobiles : pieceData.couleurBase;
            } else {
                couleurAPliquer = pieceData.couleurBase;
            }
        }

        if (couleurAPliquer) {
            if (pieceData.isFixed) {
                this.ajouterMotifHachuresSVG(couleurAPliquer, '#000000'); 
                
                let patternUrl = `url(#${this.getId('hachures-pattern')})`;
                pieceData.element.style.fill = patternUrl;
                pieceData.element.setAttribute("fill", patternUrl);
                
                const sousElements = pieceData.element.querySelectorAll("rect, path, polygon, circle");
                sousElements.forEach(el => {
                    el.style.fill = patternUrl;
                    el.setAttribute("fill", patternUrl);
                });
            } else {
                pieceData.element.style.fill = couleurAPliquer;
                pieceData.element.setAttribute("fill", couleurAPliquer);
                
                const sousElements = pieceData.element.querySelectorAll("rect, path, polygon, circle");
                sousElements.forEach(el => {
                    el.style.fill = couleurAPliquer;
                    el.setAttribute("fill", couleurAPliquer);
                });
            }
        }
    }

    recalerPiece(pieceData) {
        if (pieceData.isFixed || pieceData.isMasked) return false;
        let bolOk = false;
        let pieceType = pieceData.id;        
        let bestTarget = null;

        for (let [targetId, targetData] of Object.entries(this.targetSolution)) {
            if (targetData.isMasked) continue;
            let targetPiece = this.allPieces.find(p => p.id === targetId);
            if (!targetPiece) continue;
            let targetType = targetPiece.type || targetId.replace(/[-_]?\d+$/, '');

            if (targetType === pieceType) {
                let targetFlipped = targetData.isFlipped !== undefined ? targetData.isFlipped : false;
                if (pieceData.isFlipped === targetFlipped) {
                    let targetAngle = targetData.angle !== undefined ? targetData.angle : 0;
                    let angleDiff = Math.abs((pieceData.angle - targetAngle) % 360);
                    if (angleDiff > 180) angleDiff = 360 - angleDiff;

                    if (angleDiff <= toleranceAngle) {
                        let targetX = targetData.x !== undefined ? targetData.x : 0;
                        let targetY = targetData.y !== undefined ? targetData.y : 0;
                        let distXY = Math.hypot(pieceData.x - targetX, pieceData.y - targetY);

                        if (distXY <= toleranceXY) {
                            bestTarget = targetData;
                            bolOk = true;
                            break;
                        }
                    }
                }
            }
        }

        if (bestTarget) {
            pieceData.x = bestTarget.x;
            pieceData.y = bestTarget.y;
            pieceData.angle = bestTarget.angle !== undefined ? bestTarget.angle : 0;
            pieceData.isFlipped = bestTarget.isFlipped !== undefined ? bestTarget.isFlipped : false;
            
            this.updateTransform(pieceData);
            this.appliquerCouleurSelonRegle(pieceData);
            return true;
        }

        return false;
    }
     

    
appliquerMagnetisme(pieceData, allPieces) {
        if (pieceData.isMasked) return false;
        let bestDistance = Infinity;
        let bestCorrectionX = 0;
        let bestCorrectionY = 0;
        let aTrouveAimantation = false;

        // On parcourt tous les points de la pièce mobile
        for (let myPt of pieceData.points) {
            let globalMyPt = this.getTransformedPoint(myPt.x, myPt.y, pieceData.element);
            
            for (let otherPiece of allPieces) {
                if (otherPiece.id === pieceData.id || otherPiece.isMasked) continue;
                
                for (let otherPt of otherPiece.points) {
                    let globalOtherPt = this.getTransformedPoint(otherPt.x, otherPt.y, otherPiece.element);
                    let dist = Math.hypot(globalMyPt.x - globalOtherPt.x, globalMyPt.y - globalOtherPt.y);

                    // Si on trouve un point encore plus proche sous le seuil
                    if (dist < bestDistance && dist < this.snapThreshold) {
                        bestDistance = dist;
                        bestCorrectionX = globalOtherPt.x - globalMyPt.x;
                        bestCorrectionY = globalOtherPt.y - globalMyPt.y;
                        aTrouveAimantation = true;
                    }
                }
            }
        }

        if (aTrouveAimantation) {
            // Application directe de la correction calculée sur le point le plus proche
            pieceData.x += bestCorrectionX;
            pieceData.y += bestCorrectionY;
            
            // Mise à jour immédiate de la transformation pour recalculer les coordonnées exactes des points
            this.updateTransform(pieceData);

            // --- DOUBLE VÉRIFICATION DE PRÉCISION (Affinage) ---
            // On fait une seconde passe rapide pour emboîter un second point si la pièce est juste légèrement décalée en rotation/translation
            let secondBestDist = Infinity;
            let secondCorrectionX = 0;
            let secondCorrectionY = 0;
            let affinageTrouve = false;

            for (let myPt of pieceData.points) {
                let globalMyPt = this.getTransformedPoint(myPt.x, myPt.y, pieceData.element);
                for (let otherPiece of allPieces) {
                    if (otherPiece.id === pieceData.id || otherPiece.isMasked) continue;
                    for (let otherPt of otherPiece.points) {
                        let globalOtherPt = this.getTransformedPoint(otherPt.x, otherPt.y, otherPiece.element);
                        let dist = Math.hypot(globalMyPt.x - globalOtherPt.x, globalMyPt.y - globalOtherPt.y);

                        // Seuil d'affinage plus strict (ex: 3 pixels) pour coller bord contre bord
                        if (dist < secondBestDist && dist < 3) {
                            secondBestDist = dist;
                            secondCorrectionX = globalOtherPt.x - globalMyPt.x;
                            secondCorrectionY = globalOtherPt.y - globalMyPt.y;
                            affinageTrouve = true;
                        }
                    }
                }
            }

            if (affinageTrouve) {
                pieceData.x += secondCorrectionX;
                pieceData.y += secondCorrectionY;
                this.updateTransform(pieceData);
            }

            return true;
        }
        return false;
    }
    
    async demarrerApplication() {
        try {
            this.getTangramConfigDefault();
            let defiConfig = null;
            
            const slideElement = document.getElementById(this.slideId);
            if (!slideElement) return;

            this.svgContainer = slideElement.querySelector("#tangram-board");
            if (!this.svgContainer) return;

            this.svgContainer.innerHTML = ""; 

            const moduleLangue = await import(`${this.messagesPath}/message-${langueActuelle}.js`);
            this.messages = moduleLangue.messages;

            const shapesModule = await import(`${this.tangramPath}/${activeTangram}/shapes.js`);
            this.initialiserPiecesFn = shapesModule.initialiserPieces;
            
            this.tangramConfig = { ...shapesModule.tangramConfig };
            this.tangramConfig.zoomShapes = this.tangramConfig.zoomDefi;

            const solutionModule = await import(`${this.tangramPath}/${activeTangram}/defis/${activeSolution}-script.js`);
            
            this.targetSolution = {};
            for (let [key, value] of Object.entries(solutionModule.targetSolution)) {
                this.targetSolution[key] = value;
            }
            defiConfig = solutionModule.defiConfig;

            if (defiConfig.angleDeRotation != undefined) { this.tangramConfig.angleDeRotation = defiConfig.angleDeRotation; }
            if (defiConfig.zoomDefi != undefined) { this.tangramConfig.zoomDefi = defiConfig.zoomDefi; }
            if (defiConfig.orientationImg != undefined) { this.tangramConfig.orientationImg = defiConfig.orientationImg; }
            if (defiConfig.couleurPiecesMobiles != undefined) { this.tangramConfig.couleurPiecesMobiles = defiConfig.couleurPiecesMobiles; }
            if (defiConfig.couleurPiecesFixes != undefined) { this.tangramConfig.couleurPiecesFixes = defiConfig.couleurPiecesFixes; }
            if (defiConfig.couleurPiecesRetournees != undefined) { this.tangramConfig.couleurPiecesRetournees = defiConfig.couleurPiecesRetournees; }
            //if (defiConfig.couleurApplicationMode != undefined) { this.tangramConfig.couleurApplicationMode = defiConfig.couleurApplicationMode; }
            if (defiConfig.globalStroke != undefined) { this.tangramConfig.globalStroke = defiConfig.globalStroke; }
            if (defiConfig.globalStrokeWidth != undefined) { this.tangramConfig.globalStrokeWidth = defiConfig.globalStrokeWidth; }
            if (defiConfig.couleurSVGBackground != undefined) { this.tangramConfig.couleurSVGBackground = defiConfig.couleurSVGBackground; }

            
            /* obsolete : remplacé par fillColor
            if (this.tangramConfig.couleurApplicationMode == 1) {
                this.tangramConfig.couleurPiecesRetournees = this.tangramConfig.couleurPiecesMobiles;
            }
            */


            this.appliquerFondSVG(this.svgContainer, this.tangramConfig.couleurSVGBackground);
            
            this.allPieces = this.initialiserPiecesFn(this.svgContainer);

            this.allPieces.forEach(pieceData => {
                let target = this.targetSolution[pieceData.id];
                pieceData.isMasked = (target && target.isMasked === true);
            });
            
            this.sauvegarderPositionActuelle();
            
            this.allPieces.forEach(pieceData => { 
                if (pieceData.isMasked) {
                    if (this.profile === 'dev') {
                        let fondRect = this.svgContainer.querySelector(`#${this.getId('bg-rect')}`);
                        if (fondRect && fondRect.nextSibling) {
                            this.svgContainer.insertBefore(pieceData.element, fondRect.nextSibling);
                        } else {
                            this.svgContainer.appendChild(pieceData.element);
                        }
                        pieceData.element.style.opacity = "0.3";
                        this.appliquerCouleurSelonRegle(pieceData);
                        this.updateTransform(pieceData);
                        this.attacherEvenementsPiece(pieceData);
                    }
                    return; 
                }


                let target = this.targetSolution[pieceData.id];
                if (target && target.isFixed === true) {
                    pieceData.isFixed = true;
                    pieceData.x = target.x;
                    pieceData.y = target.y;
                    pieceData.angle = target.angle !== undefined ? target.angle : 0;
                    this.normaliserAnglePiece(pieceData, this.tangramConfig.angleDeRotation);
                    pieceData.isFlipped = target.isFlipped !== undefined ? target.isFlipped : false;
                    
                    this.svgContainer.appendChild(pieceData.element);
                    this.appliquerCouleurSelonRegle(pieceData);
                    this.updateTransform(pieceData);
                    this.attacherEvenementsPiece(pieceData);
                }
            });

            this.playTangram();
            this.initialiserPanneauImages();
            this.creerBoutonsNavigationSVG();
            this.creerBoutonsDeplacementSVG();
                
            // --- INITIALISATION DES ÉCOUTEURS GLOBAUX CLAVIER / SOURIS ---
            this.initialiserEcouteursGlobaux();

        } catch (e) {
            console.error("Erreur lors du chargement des modules dynamiques :", e);
        }
        
        if(this.showSilhouette == 1){
            this.afficherSilhouette(true, this.silhouetteColor, this.silhouetteOpacity, true);
        }    
        this.ajouterMotifHachuresSVG(this.tangramConfig.couleurPiecesFixes);        
        this.setNewProfile(this.profile);  
        this.emettreMessageTangram(this.messages.raccourcis, "#3498db", 'showRacourcis');
        
        //declancement de l'affichage des raccourcis  
        this.emettreMessageTangram(this.messages.raccourcis, "#3498db", 'showRacourcis');
    }

/*************************************************************/
    initialiserEcouteursGlobaux() {
        document.addEventListener('mouseup', (event) => {
            if (this.isDragging) {
                this.isDragging = false;
                this.checkWinCondition();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (this.isPuzzleSolved || !this.dernierePieceUtilisee || this.dernierePieceUtilisee.isFixed || this.dernierePieceUtilisee.isMasked) return;

            let moved = false;
            let rotated = false;

            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                this.annulerDerniereAction();
            }
            else if (e.shiftKey || e.metaKey) {
                let petitIncrement = (e.ctrlKey) ? 0.5 : 1;
                let grandIncrement = (e.ctrlKey) ? 1 : 5;
                switch (e.key) {
                    case "ArrowLeft":
                        this.dernierePieceUtilisee.angle -= petitIncrement;
                        rotated = true;
                        break;
                    case "ArrowRight":
                        this.dernierePieceUtilisee.angle += petitIncrement;
                        rotated = true;
                        break;
                    case "ArrowUp":
                        this.dernierePieceUtilisee.angle -= grandIncrement;
                        rotated = true;
                        break;
                    case "ArrowDown":
                        this.dernierePieceUtilisee.angle += grandIncrement;
                        rotated = true;
                        break;
                    case '>': 
                        this.emettreMessageTangram(this.messages.newDefi, "green", 'previoustDefi');
                        break;
                }
            } else {
                let step = e.ctrlKey ? 10 : 1;

                switch (e.key) {
                    case "ArrowLeft":
                        this.dernierePieceUtilisee.x -= step;
                        moved = true;
                        break;
                    case "ArrowRight":
                        this.dernierePieceUtilisee.x += step;
                        moved = true;
                        break;
                    case "ArrowUp":
                        this.dernierePieceUtilisee.y -= step;
                        moved = true;
                        break;
                    case "ArrowDown":
                        this.dernierePieceUtilisee.y += step;
                        moved = true;
                        break;
                    case '<': 
                        this.emettreMessageTangram(this.messages.newDefi, "green", 'nextDefi');
                        break;
                    case 'w': 
                        this.emettreMessageTangram('', "green", 'solveTangram');
                        break;
                }
            }

            if (moved || rotated) {
                e.preventDefault();
                this.updateTransform(this.dernierePieceUtilisee);
                this.showCoordonnees(this.dernierePieceUtilisee);
                this.checkWinCondition();
                this.sauvegarderPositionActuelle();
            }
        });
    }
/**************************************************************/
    getTransformedPoint(localX, localY, element) {
        let pt = this.svgContainer.createSVGPoint();
        pt.x = Number.isFinite(localX) ? localX : 0;
        pt.y = Number.isFinite(localY) ? localY : 0;
        
        let ctm = element.getCTM ? element.getCTM() : null;
        if (ctm) {
            return pt.matrixTransform(ctm);
        }
        return pt;
    }

    updateTransform(pieceData) {
        if (pieceData.isMasked) return;
        const x = pieceData.x !== undefined ? pieceData.x : 0;
        const y = pieceData.y !== undefined ? pieceData.y : 0;
        let angle = pieceData.angle !== undefined ? pieceData.angle : 0;
        if (isNaN(angle)) {
            angle = 0;
        }

        // Utilisation des coordonnées locales brutes (sans multiplier par le zoom)
        let cx = (pieceData.centerX !== undefined && !isNaN(pieceData.centerX)) ? pieceData.centerX : 0;
        let cy = (pieceData.centerY !== undefined && !isNaN(pieceData.centerY)) ? pieceData.centerY : 0;
        const zoom = this.tangramConfig.zoomDefi;

        let rotatePart = `rotate(${angle}, ${cx}, ${cy})`;

        if (pieceData.isFlipAllowed && pieceData.isFlipped) {
            pieceData.element.setAttribute(
                "transform", 
                `translate(${x}, ${y}) scale(${zoom}) ${rotatePart} translate(${cx}, ${cy}) scale(-1, 1) translate(${-cx}, ${-cy})`
            );
        } else {
            pieceData.element.setAttribute(
                "transform", 
                `translate(${x}, ${y}) scale(${zoom}) ${rotatePart}`
            );
        }
    }

/* *****************************************************
* checkWinCondition
* ****************************************************** */
checkWinCondition(includeIsFixedPiece = false){
    let bolOk = this.checkWinConditionByContour(includeIsFixedPiece);
    if(! bolOk){
        bolOk = this.checkWinConditionByPos();
    }
    return bolOk;
}

/* *****************************************************
* checkWinCondition
* ****************************************************** */
checkWinConditionByContour(includeIsFixedPiece = false) {
        if (this.isPuzzleSolved || !this.bolCheckWinCondition) return false;
        
        let oldCanvas = document.getElementById('myCanvasPaper');
        if (oldCanvas) {
            oldCanvas.remove();
        }

        let canvasCalcul = document.createElement('canvas');
        canvasCalcul.id = 'myCanvasPaper';
        canvasCalcul.width = this.svgSize.w;
        canvasCalcul.height = this.svgSize.h;
       
        if (showDebugCanvas) {
            canvasCalcul.style.display = 'block';
            canvasCalcul.style.position = 'fixed';
            canvasCalcul.style.top = '20px';
            canvasCalcul.style.right = '20px';
            canvasCalcul.style.zIndex = '99999';
            canvasCalcul.style.border = '4px solid red';
            canvasCalcul.style.background = 'white';
        } else {
            canvasCalcul.style.display = 'none';
        }
        
        document.body.appendChild(canvasCalcul);
        paper.setup(canvasCalcul);

        const zoom = (this.tangramConfig && typeof this.tangramConfig.zoomDefi !== 'undefined') ? this.tangramConfig.zoomDefi : 1;

        const transformerPiece = (p, angle, isFlipped, isFlipAllowed, x, y, pieceOrigine) => {
            let cx = (pieceOrigine.centerX !== undefined && !isNaN(pieceOrigine.centerX)) ? pieceOrigine.centerX : 0;
            let cy = (pieceOrigine.centerY !== undefined && !isNaN(pieceOrigine.centerY)) ? pieceOrigine.centerY : 0;
            let centerPt = new paper.Point(cx, cy);

            if (isFlipAllowed && isFlipped) {
                p.scale(-1, 1, centerPt);
            }

            let rot = Number.isFinite(angle) ? angle : 0;
            if (rot !== 0) {
                p.rotate(rot, centerPt);
            }

            if (zoom !== 1) {
                p.scale(zoom, new paper.Point(0, 0));
            }

            p.scale(this.facteurDeGonflement, p.bounds.center);

            let tX = Number.isFinite(x) ? x : 0;
            let tY = Number.isFinite(y) ? y : 0;
            p.translate(new paper.Point(tX, tY));

            return p;
        };
        
        // 1. Silhouette du JOUEUR à sa vraie position sur le plateau
        const paperPiecesJoueur = this.allPieces.map(pieceData => {
            if (pieceData.isMasked) return null;
            if (!includeIsFixedPiece && pieceData.isFixed) return null;
            const pathStr = pieceData.element.getAttribute('d');
            const p = new paper.Path(pathStr);
            return transformerPiece(p, pieceData.angle, pieceData.isFlipped, pieceData.isFlipAllowed, pieceData.x, pieceData.y, pieceData);
        }).filter(p => p !== null);

        if (paperPiecesJoueur.length === 0) return false;

        // 1. Fusion des pièces du joueur
        let silhouetteJoueur = paperPiecesJoueur[0];
        for (let i = 1; i < paperPiecesJoueur.length; i++) {
            if (paperPiecesJoueur[i]) {
                let fusion = silhouetteJoueur.unite(paperPiecesJoueur[i]);
                silhouetteJoueur.remove();
                paperPiecesJoueur[i].remove();
                silhouetteJoueur = fusion;
            }
        }
        if(showDebugCanvas){afficherCanvasDebug(silhouetteJoueur, null);}
        
    // REMPLACEZ L'ANCIEN BLOC DE SÉCURITÉ PAR CE CODE :
    if (silhouetteJoueur instanceof paper.CompoundPath) {
        silhouetteJoueur.fillRule = 'evenodd';
    }
    
    const n = paperPiecesJoueur.length;
    if (n > 1) {
        let adj = Array.from({ length: n }, () => []);
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (paperPiecesJoueur[i].intersects(paperPiecesJoueur[j])) {
                    adj[i].push(j);
                    adj[j].push(i);
                }
            }
        }
        let visited = new Array(n).fill(false);
        let queue = [0];
        visited[0] = true;
        let count = 1;
        while (queue.length > 0) {
            let u = queue.shift();
            for (let v of adj[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    count++;
                    queue.push(v);
                }
            }
        }
        if (count < n) {
            return false; // Les pièces sont éparpillées en plusieurs îlots indépendants
        }
    }        
    debugTrace.nbElementsJoueur = paperPiecesJoueur.length;

        // 2. Silhouette MODÈLE cible
        const paperPiecesModele = Object.keys(this.targetSolution).map(idPiece => {
            const target = this.targetSolution[idPiece];
            if (target && target.isMasked === true) return null;
            if (!includeIsFixedPiece && target && target.isFixed === true) return null;
            
            const pieceOrigine = this.allPieces.find(p => p.id === idPiece);
            if (!pieceOrigine) return null;

            const pathStr = pieceOrigine.element.getAttribute('d');
            const p = new paper.Path(pathStr);
            return transformerPiece(p, target.angle, target.isFlipped, pieceOrigine.isFlipAllowed, target.x, target.y, pieceOrigine);
        }).filter(p => p !== null);

        if (paperPiecesModele.length === 0) return false;

        let silhouetteModele = paperPiecesModele[0];
        for (let i = 1; i < paperPiecesModele.length; i++) {
            if (paperPiecesModele[i]) {
                let fusion = silhouetteModele.unite(paperPiecesModele[i]);
                silhouetteModele.remove();
                paperPiecesModele[i].remove();
                silhouetteModele = fusion;
            }
        }
///////////////////////////////

////////////////////////////////        
        // CORRECTION POUR LES TROUS : Forcer la règle evenodd
        if (silhouetteModele instanceof paper.CompoundPath) {
            silhouetteModele.fillRule = 'evenodd';
        }
        
        debugTrace.nbElementsModele = paperPiecesModele.length;

        if (silhouetteJoueur && silhouetteModele) {
            let centerJoueur = silhouetteJoueur.bounds.center;
            silhouetteJoueur.translate(new paper.Point(0, 0).subtract(centerJoueur));

            let centerModele = silhouetteModele.bounds.center;
            silhouetteModele.translate(new paper.Point(0, 0).subtract(centerModele));

            aimanterSilhouettePaper(silhouetteJoueur, silhouetteModele, this.seuilAimantationVertices);

            const difference = silhouetteJoueur.exclude(silhouetteModele);
            const surfaceErreur = Math.abs(difference.area);
            showDebugDelta = surfaceErreur;
            
            const toleranceEffective = toleranceGeometrique * (zoom * zoom);

            if (surfaceErreur < toleranceEffective) {
                this.showCoordonnees(null);
                return this.tangramResolu();
            }
        }

        return false;
    }
  
    
/* *****************************************************
* checkWinConditionByPos
* ****************************************************** */
    checkWinConditionByPos() {
        if (this.isPuzzleSolved || !this.bolCheckWinCondition) return false;

        let piecesMobilesData = this.allPieces.filter(p => !p.isFixed && !p.isMasked);
        let totalPiecesMobiles = piecesMobilesData.length;
        if (totalPiecesMobiles === 0) return false;

        let targetKeys = Object.keys(this.targetSolution).filter(key => {
            let target = this.targetSolution[key];
            return !target.isFixed && !target.isMasked;
        });

        let ciblesRestantes = [...targetKeys];
        let matchedCount = 0;

        for (let pieceData of piecesMobilesData) {
            let pieceMatchedIndex = -1;

            for (let i = 0; i < ciblesRestantes.length; i++) {
                let targetKey = ciblesRestantes[i];
                let target = this.targetSolution[targetKey];
                
                if (!targetKey.endsWith(`-${pieceData.type}`)) continue;

                let currentAngle = (pieceData.angle % 360 + 360) % 360;
                let targetAngle = (target.angle % 360 + 360) % 360;

                let matchX = Math.abs(pieceData.x - target.x) < toleranceXY;
                let matchY = Math.abs(pieceData.y - target.y) < toleranceXY;
                let matchAngle = Math.abs(currentAngle - targetAngle) < toleranceAngle;
                let matchFlip = (pieceData.isFlipped === (target.isFlipped !== undefined ? target.isFlipped : false));

                if (matchX && matchY && matchAngle && matchFlip) {
                    pieceMatchedIndex = i;
                    break;
                }
            }

            if (pieceMatchedIndex !== -1) {
                matchedCount++;
                ciblesRestantes.splice(pieceMatchedIndex, 1);
            }
        }

        if (matchedCount === totalPiecesMobiles && totalPiecesMobiles > 0) {
            return this.tangramResolu();
        }
        return false;
    }

/* *****************************************************
* tangramResolu
* ****************************************************** */
    tangramResolu() {
        this.allPieces.forEach((pieceData) => {
            if (pieceData.isMasked) return;
            pieceData.element.style.opacity = "0";
            pieceData.element.style.pointerEvents = "none";
        });       
        
        this.isPuzzleSolved = true;
        this.afficherSilhouette(true,  this.silhouetteColor, this.silhouetteOpacity);
        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID);
        this.addTextWinner(silhouetteGroup);
        this.emettreMessageTangram(this.messages.bravo, "green");
        return true;
    }
    


    addTextWinner(silhouetteGroup) {
        let boardWidth = this.svgSize.w;
        let boardHeight = this.svgSize.h;
        let centerX = boardWidth / 2;
        let centerY = boardHeight / 2;
        let fontSize = 36;
        let offsetY = 36;

        let textElement = this.createNewElementNS('', 'text');
        textElement.setAttribute("x", centerX);
        textElement.setAttribute("y", centerY - offsetY);
        textElement.setAttribute("text-anchor", "middle");
        textElement.setAttribute("dominant-baseline", "central");
        textElement.setAttribute("font-size", fontSize);
        textElement.setAttribute("fill", this.tangramConfig.bravoColor);
        textElement.setAttribute("font-weight", "bold");
        textElement.textContent = this.messages.bravo2a;

        textElement.setAttribute("transform-origin", `${centerX} ${centerY}`);
        textElement.classList.add("bravo-anime");

        silhouetteGroup.appendChild(textElement);

        textElement = textElement.cloneNode(true);
        textElement.setAttribute("y", centerY + offsetY);
        textElement.textContent = this.messages.bravo2b;

        silhouetteGroup.appendChild(textElement);
        this.emettreMessageTangram(this.messages.bravo, "green", 'tangramResolu');
        return true;
    }

    sauvegarderPositionActuelle() {
        const etatActuel = this.allPieces.map(pieceData => ({
            id: pieceData.id,
            x: Math.round(pieceData.x),
            y: Math.round(pieceData.y),
            angle: pieceData.angle,
            isFlipped: pieceData.isFlipped,
            isFixed: pieceData.isFixed,
            isMasked: pieceData.isMasked
        }));

        if (this.historiqueEtats.length > 0) {
            const dernierEtat = this.historiqueEtats[this.historiqueEtats.length - 1];
            if (JSON.stringify(dernierEtat) === JSON.stringify(etatActuel)) return;
        }

        this.historiqueEtats.push(etatActuel);
        if (this.historiqueEtats.length > this.TAILLE_MAX_HISTORIQUE) {
            this.historiqueEtats.shift();
        }
    }
    
//     async getMessage(codeMessage){
//         return  this.messages[codeMessage];
//     }
    
    annulerDerniereAction() {
        if (this.isPuzzleSolved || this.historiqueEtats.length <= 1) {
            this.emettreMessageTangram("Plus d'action à annuler", "orange");
            return false;
        }

        this.historiqueEtats.pop();
        let etatPrecedent = this.historiqueEtats[this.historiqueEtats.length - 1];
        if (!etatPrecedent) return false;

        etatPrecedent.forEach(savedState => {
            let pieceData = this.allPieces.find(p => p.id === savedState.id);
            if (pieceData) {
                pieceData.x = savedState.x;
                pieceData.y = savedState.y;
                pieceData.angle = savedState.angle;
                pieceData.isFlipped = savedState.isFlipped;
                pieceData.isFixed = savedState.isFixed;
                pieceData.isMasked = savedState.isMasked;
                
                this.appliquerCouleurSelonRegle(pieceData);
                this.updateTransform(pieceData);
            }
        });

        this.isPuzzleSolved = false;
        this.showCoordonnees(null);    
        this.emettreMessageTangram("Action annulée (Ctrl+Z)", "#3498db");
        return true;
    }

    emettreMessageTangram(message, color, action = '') {
        const event = new CustomEvent('tangramMessage', {
            detail: { message, color, action, slideId: this.slideId }
        });
        document.dispatchEvent(event);
    }

    attacherEvenementsPiece(pieceData) {
        if (pieceData.isMasked && this.profile !== 'dev') return;
        let self = this;
        self.isDragging = false;
        let hasMoved = false;
        let startMouseX = 0;
        let startMouseY = 0;
        let initialPieceX = 0;
        let initialPieceY = 0;
        let longPressTimer = null;
        let element = pieceData.element;

        function getSVGPoint(e) {
            let pt = self.svgContainer.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            let ctm = self.svgContainer.getScreenCTM();
            if (ctm) {
                return pt.matrixTransform(ctm.inverse());
            }
            return pt;
        }

        element.addEventListener("pointerdown", (e) => {
            if (self.isPuzzleSolved) return;
            
            // --- GESTION DU BASCULEMENT DE ISMASKED (Mode dev) ---
            if (self.profile === 'dev' && e.ctrlKey && e.shiftKey) {
                e.preventDefault();
                e.stopPropagation();
                
                pieceData.isMasked = !pieceData.isMasked;

                if (!self.targetSolution[pieceData.id]) {
                    self.targetSolution[pieceData.id] = {};
                }
                self.targetSolution[pieceData.id].isMasked = pieceData.isMasked;

                if (pieceData.isMasked) {
                    element.style.opacity = "0.3";
                    
                    // --- ENVOI AU DERNIER PLAN (AU-DESSUS DU FOND) ---
                    let fondRect = self.svgContainer.querySelector(`#${self.getId('bg-rect')}`);
                    if (fondRect && fondRect.nextSibling) {
                        self.svgContainer.insertBefore(element, fondRect.nextSibling);
                    } else {
                        self.svgContainer.appendChild(element);
                    }
                    
                    self.emettreMessageTangram(`Pièce ${pieceData.id} masquée (isMasked: true)`, "#e74c3c");
                } else {
                    element.style.opacity = "1";
                    self.appliquerCouleurSelonRegle(pieceData);
                    self.emettreMessageTangram(`Pièce ${pieceData.id} affichée (isMasked: false)`, "#2ecc71");
                }

                self.sauvegarderPositionActuelle();
                self.showCoordonnees(pieceData);
                return; 
            }
            // ---------------------------------------------------------

            if (pieceData.isMasked) return;

            self.movePieceOnTopIndex(pieceData);        
            if (e.button === 2) return;
            
            self.isDragging = true;
            hasMoved = false;
            let svgPt = getSVGPoint(e);
            startMouseX = svgPt.x;
            startMouseY = svgPt.y;
            initialPieceX = pieceData.x;
            initialPieceY = pieceData.y;
            element.setPointerCapture(e.pointerId);
            
            self.dernierePieceUtilisee = pieceData;
            self.showCoordonnees(pieceData);
            
            longPressTimer = setTimeout(() => {
                if (!hasMoved && self.isDragging) {
                    self.isDragging = false;
                    pieceData.isFixed = !pieceData.isFixed;
                    
                    if (pieceData.isFixed) {
                        self.emettreMessageTangram(`Pièce ${pieceData.id} fixée`, "#27ae60");
                    } else {
                        self.emettreMessageTangram(`Pièce ${pieceData.id} libérée`, "#e67e22");
                    }

                    self.appliquerCouleurSelonRegle(pieceData);
                    self.updateTransform(pieceData);
                    self.showCoordonnees(pieceData);
                    self.checkWinCondition();
                    self.sauvegarderPositionActuelle();
                }
            }, 1200);

            if (!pieceData.isFixed) {
                self.contraindrePieceDansBoard(pieceData);
            }
            self.sauvegarderPositionActuelle();
        });
        

        let initialRotationOffset = 0;
        let isRotatingWithMouse = false;

        element.addEventListener("pointermove", (e) => {
            if (!self.isDragging || self.isPuzzleSolved || pieceData.isFixed || pieceData.isMasked) return;


            let svgPt = getSVGPoint(e);

            if (e.shiftKey) {
                clearTimeout(longPressTimer);
                hasMoved = true;

                if (!isRotatingWithMouse) {
                    isRotatingWithMouse = true;
                    let currentMouseAngle = Math.atan2(svgPt.y - pieceData.y, svgPt.x - pieceData.x) * (180 / Math.PI);
                    initialRotationOffset = currentMouseAngle - pieceData.angle;
                }

                let radians = Math.atan2(svgPt.y - pieceData.y, svgPt.x - pieceData.x);
                let degrees = radians * (180 / Math.PI);
                
                pieceData.angle = Math.round(degrees - initialRotationOffset);

                self.updateTransform(pieceData);
                self.showCoordonnees(pieceData);
                return;
            } else {
                isRotatingWithMouse = false;
            }

            let deltaX = svgPt.x - startMouseX;
            let deltaY = svgPt.y - startMouseY;

            if (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1) {
                hasMoved = true;
                clearTimeout(longPressTimer);
            }

            pieceData.x = initialPieceX + deltaX;
            pieceData.y = initialPieceY + deltaY;

            self.updateTransform(pieceData);
            self.contraindrePieceDansBoard(pieceData);
            self.showCoordonnees(pieceData);
        });
            
        element.addEventListener("pointerup", (e) => {
            clearTimeout(longPressTimer);
            if (e.button === 2) return;
            if (!self.isDragging || self.isPuzzleSolved || pieceData.isMasked) return;

            if (!self.isDragging || self.isPuzzleSolved) return;
            self.isDragging = false;
            element.releasePointerCapture(e.pointerId);

            if (pieceData.isFixed) return;

            if (!hasMoved) {
                let increment = (e.ctrlKey || e.shiftKey || e.metaKey) ? -1 : 1;            
                self.corrigerAngleRotation(pieceData, increment);
            }else{
            }
                if(this.profile == 'dev'){
                    this.appliquerMagnetisme(pieceData, this.allPieces);            
                }else{
                    if (!this.recalerPiece(pieceData)){
                        this.appliquerMagnetisme(pieceData, this.allPieces);            
                    };                    
                }
            self.updateTransform(pieceData);
            self.showCoordonnees(pieceData);
            self.checkWinCondition();
            self.contraindrePieceDansBoard(pieceData);     
            self.sauvegarderPositionActuelle();        
        });
         
        element.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            if (pieceData.isMasked) return;
           if (pieceData.isFlipAllowed && !pieceData.isFixed && this.flippedAllowed==1) {
                self.corrigerAngleRotation(pieceData, 0);
                pieceData.isFlipped = !pieceData.isFlipped;
                self.appliquerCouleurSelonRegle(pieceData);
                self.updateTransform(pieceData);
                self.showCoordonnees(pieceData);
                self.checkWinCondition();
                self.sauvegarderPositionActuelle();
            }else if(!pieceData.isFixed){
                pieceData.angle += 90;
                self.corrigerAngleRotation(pieceData, 0);
                self.appliquerCouleurSelonRegle(pieceData);
                self.updateTransform(pieceData);
                self.showCoordonnees(pieceData);
                self.checkWinCondition();
                self.sauvegarderPositionActuelle();
            }
        });
    }

    gererAffichageTangram(action, includeFixedPiece = false, silhouetteColor = "#bdc3c7") {
        let currentTargetSolution = this.targetSolution;
        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID);
        if (silhouetteGroup) {
            silhouetteGroup.remove();
        }

        switch (action) {
            case 1: 
                this.creerEtInsererSilhouette(this.svgContainer, currentTargetSolution, includeFixedPiece, silhouetteColor);
                break;
            case 2: 
                const piecesASupprimer = this.svgContainer.querySelectorAll('.tangram-piece, #baseSquare');
                piecesASupprimer.forEach(p => p.remove());
                this.creerEtInsererSilhouette(this.svgContainer, currentTargetSolution, includeFixedPiece, silhouetteColor);
                break;
            case 3: 
                this.playTangram();
                this.emettreMessageTangram(this.messages.Réinitialisation, "green");            
                break;                                
            default:
                console.warn(this.messages.actionInconnue);
        }
    }

    creerEtInsererSilhouette(svgContainer, includeFixedPiece, silhouetteColor) {
        let currentTargetSolution = this.targetSolution;
        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID, true);

        this.allPieces.forEach(pieceData => {
            let target = currentTargetSolution[pieceData.id];
            let isActuallyFixed = target && target.isFixed === true;

            if (isActuallyFixed && !includeFixedPiece) return;

            let clone = pieceData.element.cloneNode(true);
            clone.removeAttribute("id");

            if (target) {
                let cx = (pieceData.centerX !== undefined && !isNaN(pieceData.centerX)) ? pieceData.centerX : 0;
                let cy = (pieceData.centerY !== undefined && !isNaN(pieceData.centerY)) ? pieceData.centerY : 0;

                let rot = target.angle || 0;
                let tX = target.x !== undefined ? target.x : 0;
                let tY = target.y !== undefined ? target.y : 0;
                let zoom = this.tangramConfig.zoomDefi;

                if (pieceData.isFlipAllowed && target.isFlipped) {
                    clone.setAttribute(
                        "transform", 
                        `translate(${tX}, ${tY}) scale(${zoom}) rotate(${rot}, ${cx}, ${cy}) translate(${cx}, ${cy}) scale(-1, 1) translate(${-cx}, ${-cy})`
                    );
                } else {
                    clone.setAttribute(
                        "transform", 
                        `translate(${tX}, ${tY}) scale(${zoom}) rotate(${rot}, ${cx}, ${cy})`
                    );
                }
            }
                        
            clone.style.fill = silhouetteColor;
            clone.style.stroke = silhouetteColor;

            const sousElements = clone.querySelectorAll("rect, path, polygon, circle");
            sousElements.forEach(el => {
                el.style.fill = silhouetteColor;
                el.style.stroke = silhouetteColor;
            });

            clone.classList.add("target-silhouette");
            silhouetteGroup.appendChild(clone);
        });

        svgContainer.insertBefore(silhouetteGroup, svgContainer.firstChild);
    }

    solveTangram(includeFixedPiece = true, applyColors = true, solutionColor = null) {
        if (applyColors && !solutionColor) {
            this.isPuzzleSolved = false;
        } else if (this.isPuzzleSolved && !applyColors) {
            return; 
        }

        this.allPieces.forEach(pieceData => {
            if (pieceData.isMasked) return;
            let target = this.targetSolution[pieceData.id];
            let isActuallyFixed = target && target.isFixed === true;
            let doitEtreTraitee = isActuallyFixed ? includeFixedPiece : true; 

            if (doitEtreTraitee) {
                if (target) {
                    pieceData.x = target.x;
                    pieceData.y = target.y;
                    pieceData.angle = target.angle;
                    pieceData.isFlipped = target.isFlipped !== undefined ? target.isFlipped : false; 
                    this.updateTransform(pieceData);
                }
                
                if (applyColors) {
                    if (solutionColor) {
                        let couleurAPliquer = solutionColor;
                        pieceData.element.style.fill = couleurAPliquer;
                        pieceData.element.setAttribute("fill", couleurAPliquer);
                        const sousElements = pieceData.element.querySelectorAll("rect, path, polygon, circle");
                        sousElements.forEach(el => {
                            el.style.fill = couleurAPliquer;
                            el.setAttribute("fill", couleurAPliquer);
                        });
                    } else {
                        this.appliquerCouleurSelonRegle(pieceData);
                    }
                }
            }
        });
        this.emettreMessageTangram(this.messages.initOk, "green");

        if (applyColors && !solutionColor) {
            this.emettreMessageTangram(this.messages.oops, "red");
            return false; 
        }
        
        let BolOk = this.checkWinCondition();
        if (BolOk) {
            this.emettreMessageTangram(this.messages.bravo, "green");
        } else {
            this.emettreMessageTangram(this.messages.oops, "red");
        }
        return BolOk;
    }

    getDefiTplGroup(groupeId, bolCreate = false) {
        let tplGroup = this.svgContainer.querySelector(`#${groupeId}`);
        if (tplGroup && bolCreate) {
            tplGroup.remove();
            tplGroup = null;
        }
        if (!tplGroup && bolCreate) {
            tplGroup = this.createNewElementNS(groupeId, 'g');
        }
        return tplGroup;
    }

    playTangram() {
        this.initialiserOuReinitialiserTangram(true);
        this.sauvegarderPositionActuelle();    
    }

    masquerSilhouette(bolReinitialise = false) {
        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID);
        if (silhouetteGroup) {
            silhouetteGroup.remove();
        }
        if (bolReinitialise) {
            this.initialiserOuReinitialiserTangram(false);
        }
    }

    initialiserOuReinitialiserTangram(shufflePiecesMobile = false) {
        let bravoGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID, false);
        if (bravoGroup) bravoGroup.remove();

        let currentTargetSolution = this.targetSolution; 
        if (shufflePiecesMobile) this.sauvegarderPositionActuelle();
        
        const piecesActuelles = this.svgContainer.querySelectorAll('.tangram-piece, #baseSquare');
        piecesActuelles.forEach(p => p.remove());
        
        this.allPieces = this.initialiserPiecesFn(this.svgContainer);
        
        this.allPieces.forEach(pieceData => {
            let target = currentTargetSolution[pieceData.id];
            pieceData.isMasked = (target && target.isMasked === true);
        });

        this.allPieces.forEach(pieceData => this.normaliserAnglePiece(pieceData, this.tangramConfig.angleDeRotation));        
        
        this.allPieces.forEach(pieceData => { 
            if (pieceData.isMasked) {
                if (this.profile === 'dev') {
                    let fondRect = this.svgContainer.querySelector(`#${this.getId('bg-rect')}`);
                    if (fondRect && fondRect.nextSibling) {
                        this.svgContainer.insertBefore(pieceData.element, fondRect.nextSibling);
                    } else {
                        this.svgContainer.appendChild(pieceData.element);
                    }
                    pieceData.element.style.opacity = "0.3";
                    this.appliquerCouleurSelonRegle(pieceData);
                    this.updateTransform(pieceData);
                    this.attacherEvenementsPiece(pieceData);
                }
                return;
            }
            let target = currentTargetSolution[pieceData.id];

            if (target && target.isFixed === true) {
                pieceData.isFixed = true;
                pieceData.x = target.x;
                pieceData.y = target.y;
                pieceData.angle = target.angle !== undefined ? target.angle : 0;
                pieceData.isFlipped = target.isFlipped !== undefined ? target.isFlipped : false;

                this.svgContainer.appendChild(pieceData.element);
                this.appliquerCouleurSelonRegle(pieceData);
                this.updateTransform(pieceData);
                this.attacherEvenementsPiece(pieceData);
            }
        });

        this.allPieces.forEach(pieceData => { 
            if (pieceData.isMasked) return;
            let target = currentTargetSolution[pieceData.id];
            let isFixed = target && target.isFixed === true;

            if (!isFixed) {
                pieceData.isFixed = false;
                if (shufflePiecesMobile) {
                    this.setPositionOfPiece(pieceData, this.randomPosition);    
                } else if (this.savedPiecesState) {
                    this.sauvegarderPositionActuelle();
                }

                this.svgContainer.appendChild(pieceData.element);
                this.appliquerCouleurSelonRegle(pieceData);
                this.updateTransform(pieceData);
                this.attacherEvenementsPiece(pieceData);
            }
        });

        this.isPuzzleSolved = false;
        this.creerBoutonsNavigationSVG();    
        this.creerBoutonsDeplacementSVG();    
    }

    toggleSilhouette(supprimerPieces = false, includeFixedPiece = false, silhouetteColor = "#bdc3c7", opacity = 0.2, bolSilhouette = false) {
        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID);
        let etat = 1;
        let message = '';
        
        if (silhouetteGroup) {
            this.masquerSilhouette(supprimerPieces);
            etat = 1;
            message = this.messages.afficherSilouhette; 
        } else {
            if (supprimerPieces) {
                const pieces = this.svgContainer.querySelectorAll('.tangram-piece, #baseSquare');
                pieces.forEach(piece => piece.remove());
            }
            this.afficherSilhouette(includeFixedPiece, silhouetteColor, opacity, bolSilhouette);
            etat = 2;
            message = this.messages.masquerSilouhette;
        }

        this.emettreMessageTangram(message, "#27ae60");
        return etat;
    }

    afficherSilhouette(includeFixedPiece = false, silhouetteColor = "#bdc3c7", opacity = 1, bolSilhouette = false) {
        let strokeColor = bolSilhouette ? silhouetteColor : 'black';
        let strokeWidth = bolSilhouette ? 4 : 0.5;
        //let globalOpacity = 1;        // a remettre en service si l'affichage des bordure pose probleme        

        let silhouetteGroup = this.getDefiTplGroup(this.SILHOUETTE_GROUP_ID, true);
        silhouetteGroup.style.opacity = opacity;

        includeFixedPiece = true;
        this.solveTangram(true, true, null);
        this.sauvegarderPositionActuelle();
        
        this.allPieces.forEach(pieceData => {
            if (pieceData.isMasked) return;
            let target = this.targetSolution[pieceData.id];
            let isActuallyFixed = target && target.isFixed === true;

            if (isActuallyFixed && !includeFixedPiece) return;

            let clone = pieceData.element.cloneNode(true);
            clone.removeAttribute("id");
            clone.removeAttribute("style");

            clone.setAttribute("fill", silhouetteColor);
            //clone.setAttribute("fill-opacity", globalOpacity); // a remettre en service si l'affichage des bordure pose probleme  
            clone.setAttribute("stroke", strokeColor);
            clone.setAttribute("stroke-width", strokeWidth);
            //clone.setAttribute("stroke-opacity", globalOpacity); // a remettre en service si l'affichage des bordure pose probleme  
            clone.classList.remove("target-silhouette");

            silhouetteGroup.appendChild(clone);
        });
        
        this.restoreTangram();
        let fondSVG = this.svgContainer.querySelector(`#fondSVG`);
        if (fondSVG) {
            this.svgContainer.insertBefore(silhouetteGroup, fondSVG.nextSibling);
        } else {
            this.svgContainer.insertBefore(silhouetteGroup, this.svgContainer.firstChild);
        }
    }    
    

    contraindrePieceDansBoard(pieceData) {
        if (pieceData.isMasked) return;
        const boardWidth = this.svgContainer.clientWidth || this.svgSize.w;
        const boardHeight = this.svgContainer.clientHeight || this.svgSize.h;
        const marge = this.gameBoardMarge;


        if (pieceData.points && pieceData.points.length > 0) {
            let minX = Infinity, maxX = -Infinity;
            let minY = Infinity, maxY = -Infinity;

            pieceData.points.forEach(pt => {
                let globalPt = this.getTransformedPoint(pt.x, pt.y, pieceData.element);
                if (globalPt.x < minX) minX = globalPt.x;
                if (globalPt.x > maxX) maxX = globalPt.x;
                if (globalPt.y < minY) minY = globalPt.y;
                if (globalPt.y > maxY) maxY = globalPt.y;
            });

            let decalageX = 0;
            let decalageY = 0;

            if (minX < marge) {
                decalageX = marge - minX;
            } else if (maxX > boardWidth - marge) {
                decalageX = (boardWidth - marge) - maxX;
            }

            if (minY < marge) {
                decalageY = marge - minY;
            } else if (maxY > boardHeight - marge) {
                decalageY = (boardHeight - marge) - maxY;
            }

            if (decalageX !== 0 || decalageY !== 0) {
                pieceData.x += decalageX;
                pieceData.y += decalageY;
                this.updateTransform(pieceData);
            }
        }
    }

    playAndSolveTangram(includeFixedPiece = true, applyColors = true, solutionColor = null) {
        this.playTangram();
        this.solveTangram(includeFixedPiece, applyColors);
    }

    restoreTangram() {
        if (!this.historiqueEtats || this.historiqueEtats.length == 0) {
            this.emettreMessageTangram(this.messages.aucunePosition, "red");
            return false;
        }

        this.annulerDerniereAction();
        this.isPuzzleSolved = false;
        this.emettreMessageTangram(this.messages.dernierePositionRestauree, "#3498db");
        return true;
    }

    deplacerToutesLesPieces(deltaX, deltaY) {
        if (this.isPuzzleSolved) return;

        this.allPieces.forEach(pieceData => {
            if (pieceData.isMasked) return;
            pieceData.x = (pieceData.x !== undefined ? pieceData.x : 0) + deltaX;
            pieceData.y = (pieceData.y !== undefined ? pieceData.y : 0) + deltaY;
            this.updateTransform(pieceData);
        });

        this.sauvegarderPositionActuelle();
        this.emettreMessageTangram(this.messages.newConfiguration, "#3498db");
    }

    afficherImage(basePath, type, imgId) {
        const slideElement = document.getElementById(this.slideId);
        if (!slideElement) return;
        const imgElement = slideElement.querySelector(`#${imgId}`);
        if (!imgElement) return;
//alert( `${imgElement.id} \n ${basePath}/${activeTangram}/defis/${activeSolution}-${type}.png`)
        imgElement.src = `${basePath}/${activeTangram}/defis/${activeSolution}-${type}.png`;
        imgElement.style.transform = `rotate(${this.tangramConfig.orientationImg}deg)`;
    }

    initialiserPanneauImages() {
        this.afficherImage(this.imgSrcUrl, "silhouette", this.getId('img-silhouette'));
        //this.afficherImage(this.imgSrcUrl, "solution", 'img-solution');
    }

    createNewElementNS(id, qualifiedName) {
        let newElement = document.createElementNS("http://www.w3.org/2000/svg", qualifiedName);
        if (id) {
            newElement.setAttribute("id", id);
        }
        return newElement;
    }

/********************************************
 * 
 * ****************************************** */
creerBoutonsNavigationSVG() {
        let boardWidth = this.svgSize.w;
        let boardHeight = this.svgSize.h;

        let existingGroup = this.svgContainer.querySelector(`#${this.getId('btn-navigation-group')}`);
        if (existingGroup) existingGroup.remove();
        let oldGroup = this.svgContainer.querySelector(`#${this.getId('groupe-boutons-navigation')}`);
        if (oldGroup) oldGroup.remove();

        let navGroup = this.createNewElementNS(this.getId('btn-navigation-group'), 'g');
        const rayon = 24;
        const btnFontSize = 24;
        const diametre = rayon * 2;
        const espacement = 10;
        const margeBord = 8;

        if (typeof window.bolShowSilhouette === 'undefined') window.bolShowSilhouette = true;

        let self = this;
        const boutonsConfig = [
            {
                id: this.getId(tangramBtn.win),
                transform: `translate(0, 0)`,
                fill: self.bolCheckWinCondition ? "#27ae60" : "#c0392b",
                fontSize: btnFontSize,
                text: self.bolCheckWinCondition ? "\uD83C\uDFAF" : "\uD83D\uDEAB", // ?? ou ??
                title: self.messages.tooltip_winner,
                action: (bg, txt) => {
                    self.bolCheckWinCondition = !self.bolCheckWinCondition;
                    bg.setAttribute("fill", self.bolCheckWinCondition ? "#27ae60" : "#c0392b");
                    txt.textContent = self.bolCheckWinCondition ? "\uD83C\uDFAF" : "\uD83D\uDEAB";
                    self.emettreMessageTangram(`Vérif. auto de victoire : ${self.bolCheckWinCondition ? "Activée" : "Désactivée"}`, self.bolCheckWinCondition ? "#27ae60" : "#c0392b");
                }
            },
            {
                id: this.getId(tangramBtn.test),
                transform: `translate(0, ${(diametre + espacement) * 1})`,
                fill: "#9b59b6",
                fontSize: btnFontSize,
                text: "\uD83D\uDCA1", // ??
                title: self.messages.tooltip_soluce,
                action: () => self.playAndSolveTangram(true, true)
            },
            {
                id: this.getId(tangramBtn.pattern),
                transform: `translate(0, ${(diametre + espacement) * 2})`,
                fill: window.bolShowSilhouette ? "#16a085" : "#7f8c8d",
                fontSize: btnFontSize,
                text: "\uD83D\uDC7B", // ??
                title: self.messages.tooltip_pattern,
                action: (bg, txt) => {
                    window.bolShowSilhouette = !window.bolShowSilhouette;
                    bg.setAttribute("fill", window.bolShowSilhouette ? "#16a085" : "#7f8c8d");
                    self.toggleSilhouette(false, true,  this.silhouetteColor, this.silhouetteOpacity);
                }
            },
            {
                id: this.getId(tangramBtn.silhouette),
                transform: `translate(0, ${(diametre + espacement) * 3})`,
                fill: window.bolShowSilhouette ? "#16a085" : "#7f8c8d",
                fontSize: btnFontSize,
                text: "\uD83D\uDC64", // ??
                title: self.messages.tooltip_silhouette,
                action: (bg, txt) => {
                    window.bolShowSilhouette = !window.bolShowSilhouette;
                    bg.setAttribute("fill", window.bolShowSilhouette ? "#16a085" : "#7f8c8d");
                    self.toggleSilhouette(false, true,  this.silhouetteColor, this.silhouetteOpacity, true);
                }
            },
            {
                id: this.getId(tangramBtn.reset),
                transform: `translate(0, ${(diametre + espacement) * 4})`,
                fill: "#e67e22",
                fontSize: btnFontSize,
                text: "\uD83D\uDD04", // ??
                title: self.messages.tooltip_init,
                action: () => self.playTangram()
            },
            {
                id: this.getId(tangramBtn.undo),
                transform: `translate(0, ${(diametre + espacement) * 5})`,
                fill: "#3498db",
                fontSize: btnFontSize,
                text: "\u21A9", // ?
                title: self.messages.tooltip_cancel,
                action: () => self.annulerDerniereAction()
            }
        ];

        const nombreBoutons = boutonsConfig.length;
        const hauteurTotaleBloc = (nombreBoutons * diametre) + ((nombreBoutons - 1) * espacement);
        const posX = boardWidth - rayon - margeBord;
        const posY = boardHeight - hauteurTotaleBloc - margeBord;
        
        navGroup.setAttribute("transform", `translate(${posX},${posY})`);

        boutonsConfig.forEach(config => {
            let group = self.createNewElementNS(config.id, 'g');
            group.style.cursor = "pointer";
            group.setAttribute("transform", config.transform);

            let bg = self.createNewElementNS('', 'circle');
            bg.setAttribute("r", rayon);
            bg.setAttribute("cx", "0");
            bg.setAttribute("cy", "0");
            bg.setAttribute("fill", config.fill);
            bg.setAttribute("stroke", "#ffffff");
            bg.setAttribute("stroke-width", "2");

            let txt = self.createNewElementNS('', 'text');
            txt.setAttribute("x", "0");
            txt.setAttribute("y", "1");
            txt.setAttribute("text-anchor", "middle");
            txt.setAttribute("dominant-baseline", "central");
            txt.setAttribute("fill", "#ffffff");
            txt.setAttribute("font-size", config.fontSize);
            txt.textContent = config.text;

            let title = self.createNewElementNS('', 'title');
            title.textContent = config.title;

            group.appendChild(bg);
            group.appendChild(txt);
            group.appendChild(title);

            group.addEventListener("click", (e) => {
                e.stopPropagation();
                config.action(bg, txt);
            });

            navGroup.appendChild(group);
        });

        this.svgContainer.appendChild(navGroup);
    }
    

/* ****************************************************
*
* ***************************************************** */
creerBoutonsDeplacementSVG() {
        let boardWidth = this.svgSize.w;
        let boardHeight = this.svgSize.h;

        let existingGroup = this.svgContainer.querySelector(`#${this.getId('btn-deplacement-group')}`);
        if (existingGroup) existingGroup.remove();

        let moveGroup = this.createNewElementNS(this.getId('btn-deplacement-group'), 'g');
        const rayon = 24; 
        const step = 15;  

        let self = this;
        const directionsConfig = [
            { id: 'up',    text: '\u25B2', x: 0,   y: -11, dx: 0,   dy: -step, title: this.messages.moveOnTop },   // ?
            { id: 'left',  text: '\u25C4', x: -11, y: 3,   dx: -step, dy: 0,   title: this.messages.moveOnLeft },  // ?
            { id: 'right', text: '\u25BA', x: 11,  y: 3,   dx: step,  dy: 0,   title: this.messages.moveOnRight }, // ?
            { id: 'down',  text: '\u25BC', x: 0,   y: 15,  dx: 0,   dy: step,  title: this.messages.moveOnBottom } // ?
        ];

        const margeBord = 10;
        const posY = boardHeight - rayon - margeBord;
        const posX = rayon + margeBord;
        
        moveGroup.setAttribute("transform", `translate(${posX},${posY})`);

        let bg = self.createNewElementNS('', 'circle');
        bg.setAttribute("r", rayon);
        bg.setAttribute("cx", "0");
        bg.setAttribute("cy", "0");
        bg.setAttribute("fill", "#34495e");
        bg.setAttribute("stroke", "#ffffff");
        bg.setAttribute("stroke-width", "1.5");
        moveGroup.appendChild(bg);

        let globalTitle = self.createNewElementNS('', 'title');
        globalTitle.textContent = this.messages.moveAllPieces;
        moveGroup.appendChild(globalTitle);

        directionsConfig.forEach(config => {
            let subGroup = self.createNewElementNS(self.getId(`btn-move-${config.id}`), 'g');
            subGroup.style.cursor = "pointer";
            subGroup.setAttribute("transform", `translate(${config.x},${config.y})`);

            let txt = self.createNewElementNS('', 'text');
            txt.setAttribute("x", "0");
            txt.setAttribute("y", "0");
            txt.setAttribute("text-anchor", "middle");
            txt.setAttribute("dominant-baseline", "central");
            txt.setAttribute("fill", "#ffffff");
            txt.setAttribute("font-size", "14px");
            txt.textContent = config.text;

            let title = self.createNewElementNS('', 'title');
            title.textContent = config.title;

            subGroup.appendChild(txt);
            subGroup.appendChild(title);

            subGroup.addEventListener("click", (e) => {
                e.stopPropagation();
                self.deplacerToutesLesPieces(config.dx, config.dy);
                this.showCoordonnees(null);
            });

            moveGroup.appendChild(subGroup);
        });

        this.svgContainer.appendChild(moveGroup);
    }
 
    
/* *************************************************
*
* ************************************************** */

    masquerBoutonsNavigationGlobal(bolMasquer) {
        const navGroup = this.svgContainer.querySelector(`#${this.getId('btn-navigation-group')}`);
        if (navGroup) {
            navGroup.style.display = (bolMasquer) ? "none" : "block";
        }
    }

    masquerSvgButtons(btnIdArr, bolMasquer = false) {
        let display = bolMasquer ? "none" : "block";
        for(let h = 0; h < btnIdArr.length; h++){
            let btnId = this.getId(btnIdArr[h]);
            let btn = this.svgContainer.querySelector(`#${btnId}`);
            if (!btn) continue;
            btn.style.display = display;
        }
    }

    activateSvgButtons(btnIdArr, bolActif = false){
        this.masquerSvgButtons(btnIdArr, false);
        let opacity = bolActif ? "1" : "0.4";
        let cursor = bolActif ? "pointer" : "not-allowed";
        let pointerEvents = bolActif ? "auto" : "none";
        
        for(let h = 0; h < btnIdArr.length; h++){
            let btnId = this.getId(btnIdArr[h]);
            let btn = this.svgContainer.querySelector(`#${btnId}`);
            if (!btn) continue;
            //alert(`this.svgContainer = ${this.svgContainer.id} - ${btnIdArr[h]}`)
            btn.style.opacity = opacity;
            btn.style.cursor = cursor;
            btn.style.pointerEvents = pointerEvents;
        }
    }

    masquerAllSvgButtons(bolActif = false){
      this.masquerSvgButtons(
            [tangramBtn.win,
             tangramBtn.test,
             tangramBtn.pattern,
             tangramBtn.silhouette,
             tangramBtn.reset,
             tangramBtn.undo], bolActif);
    
    }
    activateAllSvgButtons(bolActif = false){
      this.activateSvgButtons(
            [tangramBtn.win,
             tangramBtn.test,
             tangramBtn.pattern,
             tangramBtn.silhouette,
             tangramBtn.reset,
             tangramBtn.undo], bolActif);
    
    }

    appliquerFondSVG(svg, fondConfig) {
        if (!svg) return;

        let oldRect = svg.querySelector(`#${this.getId('bg-rect')}`);
        if (oldRect) oldRect.remove();
        let oldGrad = svg.querySelector(`#${this.getId('bg-gradient')}`);
        if (oldGrad) oldGrad.remove();
        svg.style.background = '';

        if (typeof fondConfig === 'object' && fondConfig !== null) {
            let defId = this.getId('defs');
            let defs = svg.querySelector(defId);
            if (!defs) {
                defs = this.createNewElementNS('fondSVG', defId);
                svg.insertBefore(defs, svg.firstChild);
            }

            let isRadial = fondConfig.type === 'radial';
            let gradientType = isRadial ? 'radialGradient' : 'linearGradient';
            let gradient = this.createNewElementNS(this.getId('bg-gradient'), gradientType);
            
            if (!isRadial) {
                let angle = fondConfig.angle !== undefined ? fondConfig.angle : 0;
                let rad = (angle - 90) * (Math.PI / 180);
                let x1 = Math.round((0.5 - Math.cos(rad) * 0.5) * 100) + '%';
                let y1 = Math.round((0.5 - Math.sin(rad) * 0.5) * 100) + '%';
                let x2 = Math.round((0.5 + Math.cos(rad) * 0.5) * 100) + '%';
                let y2 = Math.round((0.5 + Math.sin(rad) * 0.5) * 100) + '%';

                gradient.setAttribute('x1', x1);
                gradient.setAttribute('y1', y1);
                gradient.setAttribute('x2', x2);
                gradient.setAttribute('y2', y2);
            }

            if (fondConfig.colors && Array.isArray(fondConfig.colors)) {
                fondConfig.colors.forEach((col, index) => {
                    let stop = this.createNewElementNS('', 'stop');
                    stop.setAttribute('offset', `${(index / (fondConfig.colors.length - 1)) * 100}%`);
                    stop.setAttribute('stop-color', col);
                    gradient.appendChild(stop);
                });
            }
            defs.appendChild(gradient);

            let bgRect = this.createNewElementNS(this.getId('bg-rect'),'rect');
            bgRect.setAttribute('width', '100%');
            bgRect.setAttribute('height', '100%');
            bgRect.setAttribute('fill', `url(#${this.getId('bg-gradient')})`);
            svg.insertBefore(bgRect, svg.firstChild);

        } else {
            svg.style.backgroundColor = fondConfig || '#ffffff';
        }
    }

    corrigerAngleRotation(pieceData, increment = 0) {
        if (pieceData.isMasked) return;
        let step = pieceData.rotationStep !== undefined ? pieceData.rotationStep : 0;
         
        if (step === -1) {
            // rien
        } else if (step > 0) {
            let newAngle = (pieceData.angle + 360 + (this.tangramConfig.angleDeRotation * increment)) % step;
            pieceData.angle = newAngle;
        } else {
            let angleGlobal = this.tangramConfig.angleDeRotation !== undefined ? this.tangramConfig.angleDeRotation : 90;
            pieceData.angle = (pieceData.angle + 360 + (angleGlobal * increment)) % 360;
        }
    }

    normaliserAnglePiece(pieceData, defaultStep) {
        if (pieceData.isMasked) return;
        let step = pieceData.rotationStep !== undefined ? pieceData.rotationStep : defaultStep;
        if (step && step > 0) {
            let normalizedAngle = (pieceData.angle % 360 + 360) % 360;
            pieceData.angle = Math.round(normalizedAngle / step) * step;
        }
    }

    movePieceOnTopIndex(currentPiece) {
        if (currentPiece.isFixed || currentPiece.isMasked) return;
        if (currentPiece.isFixed) { return; }
        const monElement = currentPiece.element;
        monElement.parentNode.appendChild(monElement);
    }

    placeAllPieces(randomPosition = true) {
        if (this.isPuzzleSolved) return;
        this.sauvegarderPositionActuelle();

        this.allPieces.forEach(pieceData => {
            if (pieceData.isMasked) return;
            let target = this.targetSolution[pieceData.id];
            let isActuallyFixed = target && target.isFixed === true;

            if (isActuallyFixed) {
                if (target) {
                    pieceData.x = target.x;
                    pieceData.y = target.y;
                    pieceData.angle = target.angle !== undefined ? target.angle : 0;
                    pieceData.isFlipped = target.isFlipped !== undefined ? target.isFlipped : false;
                }
                this.appliquerCouleurSelonRegle(pieceData);
                this.updateTransform(pieceData);
                this.contraindrePieceDansBoard(pieceData);
                return;
            }

            this.setPositionOfPiece(pieceData, randomPosition);                
            this.appliquerCouleurSelonRegle(pieceData);
            this.updateTransform(pieceData);
        });

        this.isPuzzleSolved = false;
        this.emettreMessageTangram(this.messages.piecesMelangees, "#e67e22");
    }

        setPositionOfPiece(pieceData, randomPosition = false) {
        if (pieceData.isMasked) return;
        // --- Gestion du sens (flipped) selon le paramètre flippedAllowed ---
        if (this.flippedAllowed==0) {
//alert(`setPositionOfPiece : flippedAllowed = ${this.flippedAllowed}`)
            let target = this.targetSolution ? this.targetSolution[pieceData.id] : null;
            pieceData.isFlipped = (target && target.isFlipped !== undefined) ? target.isFlipped : false;
        } else {
            if (pieceData.isFlipAllowed) {
                pieceData.isFlipped = Math.random() < 0.5;
            }
        }
        // -----------------------------------------------------------------
                    
        let step = Number(pieceData.rotationStep) || this.tangramConfig.angleDeRotation;
        if (step == 0) { step = this.tangramConfig.angleDeRotation; }
        let nombreDePas = Math.round(360 / step);
        let pasAleatoire = Math.floor(Math.random() * (nombreDePas - 1));
        pieceData.angle = pasAleatoire * step;
        this.corrigerAngleRotation(pieceData, 0);

        if (randomPosition == 1) {
            const boardWidth = this.svgContainer.clientWidth || this.svgSize.w;
            const boardHeight = this.svgContainer.clientHeight || this.svgSize.h;

            // 1. Positionnement aléatoire sur toute la largeur et hauteur du plateau
            pieceData.x = Math.floor(Math.random() * boardWidth);
            pieceData.y = Math.floor(Math.random() * boardHeight);
            
            this.updateTransform(pieceData);
        } else {
            pieceData.x = 0;
            pieceData.y = 0;
            this.updateTransform(pieceData);
        }

        // 2. Ajustement automatique pour respecter la marge et empêcher tout débordement extérieur
        this.contraindrePieceDansBoard(pieceData);     
    }
    
     showCoordonnees(pieceData) {
        if (this.profile == 'dev' || this.profile == 'test') {
           this.emettreMessageTangram(this.messages.exporterPositions, "red", 'exporterLesPositions');
           let id = (pieceData) ? pieceData.id: null ;
           this.emettreMessageTangram(id, "red", 'exporterCoordonneesOfPiece');
        }
    }

      
    exporterToutesLesPositions(includeFixedPiece = true) {
        let lignesPieces = [];
        this.allPieces.forEach(pieceData => {
            let target = this.targetSolution[pieceData.id] || {};
            let isActuallyFixed = pieceData.isFixed || (target && target.isFixed === true);
            let isActuallyMasked = pieceData.isMasked || (target && target.isMasked === true);

            if (isActuallyFixed && !includeFixedPiece) return;

            let x = Math.round(pieceData.x);
            let y = Math.round(pieceData.y);
            let angle = pieceData.angle !== undefined ? pieceData.angle : 0;

            let ligne = `    "${pieceData.id}": { x: ${x}, y: ${y}, angle:${angle}`;
            if (pieceData.isFlipped) ligne += `, isFlipped: true`;
            if (isActuallyFixed) ligne += `, isFixed: true`;
            if (isActuallyMasked) ligne += `, isMasked: true`;
            ligne += ` }`;

            lignesPieces.push(ligne);
        });
        
        let result = ``;
        if(this.tangramConfig.zoomDefi != this.tangramConfig.zoomShapes){
            result += `    zoomDefi : ${this.tangramConfig.zoomDefi},\n`;
        }else{
            result += `\n`;
        }
        result += `// --- tangram : ${activeTangram} - ${activeSolution}\n`;
        result += "export const targetSolution = {\n";
        result += lignesPieces.join(",\n");
        result += "\n};\n";
        return result;
    }

    getCoordonneesOfPiece(pieceDataId) {
        let expArr = [];
        let pieceData = this.getPiece(pieceDataId);
        if (pieceData) {
            expArr.push(`Pièce : ${pieceData.id}`);
            expArr.push(`X = ${Math.round(pieceData.x)}, Y = ${Math.round(pieceData.y)} | Angle = ${pieceData.angle}°`);
        }
        expArr.push(`tangramConfig.zoomDefi .... = ${this.tangramConfig.zoomDefi}`);
        expArr.push(`tangramConfig.angleDeRotation = ${this.tangramConfig.angleDeRotation}`);
        expArr.push(`toleranceXY .. = ${toleranceXY}`);
        expArr.push(`toleranceAngle = ${toleranceAngle}`);
        expArr.push(`toleranceGeometrique = ${toleranceGeometrique}`);
        expArr.push(`snapThreshold = ${this.snapThreshold}`);
        expArr.push(`Profile = ${this.profile}`);
        expArr.push(`seuilAimantationVertices = ${this.seuilAimantationVertices}`);
        expArr.push(`facteurDeGonflement = ${this.facteurDeGonflement}`);
    
        return expArr.join('<br>');
    }

    getPiece(pieceDataId) {
        let Ret = null;
        this.allPieces.forEach(pieceData => { 
            if(pieceData.id == pieceDataId){
                Ret = pieceData;
            }
        });
        return Ret;
    }
    
/* *******************************************
* @nouveauProfile string
*       "dev"  = Developpement</option>
*       "test" = Testeur 
*       "user"  = Debutant

      tangramBtn.win
      tangramBtn.test
      tangramBtn.pattern
      tangramBtn.silhouette
      tangramBtn.reset
      tangramBtn.undo
*/
setNewProfile(nouveauProfile = ''){
    this.profile = nouveauProfile;
//alert(`nouveauProfile = ${nouveauProfile}`) ;  
 
    switch(nouveauProfile){
    case 'dev': //Developpement</option>
        this.masquerAllSvgButtons( false);
        this.activateAllSvgButtons( true);
        break;
        
    case 'test': // Testeur 
        this.activateSvgButtons([tangramBtn.win,
                                 tangramBtn.test,
                                 tangramBtn.pattern,
                                 tangramBtn.silhouette,
                                 tangramBtn.reset,
                                 tangramBtn.undo], true);
 
        break;
        
    default:
    case 'user':  // Utilisateur
         this.masquerSvgButtons([tangramBtn.win,
                                 tangramBtn.test,
                                 tangramBtn.pattern,
                                 tangramBtn.silhouette], true);
        this.activateSvgButtons([tangramBtn.reset,
                                 tangramBtn.undo], true);
        break;
        

    }                
}

ajouterMotifHachuresSVG(bgColor = '#ffffff', strokeColor = '#000000') {
        if (!this.svgContainer) return;
        let defs = this.svgContainer.querySelector('defs');
        if (!defs) {
            defs = this.createNewElementNS('defs', 'defs');
            this.svgContainer.insertBefore(defs, this.svgContainer.firstChild);
        }

        let patternId = this.getId('hachures-pattern');
        let pattern = defs.querySelector(`#${patternId}`);
        
        if (pattern) {
            pattern.innerHTML = '';
        } else {
            pattern = this.createNewElementNS(patternId, 'pattern');
            defs.appendChild(pattern);
        }

        pattern.setAttribute('width', '10');
        pattern.setAttribute('height', '10');
        pattern.setAttribute('patternUnits', 'userSpaceOnUse');
        pattern.setAttribute('patternTransform', 'rotate(45)');

        let bgRect = this.createNewElementNS('', 'rect');
        bgRect.setAttribute('width', '10');
        bgRect.setAttribute('height', '10');
        bgRect.setAttribute('fill', bgColor);
        pattern.appendChild(bgRect);

        // Première ligne (diagonale descendante)
        let line1 = this.createNewElementNS('', 'line');
        line1.setAttribute('x1', '0');
        line1.setAttribute('y1', '0');
        line1.setAttribute('x2', '0');
        line1.setAttribute('y2', '10');
        line1.setAttribute('stroke', strokeColor);
        line1.setAttribute('stroke-width', '2');
        line1.setAttribute('stroke-opacity', '0.6');
        pattern.appendChild(line1);

        // Deuxième ligne (diagonale montante / croisée)
        let line2 = this.createNewElementNS('', 'line');
        line2.setAttribute('x1', '0');
        line2.setAttribute('y1', '0');
        line2.setAttribute('x2', '10');
        line2.setAttribute('y2', '0');
        line2.setAttribute('stroke', strokeColor);
        line2.setAttribute('stroke-width', '2');
        line2.setAttribute('stroke-opacity', '0.6');
        pattern.appendChild(line2);
    }        

} // ========== FIN DE CLASSE =========================

