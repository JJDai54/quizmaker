/* --- Classe JavaScript d'Administration / Éditeur du Jeu de l'Âne Rouge --- */
class AneRougeAdmin {
    
    constructor(defiConfig = null, options = {}, language) {
        this.language = language;
//alert('===>' + this.language.CLICK_TO_DEFINE_TARGET);    
        this.prefix = options.prefix || "";
        this.minRows = 3;
        this.maxRow = 16;
        this.minCols = 3;
        this.maxCols = 16;
                
        // Dimensions et configuration par défaut de secours
        this.rows = 5;
        this.cols = 4;
        this.maxPieces = 20;
        this.defaultWidth = 600;
        this.defaultBoardWidth = 400;

        this.currentMatrix = [
            [2, 1, 1, 9],
            [2, 1, 1, 9],
            [3, 8, 8, 7],
            [3, 5, 10, 7],
            [4, 0, 0, 6]
        ];

        this.targetMatrix = [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 1, 1, 0],
            [0, 1, 1, 0]
        ];

        this.piecesCustomConfig = {};
        this.originalShowGrid = true;
        this.originalTargetCellColor = 'rgba(52, 152, 219, 0.15)';
        this.originalWidth = 600;
        this.originalBoardWidth = 400;
        
        this.editingMode = 'init'; // 'init' ou 'target'
        this.selectedValue = 0;
        this.currentEditingPieceId = null;

        // Initialisation des références DOM AVANT de charger la configuration
        this.initDOMReferences();
        this.initEvents();

        // Charger la configuration passée en paramètre (si elle existe)
        if (defiConfig) {
            this.loadConfig(defiConfig);
        } else {
            this.backupOriginals();
        }

