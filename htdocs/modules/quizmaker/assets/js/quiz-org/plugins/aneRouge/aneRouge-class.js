/* --- Classe JavaScript du Jeu de l'Âne Rouge (Version Définitive & Corrigée) --- */
class AneRougeGame {
    constructor(containerId, instancePrefix = "game_", config = {}) {
        this.language = config.language;
        this.container = document.getElementById(containerId);
        this.prefix = instancePrefix;
       
        this.contenaireWidth = config.contenaireWidth || 600;
        this.boardMaxWidth = config.boardMaxWidth || config.boardWidth || 250;
        this.showGrid = (config.showGrid !== undefined) ? config.showGrid : true;
        this.height = config.height || 400;
        this.imageUrl = config.imageUrl || '';

        this.maxCoups = config.maxCoups || 0;
        this.maxTentatives = config.maxTentatives || 0;
        this.maxAnnulations = (config.maxAnnulations !== undefined) ? config.maxAnnulations : 12;
        this.allowTargetDestruction = (config.allowTargetDestruction !== undefined) ? config.allowTargetDestruction : false;
        this.targetCellColor = config.targetCellColor || 'rgba(52, 152, 219, 0.15)';
        
        this.moveCount = 0;
        this.tentativeCount = 1;
        this.isGameOver = false;
        this.isMaxTentativesReached = false;
        this._targetTimer = null;
        this.animationToken = 0;
        this.historyStack = [];
        
        // Gestion des clés et de l'objectif
        this.keyPositions = new Set();
        this.totalKeys = 0;
        this.keysCollected = 0;
        this.targetReached = false;

        this.initialBoardMatrix = config.matriceInitiale ? this.cloneMatrix(config.matriceInitiale) : [
            [2, 1, 1, 9],
            [2, 1, 1, 9],
            [3, 8, 8, 7],
            [3, 5, 10, 7],
            [4, 0, 0, 6]
        ];

        this.boardMatrix = this.cloneMatrix(this.initialBoardMatrix);

        this.targetMatrix = config.matriceObjectif ? this.cloneMatrix(config.matriceObjectif) : [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 1, 1, 0],
            [0, 1, 1, 0]
        ];

        this.piecesConfig = config.pieces || {};

        // Attribut indiquant les pièces faisant partie de l'objectif
        this.piecesInTarget = this.getTargetPieceIds();

        this.init();
        //alert(this.piecesConfig.language.CLICK_TO_DEFINE_TARGET);
    }

isPieceKeyHunter(pieceId) {
    const meta = this.piecesConfig[pieceId];
    if (!meta) return false;
    return meta.keyHunter === true;
}

    getId(objId){
        return this.prefix + "-" + objId;
    }
    
    cloneMatrix(matrix) {
        return matrix.map(function(row) { return [...row]; }); 
    }

    getTargetPieceIds() {
        const targetIds = new Set();
        if (!this.targetMatrix) return targetIds;
        for (let r = 0; r < this.targetMatrix.length; r++) {
            for (let c = 0; c < this.targetMatrix[0].length; c++) {
                const val = this.targetMatrix[r][c];
                if (val > 0) targetIds.add(val);
            }
        }
        return targetIds;
    }

    getPieceType(pieceId) {
        const meta = this.piecesConfig[pieceId];
        if (!meta) return "pieceMobile";
        if (meta.typeDePiece) return meta.typeDePiece;
        if (meta.isFixed === true) return "mur";
        return "pieceMobile";
    }

    // --- Règle centralisée de traversabilité (Optimisation) ---
    canPassThrough(pieceId, destType, initialDestType) {
        // Les types de base toujours traversables
        const passableTypes = ["bouton", "glace"];
        if (passableTypes.includes(destType) || passableTypes.includes(initialDestType)) {
            return true;
        }

        // Si la case cible est une clé, seule une pièce "keyHunter" peut y aller
        if (destType === "cle" || initialDestType === "cle") {
            return this.isPieceKeyHunter(pieceId);
        }

        return false;
    }
    