        this.updateModeButtons();
        this.renderPalette();
        this.renderAdminBoard();
    }

    /* ****************************************
    *
    * ***************************************** */
    // Méthode pour charger un objet defiConfig externe
    loadConfig(config) {
        if (!config || !config.matriceInitiale) return;

        if (this.levelTitleInput) this.levelTitleInput.value = config.titre || this.language.TARGET_LOADED;
        
        this.defaultWidth = config.contenaireWidth || config.width || 600;
        this.defaultBoardWidth = config.boardWidth || 400;
        this.originalWidth = this.defaultWidth;
        this.originalBoardWidth = this.defaultBoardWidth;

        if (this.inputWidth) this.inputWidth.value = this.defaultWidth;
        if (this.inputBoardWidth) this.inputBoardWidth.value = this.defaultBoardWidth;

        if (this.adminShowGrid) {
            this.adminShowGrid.checked = (config.showGrid !== undefined) ? config.showGrid : true;
        }

        if (config.targetCellColor) {
            if (this.targetCellColorText) this.targetCellColorText.value = config.targetCellColor;
            if (this.targetCellColorPicker) {
                this.targetCellColorPicker.value = this.colorToHex(config.targetCellColor);
            }
            this.originalTargetCellColor = config.targetCellColor;
        }

        this.currentMatrix = config.matriceInitiale.map(row => [...row]);
        this.targetMatrix = config.matriceObjectif 
            ? config.matriceObjectif.map(row => [...row]) 
            : Array.from({length: this.currentMatrix.length}, () => Array(this.currentMatrix[0].length).fill(0));

        this.rows = this.currentMatrix.length;
        this.cols = this.currentMatrix[0].length;

        if (this.inputRows) this.inputRows.value = this.rows;
        if (this.inputCols) this.inputCols.value = this.cols;

        this.piecesCustomConfig = {};
        let maxIdFromPieces = 0;
        if (config.pieces) {
            for (let id in config.pieces) {
                const numericId = parseInt(id, 10);
                if (numericId > maxIdFromPieces) maxIdFromPieces = numericId;
                
                let pType = config.pieces[id].typeDePiece;
                if (!pType) {
                    pType = config.pieces[id].isFixed ? "mur" : "pieceMobile";
                }

                let cleanTitle = config.pieces[id].title || `Pièce ${numericId}`;

                let isFixedVal = config.pieces[id].isFixed;
                if (isFixedVal === undefined && typeof piecesConfig !== 'undefined' && piecesConfig[pType]) {
                    isFixedVal = piecesConfig[pType].isFixed;
                }

                this.piecesCustomConfig[id] = { 
                    numero: config.pieces[id].numero || numericId,
                    fill: config.pieces[id].fill,
                    title: cleanTitle,
                    typeDePiece: pType,
                    isFixed: isFixedVal,
                    keyHunter: config.pieces[id].keyHunter || false,
                    targetPieceId: config.pieces[id].targetPieceId || null
                };
            }
        }

        let maxIdFromMatrix = 0;
        this.currentMatrix.forEach(row => row.forEach(val => { if (val > maxIdFromMatrix) maxIdFromMatrix = val; }));

        const currentInputMax = this.inputMaxPieces ? parseInt(this.inputMaxPieces.value, 10) || 20 : 20;
        this.maxPieces = Math.max(currentInputMax, maxIdFromMatrix, maxIdFromPieces);
        if (this.inputMaxPieces) this.inputMaxPieces.value = this.maxPieces;

        this.originalShowGrid = (config.showGrid !== undefined) ? config.showGrid : true;

        this.backupOriginals();
        this.renderPalette();
        this.renderAdminBoard();
    }

    /* ****************************************
    *
    * ***************************************** */
    backupOriginals() {
        this.originalCurrentMatrix = this.currentMatrix.map(row => [...row]);
        this.originalTargetMatrix = this.targetMatrix.map(row => [...row]);
        this.originalPiecesConfig = JSON.parse(JSON.stringify(this.piecesCustomConfig));
    }

    /* ****************************************
    *
    * ***************************************** */
    initDOMReferences() {
        this.levelTitleInput = document.getElementById('levelTitle');
        this.inputRows = document.getElementById('inputRows');
        this.inputCols = document.getElementById('inputCols');
        this.inputMaxPieces = document.getElementById('inputMaxPieces');
        this.adminShowGrid = document.getElementById('adminShowGrid');
        this.inputWidth = document.getElementById('inputWidth');
        this.inputBoardWidth = document.getElementById('inputBoardWidth');
        
        this.targetCellColorPicker = document.getElementById('targetCellColorPicker');
        this.targetCellColorText = document.getElementById('targetCellColorText');
        
        this.modeInitBtn = document.getElementById('modeInitBtn');
        this.modeTargetBtn = document.getElementById('modeTargetBtn');
        this.modeInstruction = document.getElementById('modeInstruction');
        
        this.paletteEl = document.getElementById('palette');
        this.adminBoardEl = document.getElementById('adminBoard');
        
        this.resizeBtn = document.getElementById('resizeBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.resetOriginalBtn = document.getElementById('resetOriginalBtn');
        
        this.generateBtn = document.getElementById('generateBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.outputCode = document.getElementById('outputCode');

        this.pieceConfigModal = document.getElementById('pieceConfigModal');
        this.pieceConfigForm = document.getElementById('pieceConfigForm');
        this.modalPieceId = document.getElementById('modalPieceId');
        this.modalPieceTitle = document.getElementById('modalPieceTitle');
        this.modalClearTitleBtn = document.getElementById('modalClearTitleBtn');
        this.modalPieceColor = document.getElementById('modalPieceColor');
        this.modalPieceColorText = document.getElementById('modalPieceColorText');
        this.modalPieceType = document.getElementById('modalPieceType');
        this.modalPieceIsFixed = document.getElementById('modalPieceIsFixed'); 
        this.modalPieceKeyHunter = document.getElementById('modalPieceKeyHunter'); // Référence ajoutée
        this.modalTargetIdGroup = document.getElementById('modalTargetIdGroup');
        this.modalTargetPieceId = document.getElementById('modalTargetPieceId');
        this.modalCancelBtn = document.getElementById('modalCancelBtn');
        this.modalSaveBtn = document.getElementById('modalSaveBtn');
    }

    
    /* ****************************************
    *
    * ***************************************** */
    initEvents() {
        if (this.targetCellColorPicker && this.targetCellColorText) {
            this.targetCellColorPicker.value = this.colorToHex(this.targetCellColorText.value);
            
            this.targetCellColorPicker.addEventListener('input', (e) => {
                this.targetCellColorText.value = e.target.value;
            });

            this.targetCellColorText.addEventListener('input', (e) => {
                const val = e.target.value.trim();
                if (val.startsWith('#') && (val.length === 4 || val.length === 7)) {
                    this.targetCellColorPicker.value = this.colorToHex(val);
                }
            });
        }

        if (this.modeInitBtn) {
            this.modeInitBtn.addEventListener('click', () => {
                this.editingMode = 'init';
                if (this.modeInstruction) this.modeInstruction.textContent = this.language.CLICK_TO_PLACE_PIECE;
                this.updateModeButtons();
                this.renderAdminBoard();
            });
        }

        if (this.modeTargetBtn) {
            this.modeTargetBtn.addEventListener('click', () => {
                this.editingMode = 'target';
                if (this.modeInstruction) this.modeInstruction.textContent = this.language.CLICK_TO_DEFINE_TARGET;
                this.updateModeButtons();
                this.renderAdminBoard();
            });
        }

        if (this.resizeBtn) {
            this.resizeBtn.addEventListener('click', () => {
                const newRows = parseInt(this.inputRows.value, 10);
                const newCols = parseInt(this.inputCols.value, 10);
                const newMaxPieces = parseInt(this.inputMaxPieces.value, 10);

                if (isNaN(newRows) || newRows < this.minRows || newRows > this.maxRow || isNaN(newCols) || newCols < this.minCols || newCols > this.maxCols) {
                    alert(this.lang.INVALID_SIZE);
                    return;
                }

                if (!isNaN(newMaxPieces) && newMaxPieces >= 1 && newMaxPieces <= 50) {
                    this.maxPieces = newMaxPieces;
                }

                this.rows = newRows;
                this.cols = newCols;
                let newMatrix = [], newTargetMatrix = [];
                for (let r = 0; r < this.rows; r++) {
                    let nr = [], ntr = [];
                    for (let c = 0; c < this.cols; c++) {
                        nr.push(this.currentMatrix[r]?.[c] ?? 0);
                        ntr.push(this.targetMatrix[r]?.[c] ?? 0);
                    }
                    newMatrix.push(nr);
                    newTargetMatrix.push(ntr);
                }
                this.currentMatrix = newMatrix;
                this.targetMatrix = newTargetMatrix;

                this.renderPalette();
                this.renderAdminBoard();
            });
        }

        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', () => {
                if (this.editingMode === 'init') {
                    this.currentMatrix = Array.from({ length: this.rows }, () => Array(this.cols).fill(0));
                } else {
                    this.targetMatrix = Array.from({ length: this.rows }, () => Array(this.cols).fill(0));
                }
                this.renderAdminBoard();
            });
        }

        if (this.resetOriginalBtn) {
            this.resetOriginalBtn.addEventListener('click', () => {
                this.currentMatrix = this.originalCurrentMatrix.map(row => [...row]);
                this.targetMatrix = this.originalTargetMatrix.map(row => [...row]);
                this.piecesCustomConfig = JSON.parse(JSON.stringify(this.originalPiecesConfig));
                
                if (this.targetCellColorText) this.targetCellColorText.value = this.originalTargetCellColor;
                if (this.targetCellColorPicker) {
                    this.targetCellColorPicker.value = this.colorToHex(this.originalTargetCellColor);
                }
                if (this.inputWidth) this.inputWidth.value = this.originalWidth;
                if (this.inputBoardWidth) this.inputBoardWidth.value = this.originalBoardWidth;
                if (this.inputMaxPieces) {
                    let maxFound = 20;
                    this.originalCurrentMatrix.forEach(row => row.forEach(val => { if (val > maxFound) maxFound = val; }));
                    this.maxPieces = maxFound;
                    this.inputMaxPieces.value = this.maxPieces;
                }

                this.renderPalette();
                this.renderAdminBoard();
            });
        }

        if (this.modalPieceType) {
            this.modalPieceType.addEventListener('change', (e) => {
                const selectedType = e.target.value;
                if (this.modalTargetIdGroup) {
                    this.modalTargetIdGroup.style.display = (selectedType === 'bouton') ? 'block' : 'none';
                }
                if (this.modalPieceIsFixed && typeof piecesConfig !== 'undefined' && piecesConfig[selectedType]) {
                    this.modalPieceIsFixed.checked = piecesConfig[selectedType].isFixed;
                }
            });
        }

        if (this.modalPieceColor) {
            this.modalPieceColor.addEventListener('input', (e) => {
                if (this.modalPieceColorText) this.modalPieceColorText.value = e.target.value;
            });
        }

        if (this.modalClearTitleBtn) {
            this.modalClearTitleBtn.addEventListener('click', () => {
                if (this.modalPieceTitle) this.modalPieceTitle.value = '';
            });
        }

        if (this.modalCancelBtn) {
            this.modalCancelBtn.addEventListener('click', () => {
                if (this.pieceConfigModal) this.pieceConfigModal.close();
            });
        }

        // --- Bouton Enregistrer de la modale ---
        if (this.modalSaveBtn) {
            this.modalSaveBtn.addEventListener('click', (e) => {
                e.preventDefault(); 
                e.stopPropagation(); 
                
                if (this.currentEditingPieceId === null) return;

                const id = this.currentEditingPieceId;
                const cleanTitle = this.modalPieceTitle.value.trim();
                const colorInput = this.modalPieceColorText.value.trim();
                const typeInput = this.modalPieceType.value;
                const isFixedVal = this.modalPieceIsFixed ? this.modalPieceIsFixed.checked : false;
                const keyHunterVal = this.modalPieceKeyHunter ? this.modalPieceKeyHunter.checked : false;
                
                const targetPieceIdVal = (typeInput === 'bouton' && this.modalTargetPieceId && this.modalTargetPieceId.value) ? parseInt(this.modalTargetPieceId.value, 10) : null;

                if (!this.piecesCustomConfig[id]) this.piecesCustomConfig[id] = { numero: id };
                this.piecesCustomConfig[id].numero = id;
                this.piecesCustomConfig[id].fill = colorInput || this.getCellColor(id);
                this.piecesCustomConfig[id].title = cleanTitle; 
                this.piecesCustomConfig[id].typeDePiece = typeInput;
                this.piecesCustomConfig[id].isFixed = isFixedVal;
                this.piecesCustomConfig[id].keyHunter = keyHunterVal;
                this.piecesCustomConfig[id].targetPieceId = targetPieceIdVal;

                if (this.pieceConfigModal) {
                    this.pieceConfigModal.close();
                }

                this.renderPalette();
                this.renderAdminBoard();
            });
        }
        
        // --- Bouton Générer ---
        if (this.generateBtn) {;
            this.generateBtn.addEventListener('click', () => {
                const title = this.levelTitleInput ? this.levelTitleInput.value : this.language.LEVEL;
                const showGridVal = this.adminShowGrid?.checked ?? true;
                const targetCellColorVal = this.targetCellColorText ? this.targetCellColorText.value.trim() : 'rgba(52, 152, 219, 0.15)';
                const contenaireWidthVal = parseInt(this.inputWidth?.value, 10) || 600;
                const boardWidthVal = parseInt(this.inputBoardWidth?.value, 10) || 400;
                
                let foundPieces = new Set();
                this.currentMatrix.forEach(row => row.forEach(val => { if (val > 0) foundPieces.add(val); }));

                let piecesConfigCode = "    pieces: {\n";
                Array.from(foundPieces).sort((a, b) => a - b).forEach(id => {
                    const color = this.piecesCustomConfig[id]?.fill || this.getCellColor(id);
                    const pieceTitle = this.getPieceTitle(id);
                    const pieceType = this.getPieceType(id);
                    const isFixedVal = this.isPieceFixed(id);
                    const keyHunterVal = this.piecesCustomConfig[id]?.keyHunter || false;
                    const targetId = this.getPieceTargetId(id);
                    
                    let targetLine = (pieceType === 'bouton' && targetId) ? ` targetPieceId: ${targetId}, ` : '';
                    let keyHunterLine = keyHunterVal ? ` keyHunter: true,` : ' keyHunter: false,';
                    
                    piecesConfigCode += `        ${id}: { numero: ${id}, fill: '${color}', title: "${pieceTitle}", typeDePiece: "${pieceType}", isFixed: ${isFixedVal},${keyHunterLine}${targetLine} },\n`;
                });
                piecesConfigCode += "    }";

                let matrixStr = "    matriceInitiale: [\n" + this.currentMatrix.map(row => `        [${row.join(', ')}]`).join(",\n") + "\n    ]";
                let targetStr = "    matriceObjectif: [\n" + this.targetMatrix.map(row => `        [${row.join(', ')}]`).join(",\n") + "\n    ]";


                //----------------------------------------------------------
                //ajout des constantes de langues
                const entries = Object.keys(this.language)
                  .map((key) => `'${key}':'${this.language[key]}'`)
                  .join(',');
                const language = `\n\n//constante de langue :\nlet language = {${entries}}\n`;
                //----------------------------------------------------------


                const finalCode = `export const defiConfig = {\n    titre: "${title}",\n`
                + `    contenaireWidth: ${contenaireWidthVal},\n`
                + `    boardWidth: ${boardWidthVal},\n`
                + `    showGrid: ${showGridVal},\n`
                + `    targetCellColor: "${targetCellColorVal}",\n\n`
                + `${matrixStr},\n\n${targetStr},\n\n`
                + `${piecesConfigCode}\n${language};};`;
                
                if (this.outputCode) {
                    this.outputCode.value = finalCode;
                    if (this.copyBtn) this.copyBtn.click();
                }

                if (typeof propositionId !== 'undefined' && document.getElementById(propositionId)) {
                    document.getElementById(propositionId).value = title;
                }
                if (typeof bufferId !== 'undefined' && document.getElementById(bufferId)) {
                    document.getElementById(bufferId).value = JSON.stringify(this.generateConfigJson());
                }
            }); 
        }

        // --- Bouton Copier ---
        if (this.copyBtn) {
            this.copyBtn.addEventListener('click', () => {
                if (!this.outputCode || !this.outputCode.value.trim()) return;
                navigator.clipboard.writeText(this.outputCode.value).then(() => {
                    const orig = this.copyBtn.textContent;
                    this.copyBtn.textContent = "Copié !";
                    setTimeout(() => this.copyBtn.textContent = orig, 2000);
                });
            });
        }
    }

    
    /* ****************************************
    *
    * ***************************************** */
    generateConfigJson() {
        const title = this.levelTitleInput ? this.levelTitleInput.value : this.language.LEVEL;
        const showGridVal = this.adminShowGrid?.checked ?? true;
        const targetCellColorVal = this.targetCellColorText ? this.targetCellColorText.value.trim() : 'rgba(52, 152, 219, 0.15)';
        const contenaireWidthVal = parseInt(this.inputWidth?.value, 10) || 600;
        const boardWidthVal = parseInt(this.inputBoardWidth?.value, 10) || 400;
        
        let foundPieces = new Set();
        this.currentMatrix.forEach(row => row.forEach(val => { if (val > 0) foundPieces.add(val); }));

        let piecesObj = {};
        Array.from(foundPieces).sort((a, b) => a - b).forEach(id => {
            const color = this.piecesCustomConfig[id]?.fill || this.getCellColor(id);
            const pieceTitle = this.getPieceTitle(id);
            const pieceType = this.getPieceType(id);
            const isFixedVal = this.isPieceFixed(id);
            const keyHunterVal = this.piecesCustomConfig[id]?.keyHunter || false;
            const targetId = this.getPieceTargetId(id);
            
            piecesObj[id] = {
                numero: id,
                fill: color,
                title: pieceTitle,
                typeDePiece: pieceType,
                isFixed: isFixedVal,
                keyHunter: keyHunterVal
            };

            if (pieceType === 'bouton' && targetId !== null) {
                piecesObj[id].targetPieceId = targetId;
            }
        });

                //----------------------------------------------------------
                //ajout des constantes de langues
                const entries = Object.keys(this.language)
                  .map((key) => `'${key}':\${this.language.${key}}`)
                  .join(',');
                const language = `\n\n//constante de langue :\nlet language = {${entries}}\n`;
                //----------------------------------------------------------

        const defiConfigJson = {
            titre: title,
            contenaireWidth: contenaireWidthVal,
            boardWidth: boardWidthVal,
            showGrid: showGridVal,
            targetCellColor: targetCellColorVal,
            matriceInitiale: this.currentMatrix.map(row => [...row]),
            matriceObjectif: this.targetMatrix.map(row => [...row]),
            pieces: piecesObj,
            language:this.language
        };

        return defiConfigJson;
    }
    
    
    /* ****************************************
    *
    * ***************************************** */
    updateModeButtons() {
        if (!this.modeInitBtn || !this.modeTargetBtn) return;
        this.modeInitBtn.className = "btn-mode" + (this.editingMode === 'init' ? " active-init" : "");
        this.modeTargetBtn.className = "btn-mode" + (this.editingMode === 'target' ? " active-target" : "");
    }

    
    /* ****************************************
    *
    * ***************************************** */
    getCellColor(val) {
        if (val === 0) return '#ffffff';
        if (this.piecesCustomConfig[val] && this.piecesCustomConfig[val].fill) {
            return this.piecesCustomConfig[val].fill;
        }
        if (val === 1) return '#e74c3c'; //c'est l'ane rouge
        return this.readableColorFromId(val);
    }

    
    /* ****************************************
    *
    * ***************************************** */
    getPieceTitle(id) {
        if (this.piecesCustomConfig[id] && this.piecesCustomConfig[id].title !== undefined) return this.piecesCustomConfig[id].title;
        return id === 1 ? "Âne rouge" : `Pièce ${id}`;
    }

    
    /* ****************************************
    *
    * ***************************************** */
    getPieceType(id) {
        if (this.piecesCustomConfig[id] && this.piecesCustomConfig[id].typeDePiece) return this.piecesCustomConfig[id].typeDePiece;
        return "pieceMobile";
    }

    
    /* ****************************************
    *
    * ***************************************** */
    isPieceFixed(id) {
        if (this.piecesCustomConfig[id] && this.piecesCustomConfig[id].isFixed !== undefined) {
            return this.piecesCustomConfig[id].isFixed;
        }
        const pType = this.getPieceType(id);
        if (typeof piecesConfig !== 'undefined' && piecesConfig[pType] && piecesConfig[pType].isFixed !== undefined) {
            return piecesConfig[pType].isFixed;
        }
        return id !== 1;
    }

    
    /* ****************************************
    *
    * ***************************************** */
    getPieceTargetId(id) {
        if (this.piecesCustomConfig[id] && this.piecesCustomConfig[id].targetPieceId !== undefined) {
            return this.piecesCustomConfig[id].targetPieceId;
        }
        return null;
    }

    
    /* ****************************************
    *
    * ***************************************** */
    renderPalette() {
        if (!this.paletteEl) return;
        this.paletteEl.innerHTML = '';

        const emptyBtn = document.createElement('button');
        emptyBtn.setAttribute('type', 'button');
        emptyBtn.className = `palette-btn ${this.selectedValue === 0 ? 'active' : ''}`;
        emptyBtn.dataset.val = 0;
        emptyBtn.style.backgroundColor = '#7f8c8d';
        emptyBtn.textContent = 'Vide (0)';
        emptyBtn.addEventListener('click', () => this.selectPaletteValue(0));
        this.paletteEl.appendChild(emptyBtn);

        for (let i = 1; i <= this.maxPieces; i++) {
            const btn = document.createElement('button');
            btn.setAttribute('type', 'button');
            btn.className = `palette-btn ${this.selectedValue === i ? 'active' : ''}`;
            btn.dataset.val = i;
            btn.style.backgroundColor = this.getCellColor(i);
            
const currentTitle = this.getPieceTitle(i);
const pType = this.getPieceType(i);
const targetId = this.getPieceTargetId(i);
const keyHunter = this.piecesCustomConfig[i]?.keyHunter || false; // Récupération de keyHunter

let typeTag = typeof getEmoji === 'function' ? getEmoji(pType, keyHunter) : '😎';

            let linkTag = (pType === 'bouton' && targetId) ? ` (Porte #${targetId})` : '';
            
            const titlePart = currentTitle !== "" ? `: ${currentTitle}` : "";
            btn.textContent = `${i}${titlePart}${typeTag}${linkTag}`.trim();
            btn.title = this.language.DBL_CLICK_TO_CONFIG;
            
            btn.addEventListener('click', () => this.selectPaletteValue(i));
            btn.addEventListener('dblclick', (e) => { e.preventDefault(); this.openPieceConfigModal(i); });
            this.paletteEl.appendChild(btn);
        }
    }

    
    /* ****************************************
    *
    * ***************************************** */
    openPieceConfigModal(id) {
        this.currentEditingPieceId = id;
        if (!this.pieceConfigModal) return;

        if (this.modalPieceId) this.modalPieceId.textContent = id;
        if (this.modalPieceTitle) this.modalPieceTitle.value = this.getPieceTitle(id);
        
        const colorHex = this.getCellColor(id).startsWith('#') ? this.getCellColor(id) : '#3498db';
        if (this.modalPieceColor) this.modalPieceColor.value = colorHex;
        if (this.modalPieceColorText) this.modalPieceColorText.value = this.getCellColor(id);
        
        const pType = this.getPieceType(id);
        if (this.modalPieceType) this.modalPieceType.value = pType;

        if (this.modalPieceIsFixed) {
            this.modalPieceIsFixed.checked = this.isPieceFixed(id);
        }

        if (this.modalPieceKeyHunter) {
            this.modalPieceKeyHunter.checked = this.piecesCustomConfig[id]?.keyHunter || false;
        }

        if (this.modalTargetIdGroup && this.modalTargetPieceId) {
            if (pType === 'bouton') {
                this.modalTargetIdGroup.style.display = 'block';
                this.modalTargetPieceId.value = this.getPieceTargetId(id) || '';
            } else {
                this.modalTargetIdGroup.style.display = 'none';
                this.modalTargetPieceId.value = '';
            }
        }

        this.pieceConfigModal.showModal();
    }

    
    /* ****************************************
    *
    * ***************************************** */
    selectPaletteValue(val) {
        this.selectedValue = val;
        if (!this.paletteEl) return;
        this.paletteEl.querySelectorAll('.palette-btn').forEach(b => {
            if (parseInt(b.dataset.val, 10) === val) b.classList.add('active');
            else b.classList.remove('active');
        });
    }
    
    /* ****************************************
    *
    * ***************************************** */
    renderAdminBoard() {
        if (!this.adminBoardEl) return;
        this.adminBoardEl.style.gridTemplateRows = `repeat(${this.rows}, 1fr)`;
        this.adminBoardEl.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
        this.adminBoardEl.innerHTML = '';

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'admin-cell';
                const activeMat = this.editingMode === 'init' ? this.currentMatrix : this.targetMatrix;
                const val = activeMat[r][c];
                
                //let displayText = val === 0 ? '' : val;
const pType = this.getPieceType(val);
const keyHunter = val > 0 ? (this.piecesCustomConfig[val]?.keyHunter || false) : false; // Récupération de keyHunter

let displayText = val === 0 ? '' : val;
if (val > 0) {
    displayText += (typeof getEmoji === 'function' ? getEmoji(pType, keyHunter) : '😎');
}                cell.textContent = displayText;
                cell.style.backgroundColor = this.getCellColor(val);
                cell.style.color = val !== 0 ? '#fff' : '#333';

                cell.addEventListener('click', () => {
                    if (this.editingMode === 'init') this.currentMatrix[r][c] = this.selectedValue;
                    else this.targetMatrix[r][c] = this.selectedValue;
                    this.renderAdminBoard();
                });

                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    if (this.editingMode === 'init') this.currentMatrix[r][c] = 0;
                    else this.targetMatrix[r][c] = 0;
                    this.renderAdminBoard();
                });

                this.adminBoardEl.appendChild(cell);
            }
        }
    }
        
    /* ****************************
    * Converti une couleur en hexa
    * fonction a supprimer et à replacer par readableColorFromId
    * a faire avec precaution
    * ***************************** */
    colorToHex(color) {
        if (!color) return '#3498db';
        if (color.startsWith('#')) {
            return color.length >= 7 ? color.substring(0, 7) : color;
        }
        const match = color.match(/\d+/g);
        if (match && match.length >= 3) {
            const r = parseInt(match[0], 10).toString(16).padStart(2, '0');
            const g = parseInt(match[1], 10).toString(16).padStart(2, '0');
            const b = parseInt(match[2], 10).toString(16).padStart(2, '0');
            return `#${r}${g}${b}`;
        }
        return '#3498db';
    }

    /* ****************************
    * Converti une couleur hsl en hexa 
    * ***************************** */

    hslToHex(h, s, l) {
        s /= 100;
        l /= 100;

        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
        const m = l - c / 2;

        let rPrime = 0;
        let gPrime = 0;
        let bPrime = 0;

        if (h < 60) {
            rPrime = c; gPrime = x;
        } else if (h < 120) {
            rPrime = x; gPrime = c;
        } else if (h < 180) {
            gPrime = c; bPrime = x;
        } else if (h < 240) {
            gPrime = x; bPrime = c;
        } else if (h < 300) {
            rPrime = x; bPrime = c;
        } else {
            rPrime = c; bPrime = x;
        }

        const toHex = (v) =>
            Math.round((v + m) * 255)
                .toString(16)
                .padStart(2, '0');

        return `#${toHex(rPrime)}${toHex(gPrime)}${toHex(bPrime)}`;
    }

    /* ****************************
    * renvoie une couleur aléatoire en hexa 
    * en fonction d'un id compris entre 1 et 50
    * la couleur est d'abord calculée en hsl avec la fonction hslToHex
    * ***************************** */
    readableColorFromId(id) {
        const n = Number.isInteger(id) ? id : 1;

        // Nombre d'or (angle ~137.508°) pour espacer au maximum les teintes
        // même pour deux entiers consécutifs comme 1 et 2
        const hue = (((n - 1) * 137.508) % 360 + 360) % 360;

        // Légère variation de saturation et luminosité pour enrichir la palette
        // tout en restant dans une zone confortable (ni trop terne, ni trop claire/sombre)
        const saturation = 65 + ((Math.abs(n) * 13) % 20); // 65% à 84%
        const lightness = 46 + ((Math.abs(n) * 7) % 14);   // 46% à 59%

        return this.hslToHex(hue, saturation, lightness);
    }  
    
    
    
    /* *********************************************************** */
    /* fonction inutilisées pour l'instant, a voir si mise en oeuvre */
    /* *********************************************************** */
    getTextColorForHex(hex) {
        const clean = hex.replace('#', '');
        if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
            return '#ffffff';
        }

        const toLinear = (channelHex) => {
            const c = parseInt(channelHex, 16) / 255;
            return c <= 0.03928
                ? c / 12.92
                : Math.pow((c + 0.055) / 1.055, 2.4);
        };

        const r = toLinear(clean.slice(0, 2));
        const g = toLinear(clean.slice(2, 4));
        const b = toLinear(clean.slice(4, 6));

        // Luminance relative (0 = très sombre, 1 = très clair)
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

        // Seuil pratique autour de 0.179 (racine carrée de 1.05 * 0.05 - 0.05)
        return luminance > 0.179 ? '#111111' : '#ffffff';
    } 
    
    /* ****************************
    * renvoie une couleur de fond aléatoire en hexa et une couleur de font adaptées
    * //Exemple d'utilisation
    *  const theme = getBadgeTheme(12);
    * //{ backgroundColor: '#...', textColor: '#ffffff' } (ou '#111111')
    * 
    * ***************************** */
    getBadgeTheme(id) {
        const backgroundColor = readableColorFromId(id);
        const textColor = getTextColorForHex(backgroundColor);

        return {
            backgroundColor,
            textColor
        };
    }


    /* ****************************
    * renvoie une couleur aléatoire en hexa 
    * ***************************** */
    randomHexColor() {
        const hex = Math.floor(Math.random() * 0x1000000)
            .toString(16)
            .padStart(6, '0');
        return `#${hex}`;
    } 


    /* ****************************
    * renvoie une couleur aléatoire en hexa 
    * en fonction d'un id compris entre 1 et 50
    * ***************************** */
    colorFromId(id) {
        const n = Number.isInteger(id) ? id : 1;

        // Mélange multiplicatif (type hash 32 bits) pour que deux nombres proches
        // comme 1 et 2 donnent des couleurs bien distinctes
        let hash = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
        hash ^= hash >>> 13;
        hash = Math.imul(hash, 0xc2b2ae35);
        hash ^= hash >>> 16;

        const hex = (hash >>> 0) % 0x1000000;
        return `#${hex.toString(16).padStart(6, '0')}`;
    }

        
    }