getPieceHtml(pieceId, pieceMeta) {
        const pType = this.getPieceType(pieceId);
        const isKeyHunter = this.isPieceKeyHunter(pieceId); // Récupération de l'état keyHunter
        
        // --- MODIFICATION : Priorité à l'émoji personnalisé de la pièce, sinon émoji par défaut du type (avec gestion keyHunter) ---
        const emoji = (pieceMeta && pieceMeta.emoji) ? pieceMeta.emoji : getEmoji(pType, isKeyHunter);
        
        const hasEmoji = emoji !== "";
        const hasTitle = pieceMeta.title && pieceMeta.title.trim() !== "" && !pieceMeta.title.startsWith(this.language.PIECE + " ");

        if (!hasTitle && !hasEmoji) return '<span></span>';

        if (hasEmoji && !hasTitle) {
            return '<div style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: clamp(16px, 45%, 32px); line-height: 1;">' + emoji + '</div>';
        }
        
        let html = '<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; height: 100%; text-align: center; line-height: 1.1; box-sizing: border-box; padding: 2px;">';
        if (hasTitle) {
            pieceMeta.title.split('/').forEach(function(line) {
                html += '<span>' + line + '</span>';
            });
        }
        if (hasEmoji) {
            html += '<span style="font-size: ' + (hasTitle ? '18px' : '24px') + '; margin-top: ' + (hasTitle ? '2px' : '0') + ';">' + emoji + '</span>';
        }
        html += '</div>';
        return html;
    }
            
    init() {
        if (!this.container) return;

        let leftSidebarContent = '';
        
        leftSidebarContent += `<div id="${this.getId('key-counter-container')}" style="font-size: 18px; margin-bottom: 10px; font-weight: bold;">🔑 <span id="${this.getId('keysCollected')}">0</span> / <span id="${this.getId('totalKeys')}">0</span></div>`;
        
        if (this.imageUrl) {
            leftSidebarContent += '<div class="game-image-container" style="margin-bottom: 10px;">' +
                '<img src="' + this.imageUrl + '" alt="Illustration niveau" style="width: 100%; max-width: 160px; height: auto; border-radius: 6px; border: 2px solid #bdc3c7; object-fit: contain; display: block; margin: 0 auto;">' +
            '</div>';
        }

        leftSidebarContent += '<div class="game-footer" style="display: flex; flex-direction: column; gap: 8px; width: 100%;">' +
            '<button id="' + this.getId('target-btn') + '" class="btn-target">Voir l\'objectif</button>' +
            '<button id="' + this.getId('undo-btn') + `" class="btn-undo" style="padding: 8px 12px; background-color: #7f8c8d; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: sans-serif; width: 100%;">${this.language.CANCEL}</button>` +
            '<button id="' + this.getId('reset-btn') + `" class="btn-reset">${this.language.START_OVER}</button>` +
            '</div>';
//            '<button id="' + this.getId('consigne-btn') + '" class="btn-consigne">Consigne</button>' +

        this.container.innerHTML = '<div id="' + this.getId('wrapper') + '" class="ane-rouge-wrapper" style="width: ' + this.contenaireWidth + 'px; max-width: 100%; display: flex; flex-direction: column; gap: 10px; background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%); border: 2px solid #bdc3c7; border-radius: 8px; padding: 15px; box-sizing: border-box;">' +
            
            '<div style="display: flex; gap: 15px; align-items: center; width: 100%;">' +
                '<div class="game-header" style="flex: 0 0 160px; text-align: center; height: 32px; display: flex; align-items: center; justify-content: center; background: #f8f9fa; border-radius: 4px; border: 1px solid #e2e8f0; box-sizing: border-box;">' +
                    '<span class="score-board" style="font-size: 13px; font-weight: bold; color: #2c3e50; font-family: sans-serif;">Coups : <strong id="' + this.getId('moves') + '">0</strong></span>' +
                '</div>' +
                '<div id="' + this.getId('info-box') + '" style="flex: 1; text-align: center; font-size: 13px; font-weight: 500; color: #2c3e50; background: #f8f9fa; padding: 6px 10px; border-radius: 4px; border: 1px solid #e2e8f0; height: 32px; line-height: 18px; box-sizing: border-box; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; justify-content: center;">${this.language.HOVER_PIECE}</div>' +
            '</div>' +

            '<div style="display: flex; gap: 20px; align-items: stretch; width: 100%;">' +
                '<div class="game-sidebar" style="display: flex; flex-direction: column; align-items: center; flex: 0 0 160px; box-sizing: border-box; justify-content: flex-start;">' +
                    leftSidebarContent +
                '</div>' +
                '<div style="flex: 1; display: flex; flex-direction: column; min-width: 0;">' +
                    '<div id="' + this.getId('board') + '" class="game-board" style="flex: 1; width: 100%; max-width: ' + this.boardMaxWidth + 'px; height: 100%;"></div>' +
                    '<div id="' + this.getId('target-preview') + '" class="target-preview-panel" style="display: none; flex: 1; width: 100%; max-width: ' + this.boardMaxWidth + 'px; height: 100%;"></div>' +
                '</div>' +
            '</div>' +

        '</div>';

        
        this.checkButtonsAndDoors();
        this.initKeys();
        this.renderBoard();
        this.attachEvents();
        this.updateUndoButtonState();
    }
            
    saveBoardState() {
        this.historyStack.push({
            boardMatrix: this.cloneMatrix(this.boardMatrix),
            moveCount: this.moveCount,
            keysCollected: this.keysCollected,
            keyPositions: new Set(this.keyPositions),
            targetReached: this.targetReached
        });
        if (this.maxAnnulations > 0 && this.historyStack.length > this.maxAnnulations) {
            this.historyStack.shift();
        }
        this.updateUndoButtonState();
    }

    undo() {
        if (this.historyStack.length === 0 || this.isMaxTentativesReached) return;

        this.animationToken++;

        const previousState = this.historyStack.pop();
        this.boardMatrix = this.cloneMatrix(previousState.boardMatrix);
        this.moveCount = previousState.moveCount;
        this.keysCollected = previousState.keysCollected;
        this.keyPositions = new Set(previousState.keyPositions);
        this.targetReached = previousState.targetReached;
        this.isGameOver = false;

        this.updateScore();
        this.updateKeyUI();
        this.checkButtonsAndDoors();
        this.renderBoard();
        this.updateUndoButtonState();

//         const undoEvent = new CustomEvent(this.getId('undo'), {
//             detail: { moves: this.moveCount, remainingUndos: this.historyStack.length }
//         });
//         this.container.dispatchEvent(undoEvent);
        this.sendEvent('undo')
    }

    updateUndoButtonState() {
        const undoBtn = document.getElementById(this.getId('undo-btn'));
        if (!undoBtn) return;
        if (this.historyStack.length === 0 || this.isMaxTentativesReached) {
            undoBtn.style.opacity = '0.5';
            undoBtn.style.cursor = 'not-allowed';
        } else {
            undoBtn.style.opacity = '1';
            undoBtn.style.cursor = 'pointer';
        }
    }

    checkButtonsAndDoors() {
        if (!this.initialBoardMatrix) return;
        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;

        const doorsToOpen = new Set();
        const buttonPositions = new Map();

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const initialVal = this.initialBoardMatrix[r][c];
                const meta = this.piecesConfig[initialVal];
                const pType = this.getPieceType(initialVal);

                if (pType === "bouton" && meta && meta.targetPieceId) {
                    buttonPositions.set(r + ',' + c, { buttonId: initialVal, targetPieceId: meta.targetPieceId });
                    const currentVal = this.boardMatrix[r][c];
                    if (currentVal !== initialVal && currentVal !== 0) {
                        doorsToOpen.add(meta.targetPieceId);
                    }
                }
            }
        }

        const controlledDoorsMap = new Map();
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const initialVal = this.initialBoardMatrix[r][c];
                for (let key in this.piecesConfig) {
                    const btnMeta = this.piecesConfig[key];
                    if (this.getPieceType(key) === "bouton" && btnMeta.targetPieceId === initialVal) {
                        if (!controlledDoorsMap.has(initialVal)) {
                            controlledDoorsMap.set(initialVal, { r: r, c: c });
                        }
                    }
                }
            }
        }

        const boardEl = document.getElementById(this.getId('board'));
        let animationTriggered = false;
        const currentAnimToken = this.animationToken;

        controlledDoorsMap.forEach((coords, doorId) => {
            const currentlyOpen = (this.boardMatrix[coords.r][coords.c] === 0);
            const shouldBeOpen = doorsToOpen.has(doorId);

            if (shouldBeOpen && !currentlyOpen) {
                if (boardEl) {
                    const pieceEl = boardEl.querySelector('[data-piece-id="' + doorId + '"]');
                    if (pieceEl) pieceEl.classList.add('ripple-shrink');
                }
                setTimeout(() => {
                    if (this.animationToken !== currentAnimToken) return;
                    for (let r = 0; r < rows; r++) {
                        for (let c = 0; c < cols; c++) {
                            if (this.boardMatrix[r][c] === doorId) this.boardMatrix[r][c] = 0;
                        }
                    }
                    this.updateBoardDOM();
                }, 1200);
                animationTriggered = true;
            } else if (!shouldBeOpen && currentlyOpen) {
                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        if (this.initialBoardMatrix[r][c] === doorId) this.boardMatrix[r][c] = doorId;
                    }
                }
            }
        });

        if (!animationTriggered) {
            this.updateBoardDOM();
        }
    }

    renderBoard() {
        const boardElement = document.getElementById(this.getId('board'));
        if (!boardElement) return;
        
        if (this.showGrid) {
            boardElement.classList.remove('hide-grid');
        }else{
            boardElement.classList.add('hide-grid');
        }
        
        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;

        boardElement.style.setProperty('--board-aspect', cols + ' / ' + rows);
        boardElement.style.setProperty('--rows-count', rows);
        boardElement.style.setProperty('--cols-count', cols);
        boardElement.style.gridTemplateRows = 'repeat(' + rows + ', minmax(0, 1fr))';
        boardElement.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
        boardElement.innerHTML = '';

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cellDiv = document.createElement('div');
                const initialVal = this.initialBoardMatrix[r][c];
                const initialType = this.getPieceType(initialVal);
                
                let cellClass = 'grid-cell ';
                if (this.boardMatrix[r][c] === 0) {
                    if (["glace", "bouton", "gouffre", "monstre", "pierre", "mur"].includes(initialType)) {
                        cellClass += 'piece-' + initialVal;
                    } else {
                        cellClass += 'piece-0';
                    }
                } else {
                    if (["gouffre", "monstre", "glace", "bouton", "pierre", "mur"].includes(initialType)) {
                        cellClass += 'piece-' + initialVal;
                    } else {
                        cellClass += 'piece-0';
                    }
                }

                cellDiv.className = cellClass;
                cellDiv.style.gridRow = (r + 1);
                cellDiv.style.gridColumn = (c + 1);
                cellDiv.dataset.row = r;
                cellDiv.dataset.col = c;
                
                if (!this.showGrid) cellDiv.style.border = 'none';

                if (this.targetMatrix && this.targetMatrix[r] && this.targetMatrix[r][c] > 0) {
                    if (this.boardMatrix[r][c] === 0) {
                        cellDiv.classList.add('target-cell');
                        cellDiv.style.setProperty('background-color', this.targetCellColor || 'rgba(52, 152, 219, 0.15)', 'important'); 
                        cellDiv.style.setProperty('background-image', 'repeating-linear-gradient(45deg, transparent, transparent 6px, rgba(52, 152, 219, 0.25) 6px, rgba(52, 152, 219, 0.25) 12px)', 'important');
                        cellDiv.style.setProperty('border', '2px dashed rgba(52, 152, 219, 0.5)', 'important');
                    }
                }                
                boardElement.appendChild(cellDiv);
            }
        }

        this.buildPiecesDOM(boardElement);
        this.attachDragAndDropEvents();
    }

    buildPiecesDOM(boardElement) {
        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;
        const visited = Array.from({ length: rows }, function() { return Array(cols).fill(false); });
        const distinctPieces = [];

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                let val = this.boardMatrix[r][c];
                if (val > 0 && !visited[r][c]) {
                    let minR = r, maxR = r, minC = c, maxC = c;
                    let componentCells = [];
                    let queue = [{ r: r, c: c }];
                    visited[r][c] = true;
                    componentCells.push({ row: r, col: c });

                    while (queue.length > 0) {
                        let curr = queue.shift();
                        minR = Math.min(minR, curr.r);
                        maxR = Math.max(maxR, curr.r);
                        minC = Math.min(minC, curr.c);
                        maxC = Math.max(maxC, curr.c);

                        [{ r: curr.r + 1, c: curr.c }, { r: curr.r - 1, c: curr.c }, { r: curr.r, c: curr.c + 1 }, { r: curr.r, c: curr.c - 1 }].forEach(n => {
                            if (n.r >= 0 && n.r < rows && n.c >= 0 && n.c < cols) {
                                if (!visited[n.r][n.c] && this.boardMatrix[n.r][n.c] === val) {
                                    visited[n.r][n.c] = true;
                                    queue.push(n);
                                    componentCells.push({ row: n.r, col: n.c });
                                }
                            }
                        });
                    }

                    distinctPieces.push({ id: val, minR: minR, maxR: maxR, minC: minC, maxC: maxC, cells: componentCells });
                }
            }
        }

        distinctPieces.forEach(p => {
            const pieceMeta = this.piecesConfig[p.id] || { title: 'P' + p.id, fill: '#7f8c8d' };
            const pType = this.getPieceType(p.id);
            const isStatic = (pType === "mur" || pType === "gouffre" || pType === "monstre" || pType === "bouton" || pType === "pierre" || pType === "glace");
            
            const rowSpan = (p.maxR - p.minR) + 1;
            const colSpan = (p.maxC - p.minC) + 1;

            const pieceDiv = document.createElement('div');
            pieceDiv.className = 'game-piece ' + (isStatic ? 'fixed-piece' : '');
            pieceDiv.dataset.pieceId = p.id;
            pieceDiv.style.gridRow = (p.minR + 1) + ' / span ' + rowSpan;
            pieceDiv.style.gridColumn = (p.minC + 1) + ' / span ' + colSpan;
            pieceDiv.style.display = 'grid';
            pieceDiv.style.gridTemplateRows = 'repeat(' + rowSpan + ', 1fr)';
            pieceDiv.style.gridTemplateColumns = 'repeat(' + colSpan + ', 1fr)';
            pieceDiv.style.backgroundColor = 'transparent';
            pieceDiv.style.boxShadow = 'none'; 
            pieceDiv.style.pointerEvents = 'none';

            this.renderPieceSubCells(pieceDiv, p, pieceMeta);

            if (!isStatic || pType === "cyclope") {
                pieceDiv.setAttribute('draggable', 'true');
            } else {
                pieceDiv.style.cursor = 'not-allowed';
            }
            
            pieceDiv.addEventListener('mouseenter', () => {
                pieceDiv.addEventListener('mouseenter', () => {
                const infoBox = document.getElementById(this.getId('info-box'));
                if (!infoBox) return;
                
                const isKeyHunter = this.isPieceKeyHunter(p.id); // Récupération de l'état keyHunter
                
                let title = pieceMeta.title ? pieceMeta.title.replace('/', ' - ') : this.language.PIECE + ' ' + p.id;
                title += ' : ' + getLibelle(pType, isKeyHunter); // Transmission à getLibelle
                const emoji = getEmoji(pType, isKeyHunter); // Transmission à getEmoji
                
                infoBox.textContent = (emoji + ' ' + title).trim();
            });            });

            pieceDiv.addEventListener('mouseleave', () => {
                const infoBox = document.getElementById(this.getId('info-box'));
                if (infoBox) infoBox.textContent = this.language.HOVER_PIECE;
            });
                        
            boardElement.appendChild(pieceDiv);
        });
    }

    renderPieceSubCells(pieceDiv, p, pieceMeta) {
        pieceDiv.innerHTML = '';
        const rowSpan = (p.maxR - p.minR) + 1;
        const colSpan = (p.maxC - p.minC) + 1;
        const cellSet = new Set(p.cells.map(function(cell) { return cell.row + ',' + cell.col; }));
        let titleRendered = false;

        for (let r = 0; r < rowSpan; r++) {
            for (let c = 0; c < colSpan; c++) {
                const globalR = p.minR + r;
                const globalC = p.minC + c;
                const subCell = document.createElement('div');
                subCell.style.width = '100%';
                subCell.style.height = '100%';
                subCell.style.display = 'flex';
                subCell.style.alignItems = 'center';
                subCell.style.justifyContent = 'center';
                subCell.dataset.row = globalR;
                subCell.dataset.col = globalC;

                if (cellSet.has(globalR + ',' + globalC)) {
                    if (pieceMeta.fill) subCell.style.backgroundColor = pieceMeta.fill;
                    subCell.style.boxShadow = 'inset 0 0 10px rgba(0,0,0,0.15)';
                    subCell.style.pointerEvents = 'auto';

                    const hasTop = cellSet.has((globalR - 1) + ',' + globalC);
                    const hasBottom = cellSet.has((globalR + 1) + ',' + globalC);
                    const hasLeft = cellSet.has(globalR + ',' + (globalC - 1));
                    const hasRight = cellSet.has(globalR + ',' + (globalC + 1));

                    const rRadius = '6px';
                    subCell.style.borderRadius = ((!hasTop && !hasLeft) ? rRadius : '0') + ' ' + 
                                                 ((!hasTop && !hasRight) ? rRadius : '0') + ' ' + 
                                                 ((!hasBottom && !hasRight) ? rRadius : '0') + ' ' + 
                                                 ((!hasBottom && !hasLeft) ? rRadius : '0');

                    if (!titleRendered) {
                        subCell.innerHTML = this.getPieceHtml(p.id, pieceMeta);
                        titleRendered = true;
                    }
                } else {
                    subCell.style.backgroundColor = 'transparent';
                    subCell.style.boxShadow = 'none';
                    subCell.style.pointerEvents = 'none';
                }
                pieceDiv.appendChild(subCell);
            }
        }
    }

    updateBoardDOM() {
        const boardElement = document.getElementById(this.getId('board'));
        if (!boardElement) return;

        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cellEl = boardElement.querySelector('[data-row="' + r + '"][data-col="' + c + '"]');
                if (!cellEl) continue;

                const initVal = this.initialBoardMatrix[r][c];
                const initType = this.getPieceType(initVal);
                const currVal = this.boardMatrix[r][c];

                if (currVal === 0) {
                    if (["glace", "bouton", "gouffre", "monstre", "pierre", "mur"].includes(initType)) {
                        cellEl.className = 'grid-cell piece-' + initVal;
                    } else {
                        cellEl.className = 'grid-cell piece-0';
                    }

                    if (this.targetMatrix && this.targetMatrix[r] && this.targetMatrix[r][c] > 0) {
                        cellEl.classList.add('target-cell');
                        cellEl.style.setProperty('background-color', this.targetCellColor || 'rgba(52, 152, 219, 0.15)', 'important'); 
                    }
                } else {
                    if (["gouffre", "monstre", "glace", "bouton", "pierre", "mur"].includes(initType)) {
                        cellEl.className = 'grid-cell piece-' + currVal;
                    } else {
                        cellEl.className = 'grid-cell piece-0';
                    }
                }
            }
        }

        boardElement.querySelectorAll('.game-piece').forEach(function(el) { el.remove(); });
        this.buildPiecesDOM(boardElement);
        this.attachDragAndDropEvents();
    }

    renderTargetPreview() {
        const previewElement = document.getElementById(this.getId('target-preview'));
        if (!previewElement || !this.targetMatrix) return;
        
        const rows = this.targetMatrix.length;
        const cols = this.targetMatrix[0].length;

        previewElement.style.setProperty('--board-aspect', cols + ' / ' + rows);
        previewElement.style.setProperty('--rows-count', rows);
        previewElement.style.setProperty('--cols-count', cols);
        previewElement.style.gridTemplateRows = 'repeat(' + rows + ', minmax(0, 1fr))';
        previewElement.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
        previewElement.innerHTML = '';

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cellDiv = document.createElement('div');
                const val = this.targetMatrix[r][c];
                
                cellDiv.className = 'grid-cell ' + (val === 0 ? 'piece-0' : 'piece-' + val);
                cellDiv.style.gridRow = (r + 1);
                cellDiv.style.gridColumn = (c + 1);
                cellDiv.dataset.row = r;
                cellDiv.dataset.col = c;
                
                if (!this.showGrid) cellDiv.style.border = 'none';
                previewElement.appendChild(cellDiv);
            }
        }

        const savedMatrix = this.boardMatrix;
        this.boardMatrix = this.targetMatrix;
        this.buildPiecesDOM(previewElement);
        this.boardMatrix = savedMatrix;
    }

    showTargetBriefly(durationInSeconds = 3) {
        const targetPreviewEl = document.getElementById(this.getId('target-preview'));
        const boardEl = document.getElementById(this.getId('board'));
        const targetBtn = document.getElementById(this.getId('target-btn'));
        if (!targetPreviewEl || !boardEl) return;

        targetPreviewEl.style.display = 'grid';
        boardEl.style.display = 'none';
        if (targetBtn) targetBtn.textContent = 'Retour au jeu';
        this.renderTargetPreview();

        if (this._targetTimer) clearTimeout(this._targetTimer);
        this._targetTimer = setTimeout(() => {
            targetPreviewEl.style.display = 'none';
            boardEl.style.display = 'grid';
            if (targetBtn) targetBtn.textContent = $this.language.DBL_CLICK_TO_CONFIG;
            this._targetTimer = null;
        }, durationInSeconds * 1000);
    }

    attachEvents() {
        const resetBtn = document.getElementById(this.getId('reset-btn'));
        const undoBtn = document.getElementById(this.getId('undo-btn'));
        const targetBtn = document.getElementById(this.getId('target-btn'));
        const targetPreviewEl = document.getElementById(this.getId('target-preview'));
        const boardEl = document.getElementById(this.getId('board'));

        if (targetBtn && targetPreviewEl) {
            targetBtn.addEventListener('click', () => {
                const isHidden = targetPreviewEl.style.display === 'none';
                if (isHidden) {
                    targetPreviewEl.style.display = 'grid';
                    boardEl.style.display = 'none';
                    targetBtn.textContent = 'Retour au jeu';
                    this.renderTargetPreview();
                } else {
                    targetPreviewEl.style.display = 'none';
                    boardEl.style.display = 'grid';
                    targetBtn.textContent = this.language.DBL_CLICK_TO_CONFIG;
                }
            });
        }

        if (undoBtn) undoBtn.addEventListener('click', () => { this.undo(); });

        resetBtn.addEventListener('click', () => {
            if (this.isMaxTentativesReached) return;
            this.animationToken++;
            if (!this.isGameOver) this.tentativeCount++;

            if (this.maxTentatives > 0 && this.tentativeCount > this.maxTentatives) {
                this.isMaxTentativesReached = true;
                this.isGameOver = true;
                return;
            }

            this.moveCount = 0;
            this.isGameOver = false;
            this.historyStack = [];
            this.boardMatrix = this.cloneMatrix(this.initialBoardMatrix);
            this.checkButtonsAndDoors();
            this.updateScore();
            this.renderBoard();
            this.updateUndoButtonState();
        });
    }

    attachDragAndDropEvents() {
        const boardElement = document.getElementById(this.getId('board'));
        const pieces = boardElement.querySelectorAll('.game-piece');

        pieces.forEach(piece => {
            piece.addEventListener('dragstart', (e) => {
                if (this.isGameOver || this.isMaxTentativesReached) return;
                const pieceId = parseInt(piece.dataset.pieceId);
                const pType = this.getPieceType(pieceId);
                
                if (pType !== "pieceMobile" && pType !== "cyclope") {
                    e.preventDefault();
                    return;
                }

                this.draggedPieceId = pieceId;
                let pieceCells = [];
                for (let r = 0; r < this.boardMatrix.length; r++) {
                    for (let c = 0; c < this.boardMatrix[0].length; c++) {
                        if (this.boardMatrix[r][c] === this.draggedPieceId) pieceCells.push({ row: r, col: c });
                    }
                }
                this.dragPieceCells = pieceCells;
                piece.classList.add('dragging');

                const ghostImg = document.createElement('canvas');
                ghostImg.width = 1;
                ghostImg.height = 1;
                e.dataTransfer.setDragImage(ghostImg, 0, 0);
            });

            piece.addEventListener('dragend', () => {
                pieces.forEach(p => p.classList.remove('dragging'));
                this.draggedPieceId = null;
                this.dragPieceCells = null;
            });
        });

        boardElement.addEventListener('dragover', (e) => { e.preventDefault(); });
        
        if (!boardElement._hasDropListener) {
            boardElement._hasDropListener = true;
            boardElement.addEventListener('drop', (e) => {
                e.preventDefault();
                if (this.isGameOver || this.isMaxTentativesReached || this.draggedPieceId === null || !this.dragPieceCells) return;

                const cellEl = e.target.closest('[data-row]');
                if (!cellEl) return;

                const targetRow = parseInt(cellEl.dataset.row);
                const targetCol = parseInt(cellEl.dataset.col);

                this.tryMovePieceMultiCells(this.draggedPieceId, this.dragPieceCells, { row: targetRow, col: targetCol });
            });
        }
    }

    tryMovePieceMultiCells(pieceId, pieceCells, targetCell) {
        if (this.isGameOver || this.isMaxTentativesReached) return;
        const movingPieceType = this.getPieceType(pieceId);
        if (movingPieceType === "pierre") return;

        const trajectory = this.computeTrajectory(pieceCells, targetCell);
        if (trajectory.steps.length === 0) return;

        const interaction = this.simulateMovementPath(pieceId, pieceCells, trajectory);
        if (interaction.type === "blocked") return;

        this.saveBoardState();
        this.executeInteraction(pieceId, pieceCells, interaction);
    }

    computeTrajectory(pieceCells, targetCell) {
        let refCell = pieceCells[0];
        let minDist = 999;
        for (let cell of pieceCells) {
            let dist = Math.abs(targetCell.row - cell.row) + Math.abs(targetCell.col - cell.col);
            if (dist < minDist) { minDist = dist; refCell = cell; }
        }

        const dR = targetCell.row - refCell.row;
        const dC = targetCell.col - refCell.col;

        let deltaR = 0, deltaC = 0, stepsCount = 0;
        if (Math.abs(dR) > 0 && Math.abs(dC) === 0) {
            deltaR = dR > 0 ? 1 : -1; stepsCount = Math.abs(dR);
        } else if (Math.abs(dC) > 0 && Math.abs(dR) === 0) {
            deltaC = dC > 0 ? 1 : -1; stepsCount = Math.abs(dC);
        } else {
            if (Math.abs(dR) >= Math.abs(dC)) { deltaR = dR > 0 ? 1 : -1; stepsCount = Math.abs(dR); }
            else { deltaC = dC > 0 ? 1 : -1; stepsCount = Math.abs(dC); }
        }
        return { deltaR: deltaR, deltaC: deltaC, steps: Array.from({ length: stepsCount }, (_, i) => i + 1) };
    }

    // --- Méthode de simulation refactorisée et modulaire ---
    simulateMovementPath(pieceId, pieceCells, trajectory) {
        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;
        const currentPieceSet = new Set(pieceCells.map(c => c.row + ',' + c.col));
        let currentCells = [...pieceCells];
        
        const movingPieceType = this.getPieceType(pieceId);
        const targetPieceIds = this.getTargetPieceIds();
        const isTargetPiece = targetPieceIds.has(pieceId);

        let finalResult = { type: "move", finalCells: currentCells, hitMonsters: [] };
        let touchedIce = false;

        for (let step of trajectory.steps) {
            const nextCells = currentCells.map(c => ({ row: c.row + trajectory.deltaR, col: c.col + trajectory.deltaC }));
            let stepHitMonsters = [];

            for (let cell of nextCells) {
                if (cell.row < 0 || cell.row >= rows || cell.col < 0 || cell.col >= cols) return { type: "blocked" };

                const destVal = this.boardMatrix[cell.row][cell.col];
                const destType = this.getPieceType(destVal);
                const initialDestType = this.getPieceType(this.initialBoardMatrix[cell.row][cell.col]);

                if (destType === "glace" || initialDestType === "glace") touchedIce = true;

                if (movingPieceType === "pieceMobile" && destType === "pierre") {
                    const behindRow = cell.row + trajectory.deltaR;
                    const behindCol = cell.col + trajectory.deltaC;
                    if (behindRow >= 0 && behindRow < rows && behindCol >= 0 && behindCol < cols) {
                        const behindVal = this.boardMatrix[behindRow][behindCol];
                        const behindType = this.getPieceType(behindVal);
                        const initialBehindType = this.getPieceType(this.initialBoardMatrix[behindRow][behindCol]);

                        if (behindType === "gouffre" || initialBehindType === "gouffre") {
                            return { type: "stone_fill_abyss", finalCells: nextCells, stoneId: destVal, stoneOldPos: { row: cell.row, col: cell.col }, abyss: { row: behindRow, col: behindCol } };
                        } else if (behindVal === 0 || behindType === "bouton" || behindType === "glace") {
                            return { type: "stone_push", finalCells: nextCells, stone: { id: destVal, fromRow: cell.row, fromCol: cell.col, toRow: behindRow, toCol: behindCol }, deltaR: trajectory.deltaR, deltaC: trajectory.deltaC };
                        }
                    }
                    return { type: "blocked" };
                }

                if (movingPieceType === "cyclope") {
                    if (destType === "gouffre") return { type: "cyclope_fill_abyss", finalCells: nextCells, abyss: cell };
                    if (destType === "monstre") return { type: "cyclope_kill_monster", finalCells: nextCells, monster: cell };
                }

                if (destType === "gouffre" && isTargetPiece && !this.allowTargetDestruction) return { type: "blocked" };
                if (destType === "gouffre") return { type: "fall_abyss", finalCells: nextCells };

                if (destType === "monstre") {
                    stepHitMonsters.push(cell);
                    continue;
                }

                const isOwned = currentPieceSet.has(cell.row + ',' + cell.col);
                // Utilisation de la méthode centralisée canPassThrough
                if (destVal !== 0 && !isOwned && !this.canPassThrough(pieceId, destType, initialDestType)) {
                    return { type: "blocked" };
                }            }

            currentCells = nextCells;
            finalResult.finalCells = currentCells;
            if (stepHitMonsters.length > 0) {
                finalResult.hitMonsters.push(...stepHitMonsters);
                finalResult.type = "monster_bite";
            }
        }

        const startsOnIce = currentCells.every(c => {
            const initType = this.getPieceType(this.initialBoardMatrix[c.row][c.col]);
            const currType = this.getPieceType(this.boardMatrix[c.row][c.col]);
            return initType === "glace" || currType === "glace";
        });

        if ((finalResult.type === "move" || finalResult.type === "monster_bite") && (startsOnIce || touchedIce)) {
            finalResult = this.simulateIceGliding(currentCells, currentPieceSet, trajectory, finalResult);
        }

        return finalResult;
    }

    // --- Sous-méthode sécurisée pour le glissement sur la glace ---
    simulateIceGliding(currentCells, currentPieceSet, trajectory, finalResult) {
        const rows = this.boardMatrix.length;
        const cols = this.boardMatrix[0].length;
        let maxIterations = rows * cols; // Sécurité anti-boucle infinie
        let iterations = 0;

        while (iterations < maxIterations) {
            iterations++;
            const glidingCells = currentCells.map(c => ({ row: c.row + trajectory.deltaR, col: c.col + trajectory.deltaC }));
            let canGlide = true;
            let hazardFound = null;
            let glideMonsters = [];

            for (let cell of glidingCells) {
                if (cell.row < 0 || cell.row >= rows || cell.col < 0 || cell.col >= cols) {
                    canGlide = false;
                    break;
                }
                const destVal = this.boardMatrix[cell.row][cell.col];
                const destType = this.getPieceType(destVal);
                const initDestVal = this.initialBoardMatrix[cell.row][cell.col];
                const initDestType = this.getPieceType(initDestVal);

                if (destType === "gouffre" || initDestType === "gouffre") {
                    hazardFound = { type: "fall_abyss", finalCells: glidingCells };
                    break;
                }

                if (destType === "monstre" || initDestType === "monstre") {
                    glideMonsters.push(cell);
                    continue;
                }

                if (destVal !== 0 && !currentPieceSet.has(cell.row + ',' + cell.col) && !this.canPassThrough(pieceId, destType, initDestType)) {
                    canGlide = false;
                    break;
                }
            }

            if (hazardFound) return hazardFound;
            if (!canGlide) break;

            if (glideMonsters.length > 0) {
                finalResult.finalCells = glidingCells;
                finalResult.hitMonsters.push(...glideMonsters);
                finalResult.type = "monster_bite";
                finalResult.wasGliding = true;
                break;
            }

            currentCells = glidingCells;
            finalResult.finalCells = currentCells;
            finalResult.wasGliding = true;
        }

        return finalResult;
    }

    executeInteraction(pieceId, pieceCells, interaction) {
        this.checkKeyCollision(pieceId, interaction.finalCells); // <-- On passe pieceId ici
        
        if (interaction.type === "blocked") return;
        for (let cell of pieceCells) this.boardMatrix[cell.row][cell.col] = 0;

        switch (interaction.type) {
            case "fall_abyss": this.handleDangerInteraction(pieceId, interaction); break;
            case "monster_bite": this.handleMonsterBite(pieceId, interaction); break;
            case "stone_fill_abyss": this.handleStoneFillAbyss(pieceId, interaction); break;
            case "stone_push": this.handleStonePush(pieceId, interaction); break;
            case "cyclope_fill_abyss":
            case "cyclope_kill_monster": this.handleCyclopeAction(pieceId, interaction); break;
            case "move":
            default: this.handleStandardMove(pieceId, interaction); break;
        }
    }
    
    checkKeyCollision(pieceId, finalCells) {
        if (!this.isPieceKeyHunter(pieceId)) return;
        
        let collected = false;
        const currentAnimToken = this.animationToken;
        const boardEl = document.getElementById(this.getId('board'));

        for (let cell of finalCells) {
            const keyStr = cell.row + ',' + cell.col;
            if (this.keyPositions.has(keyStr)) {
                this.keyPositions.delete(keyStr);
                this.keysCollected++;
                collected = true;

                requestAnimationFrame(() => {
                    if (this.animationToken !== currentAnimToken) return;
                    if (boardEl) {
                        const cellEl = boardEl.querySelector(`[data-row="${cell.row}"][data-col="${cell.col}"]`);
                        if (cellEl) {
                            cellEl.classList.add('ripple-key-found');
                            setTimeout(() => {
                                if (this.animationToken !== currentAnimToken) return;
                                cellEl.classList.remove('ripple-key-found');
                            }, 1200);
                        }
                    }
                });
            }
        }

        if (collected) {
            this.updateKeyUI();
            if (!this.isGameOver) {
                this.checkWinCondition();
            }
        }
    }

    handleDangerInteraction(pieceId, interaction) {
        const currentAnimToken = this.animationToken;

        for (let cell of interaction.finalCells) {
            const initVal = this.initialBoardMatrix[cell.row][cell.col];
            this.boardMatrix[cell.row][cell.col] = (this.getPieceType(initVal) === "gouffre") ? initVal : pieceId;
        }
        this.updateBoardDOM();

        const boardEl = document.getElementById(this.getId('board'));
        if (boardEl) {
            const pieceEl = boardEl.querySelector('[data-piece-id="' + pieceId + '"]');
            if (pieceEl) {
                pieceEl.style.transition = 'transform 0.5s ease-in, opacity 0.5s ease-in';
                pieceEl.style.transform = 'scale(0.2)';
                pieceEl.style.opacity = '0';
            }
            interaction.finalCells.forEach(cell => {
                if (this.getPieceType(this.initialBoardMatrix[cell.row][cell.col]) === "gouffre") {
                    const cellEl = boardEl.querySelector('[data-row="' + cell.row + '"][data-col="' + cell.col + '"]');
                    if (cellEl) cellEl.classList.add('ripple-abyss');
                }
            });
        }

        setTimeout(() => {
            if (this.animationToken !== currentAnimToken) return;
            this.incrementMove();
            this.checkButtonsAndDoors();
            for (let cell of interaction.finalCells) this.boardMatrix[cell.row][cell.col] = this.initialBoardMatrix[cell.row][cell.col];
            this.updateBoardDOM();
        }, 600);
    }

    handleMonsterBite(pieceId, interaction) {
        const monsterSet = new Set(interaction.hitMonsters.map(m => m.row + ',' + m.col));

        for (let cell of interaction.finalCells) {
            const key = cell.row + ',' + cell.col;
            if (monsterSet.has(key)) {
                this.boardMatrix[cell.row][cell.col] = this.initialBoardMatrix[cell.row][cell.col];
            } else {
                this.boardMatrix[cell.row][cell.col] = pieceId;
            }
        }

        this.updateBoardDOM();

        requestAnimationFrame(() => {
            const boardEl = document.getElementById(this.getId('board'));
            if (boardEl) {
                interaction.hitMonsters.forEach(m => {
                    const cellEl = boardEl.querySelector('[data-row="' + m.row + '"][data-col="' + m.col + '"]');
                    if (cellEl) {
                        cellEl.classList.remove('ripple-cyclope');
                        void cellEl.offsetWidth;
                        cellEl.classList.add('ripple-cyclope');
                        setTimeout(() => { cellEl.classList.remove('ripple-cyclope'); }, 1200);
                    }
                });
            }
        });

        if (this.piecesInTarget.has(pieceId)) {
            this.isGameOver = true;
            this.tentativeCount++;
            
//             const loseEvent = new CustomEvent(this.getId('lose'), { 
//                 detail: { moves: this.moveCount, tentative: this.tentativeCount, reason: "target_piece_bitten" } 
//             });
//             this.container.dispatchEvent(loseEvent);
            this.sendEvent('target_piece_bitten');

// a voir si j'envoi de cet evennement est utile, il vient confirmer le precedent             
//             const infoBox = document.getElementById(this.getId('info-box'));
//             if (infoBox) infoBox.textContent = "Perdu ! Une pièce de l'objectif a été touchée par un monstre.";

            return;
        }

        this.incrementMove();
        this.checkButtonsAndDoors();
        if (!this.isGameOver) this.checkWinCondition();
    }

    handleStandardMove(pieceId, interaction) {
        for (let cell of interaction.finalCells) this.boardMatrix[cell.row][cell.col] = pieceId;

        this.incrementMove();
        this.checkButtonsAndDoors();
        if (!this.isGameOver) this.checkWinCondition();
    }

    handleStoneFillAbyss(pieceId, interaction) {
        const currentAnimToken = this.animationToken;

        this.boardMatrix[interaction.stoneOldPos.row][interaction.stoneOldPos.col] = 0;
        this.boardMatrix[interaction.abyss.row][interaction.abyss.col] = interaction.stoneId;
        for (let cell of interaction.finalCells) this.boardMatrix[cell.row][cell.col] = pieceId;

        this.updateBoardDOM();

        requestAnimationFrame(() => {
            const boardEl = document.getElementById(this.getId('board'));
            if (boardEl) {
                const targetEl = boardEl.querySelector('[data-row="' + interaction.abyss.row + '"][data-col="' + interaction.abyss.col + '"]');
                if (targetEl) {
                    targetEl.classList.add('ripple-stone-fill');
                    setTimeout(() => {
                        if (this.animationToken !== currentAnimToken) return;
                        targetEl.classList.remove('ripple-stone-fill');
                        this.boardMatrix[interaction.abyss.row][interaction.abyss.col] = 0;
                        this.updateBoardDOM();
                    }, 1200);
                }
            }
        });

        this.incrementMove();
        this.checkButtonsAndDoors();
        if (!this.isGameOver) this.checkWinCondition();
    }

    handleStonePush(pieceId, interaction) {
        let stoneCells = [];
        for (let r = 0; r < this.boardMatrix.length; r++) {
            for (let c = 0; c < this.boardMatrix[0].length; c++) {
                if (this.boardMatrix[r][c] === interaction.stone.id) stoneCells.push({ row: r, col: c });
            }
        }
        stoneCells.forEach(sc => { this.boardMatrix[sc.row][sc.col] = 0; });
        stoneCells.forEach(sc => { this.boardMatrix[sc.row + interaction.deltaR][sc.col + interaction.deltaC] = interaction.stone.id; });

        for (let cell of interaction.finalCells) this.boardMatrix[cell.row][cell.col] = pieceId;

        this.incrementMove();
        this.checkButtonsAndDoors();
        if (!this.isGameOver) this.checkWinCondition();
    }

    handleCyclopeAction(pieceId, interaction) {
        const targetCoord = (interaction.type === "cyclope_fill_abyss") ? interaction.abyss : interaction.monster;

        this.boardMatrix[targetCoord.row][targetCoord.col] = 0;
        for (let cell of interaction.finalCells) this.boardMatrix[cell.row][cell.col] = pieceId;

        this.updateBoardDOM();

        requestAnimationFrame(() => {
            const boardEl = document.getElementById(this.getId('board'));
            if (boardEl) {
                const targetEl = boardEl.querySelector('[data-row="' + targetCoord.row + '"][data-col="' + targetCoord.col + '"]');
                if (targetEl) {
                    targetEl.classList.add('ripple-cyclope');
                    setTimeout(() => { targetEl.classList.remove('ripple-cyclope'); }, 1200);
                }
            }
        });

        this.incrementMove();
        this.checkButtonsAndDoors();
        if (!this.isGameOver) this.checkWinCondition();
    }

    incrementMove() {
        this.moveCount++;
        this.updateScore();
        
        //estce que cet evenement est utile ?
        const event = new CustomEvent(this.getId('move'), { detail: { moves: this.moveCount, tentative: this.tentativeCount } });
        this.container.dispatchEvent(event);

        if (this.maxCoups > 0 && this.moveCount >= this.maxCoups) {
            this.isGameOver = true;
            this.tentativeCount++;
//             const loseEvent = new CustomEvent(this.getId('lose'), { detail: { moves: this.moveCount, tentative: this.tentativeCount, reason: "max_moves_reached" } });
//             this.container.dispatchEvent(loseEvent);
            this.sendEvent('max_moves_reached')
        }
    }

    updateScore() {
        const movesEl = document.getElementById(this.getId('moves'));
        if (movesEl) movesEl.textContent = this.moveCount;
    }

    checkWinCondition() {
        if (this.isGameOver || this.isMaxTentativesReached || !this.targetMatrix) return;
        const rows = this.targetMatrix.length;
        const cols = this.targetMatrix[0].length;
        let won = true;

        const targetPieceIds = this.getTargetPieceIds();
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const pieceId = this.boardMatrix[r][c];
                if (targetPieceIds.has(pieceId) && pieceId !== this.targetMatrix[r][c]) {
                    won = false;
                    break;
                }
            }
            if (!won) break;
        }

        const allKeysCollected = (this.totalKeys === 0 || this.keysCollected >= this.totalKeys);
        if(!allKeysCollected) {won = false};


        if (won) {
            this.isGameOver = true;
            //alert(`dispatchEvent : ${this.getId('win')}`)
            
//             const event = new CustomEvent(this.getId('gameEvents'), { detail: { game:'win', moves: this.moveCount, tentatives: this.tentativeCount, keysFound:this.keysCollected } });
//             this.container.dispatchEvent(event);
            this.sendEvent('win');
        }
    }

    /* **********************************
    * win :
    * lose :
    * targetBitten :
    * *********************************** */
    sendEvent(codeEvent){
        const event = new CustomEvent(this.getId('gameEvents'), { detail: { action: codeEvent, moves: this.moveCount, tentatives: this.tentativeCount, keysFound:this.keysCollected } });
        this.container.dispatchEvent(event);
    }
    
    
    initKeys() {
        this.keyPositions.clear();
        this.totalKeys = 0;
        this.keysCollected = 0; 
        this.targetReached = false;

        const rows = this.initialBoardMatrix.length;
        const cols = this.initialBoardMatrix[0].length;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const val = this.initialBoardMatrix[r][c];
                const pType = this.getPieceType(val);
                if (pType === 'cle') {
                    this.keyPositions.add(r + ',' + c);
                    this.totalKeys++;
                }
            }
        }
        if(this.totalKeys === 0){
            document.getElementById(this.getId('key-counter-container')).style.display = 'none';
        }
        this.updateKeyUI();
    }

    updateKeyUI() {
        const collectedEl = document.getElementById(this.getId('keysCollected'));
        const totalEl = document.getElementById(this.getId('totalKeys'));
        
        if (collectedEl && totalEl) {
            collectedEl.textContent = this.keysCollected;
            totalEl.textContent = this.totalKeys;
        }
    }
}