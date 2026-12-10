<?php
trait AneRougeAdmin{

function getFormPlateau($options = null, $idsArr = [], $indev = false){

//$phpLgArr = constPhpArray('_LG_PLUGIN_ANEROUGE_', 'JS_CLS');
$phpLgArr = constPhpArray('_LG_PLUGIN_ANEROUGE_JS_');
//echoArray($phpLgArr);
$jsLgArr = constPhpToJS($phpLgArr);
//echo $jsLgArr;
//$phpLgArr['']
//-----------------------------------------------------------------------------
$section5 = '';
if ($indev){
$section5 = <<<__section5__
        <!-- Section 5 : Résultat -->
        <div class="panel output-panel">
            <h3>{$phpLgArr['RESULT']}</h3>
            <div class="output-actions">
                <button  type='button' id="generateBtn" class="btn-generate">{$phpLgArr['GENERATE_CODE']}</button>
                <button  type='button' id="copyBtn" class="btn-copy">{$phpLgArr['COPY_CODE']}</button>
            </div>
            <textarea id="outputCode" readonly></textarea>
        </div>
__section5__;

}

/* ******** construction du plateau de jeu ************** */  
$plateau = <<<__AneAdminAdmin__


    <div class="main-container">
        
        <!-- Section 1 : Charger un défi existant  - pas besoin ici -->

        <!-- Section 2 : Configuration & Dimensions -->
        <div class="panel">
            <h3>{$phpLgArr['CONFIG']}</h3>
            <label for="levelTitle">{$phpLgArr['LEVEL_TITLE']}</label><br>
            <input type="text" id="levelTitle" value="L'Âne Rouge" size="50" style="background:#FFCCCC;"><br>

            <div class="dimensions-container">
                <div style="flex: 1;">
                    <label for="inputRows">{$phpLgArr['ROWS']}</label><br>
                    <input type="number" id="inputRows" min="3" max="16" value="5">
                </div>
                <div style="flex: 1;">
                    <label for="inputCols">{$phpLgArr['COLUMNS']}</label><br>
                    <input type="number" id="inputCols" min="3" max="16" value="4">
                </div>
                <div style="flex: 1;">
                    <label for="inputMaxPieces">{$phpLgArr['NP_PIECES']}</label><br>
                    <input type="number" id="inputMaxPieces" min="1" max="31" value="20">
                </div>
            </div>
            
            <div class="dimensions-container">
            </div>

            <!-- Paramètres de largeurs (Wrapper global & Plateau) -->
            <div class="dimensions-container" style="margin-top: 15px;">
                <div class="form-group" style="">
                    <label for="adminShowGrid">{$phpLgArr['GRID']}</label>
                    <input type="checkbox" id="adminShowGrid" checked style="margin-top: 10px;">
                    <label for="adminShowGrid">{$phpLgArr['GRID_DESC']}</label>
                </div>
                <div style="flex: 1;">
                    <label for="inputWidth">{$phpLgArr['BOARD_WIDTH']}</label><br>
                    <input type="number" id="inputWidth" min="300" max="1000" value="600">
                </div>
                <div style="flex: 1;">
                    <label for="inputBoardWidth">{$phpLgArr['BOARD_HEIGHT']}</label><br>
                    <input type="number" id="inputBoardWidth" min="200" max="800" value="400">
                </div>
            </div>

            <!-- Choix de la couleur pastel pour les cases objectifs -->
            <div style="margin-top: 15px;">
                <label for="targetCellColorText">{$phpLgArr['TARGET_CELL_COLOR']}</label>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <input type="color" id="targetCellColorPicker" value="#3498db" style="width: 60px; height: 38px; padding: 0; cursor: pointer;" title="Sélecteur visuel">
                    <input type="text" id="targetCellColorText" value="rgba(52, 152, 219, 0.15)" style="margin: 0; flex: 1;">
                </div>
            </div>

            <button type='button' id="resizeBtn" class="btn-secondary" style="margin-top: 15px;">{$phpLgArr['SUBMIT_SIZE']}</button>
        </div>

        <!-- Section 3 : Outils & Palette -->
        <div class="panel">
            <h3>{$phpLgArr['TOOLS']}</h3>
            <label>{$phpLgArr['UPDATE_BUTTONS']}</label>
            <div class="palette" id="palette">
                <!-- Généré dynamiquement par JavaScript -->
            </div>
        </div>

        <!-- Section 4 : Grille d'Édition -->
        <div class="panel">
            <h3>{$phpLgArr['EDIT_GRID']}</h3>
            <p class="instruction" id="modeInstruction">{$phpLgArr['PUT_PIECE']}</p>
            
            <div class="editor-layout">
                <div id="adminBoard" class="admin-board"></div>
                
                <div class="editor-actions">
                    <button  type='button' id="modeInitBtn" class="btn-mode active">{$phpLgArr['EDIT_GAME']}</button>
                    <button  type='button' id="modeTargetBtn" class="btn-mode">{$phpLgArr['EDIT_TARGET']}</button>
                    <button  type='button' id="clearBtn" class="btn-danger">{$phpLgArr['EMPTY_GRID']}</button>
                    <button  type='button' id="resetOriginalBtn" class="btn-secondary">{$phpLgArr['RELOAD_GRID']}</button>
                </div>
            </div>
        </div>
        
        <!-- Section 5 : Résultat - affiché uniquement en dev voir variable $indev-->
        {$section5}

    </div>

    <!-- Dialogue / Modale de configuration d'une pièce -->
    <dialog id="pieceConfigModal" class="piece-modal">
        <form method="dialog" id="pieceConfigForm">
            <h3>Configuration de la pièce <span id="modalPieceId"></span></h3>
            
            <label for="modalPieceTitle">{$phpLgArr['TITLE']}</label>
            <div style="display: flex; gap: 5px; margin-bottom: 15px;">
                <input type="text" id="modalPieceTitle" style="margin: 0; flex: 1;">
                <button type="button" id="modalClearTitleBtn" class="btn-secondary" style="width: 38px; padding: 0; display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer;" title="Effacer le titre (affichage de l'émoji seul)">×</button>
            </div>
            
            <label for="modalPieceColor">{$phpLgArr['COLOR']}</label>
            <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                <input type="color" id="modalPieceColor" style="width: 60px; height: 38px; padding: 0; cursor: pointer;">
                <input type="text" id="modalPieceColorText" style="margin: 0; flex: 1;">
            </div>

            <label for="modalPieceType">{$phpLgArr['TYPE']}</label>
            <div style="margin-bottom: 15px;">
                <select id="modalPieceType" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ccc;">
                    <!-- Rempli dynamiquement par JavaScript à partir de piecesConfig -->
                </select>
            </div>

            <!-- AJOUT : Attribut isFixed (Fixe / Mobile) -->
            <div style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" id="modalPieceIsFixed" style="width: 20px; height: 20px; cursor: pointer;">
                <label for="modalPieceIsFixed" style="cursor: pointer; font-weight: bold; color: #2c3e50; margin: 0;">{$phpLgArr['FIXED']}</label>
            </div>

            <!-- AJOUT : Attribut keyHunter (Chasseur de clés) -->
            <div style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <input type="checkbox" id="modalPieceKeyHunter" style="width: 20px; height: 20px; cursor: pointer;">
                <label for="modalPieceKeyHunter" style="cursor: pointer; font-weight: bold; color: #2c3e50; margin: 0;">{$phpLgArr['HUNTER']}</label>
            </div>   
            
            <!-- Champ optionnel pour lier un bouton à une porte (affiché dynamiquement) -->
            <div id="modalTargetIdGroup" style="margin-bottom: 20px; display: none; background: #f8f9fa; padding: 10px; border-radius: 4px; border: 1px solid #e2e8f0;">
                <label for="modalTargetPieceId" style="font-size: 13px; font-weight: bold; color: #2c3e50;">{$phpLgArr['DOOR_ID']}</label>
                <input type="number" id="modalTargetPieceId" placeholder="Ex: 8" style="width: 100%; padding: 6px; margin-top: 4px; border-radius: 4px; border: 1px solid #ccc; box-sizing: border-box;">
            </div>

            <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button type="button" id="modalCancelBtn" class="btn-secondary" style="width: auto;">{$phpLgArr['CANCEL']}</button>
                <button type="submit" id="modalSaveBtn" class="btn-generate" style="width: auto; margin: 0;">{$phpLgArr['SUBMIT']}</button>
            </div>
        </form>
    </dialog>
    
    <!-- Script d'initialisation modulaire -->
    <script> //ne pas mettre  type="module"
        //import { AneRougeAdmin } from './AneRougeAdmin.js';
        //        alert('ici  150')
const propositionId  = "{$idsArr['propositionId']}";
const bufferId       = "{$idsArr['bufferId']}";
const bufferHiddenId = "{$idsArr['bufferHiddenId']}";


        // Remplissage dynamique du select modal à partir de piecesConfig global
        document.addEventListener('DOMContentLoaded', () => {
            const selectType = document.getElementById('modalPieceType');
            const checkboxIsFixed = document.getElementById('modalPieceIsFixed');            
            
            selectType.addEventListener('change', () => {
                const selectedKey = selectType.value;
                if (piecesConfig[selectedKey]) {
                    // Met à jour automatiquement l'état fixe/mobile selon la config par défaut
                    checkboxIsFixed.checked = piecesConfig[selectedKey].isFixed;
                }
            });            
                        
                        
          const checkboxKeyHunter = document.getElementById('modalPieceKeyHunter');
          selectType.addEventListener('change', () => {
              const selectedKey = selectType.value;
              if (piecesConfig[selectedKey]) {
                  checkboxIsFixed.checked = piecesConfig[selectedKey].isFixed;
                  // Optionnel : Vous pouvez définir une valeur par défaut pour keyHunter si besoin
              }
          });
            
            if (selectType && typeof piecesConfig !== 'undefined') {
                selectType.innerHTML = '';
                for (const [key, config] of Object.entries(piecesConfig)) {
                    const option = document.createElement('option');
                    option.value = key;
                    option.textContent = config.libelle;
                    selectType.appendChild(option);
                }
            }
        });


        let adminInstance = null;
        function loadConfigJson() {
            // 1. Récupérer la chaîne de caractères brute depuis le textarea #togodo
            const textareaTogodo = document.getElementById(bufferHiddenId);
            const jsonStringFromDbOrTextarea = textareaTogodo ? textareaTogodo.value : "zzzzzzzzzz";
            //alert(jsonStringFromDbOrTextarea)

            try {
                // 2. Transformer la chaîne texte en objet / tableau JSON utilisable
                const defiConfigObject = JSON.parse(jsonStringFromDbOrTextarea);

                console.log("{$phpLgArr['PARSE_OK']}", defiConfigObject);

                // 3. Exemple d'utilisation : 
                // - Réinjecter directement l'objet dans votre administration
                // adminInstance.loadConfig(defiConfigObject);
                
                // - Ou l'utiliser directement pour lancer le jeu de l'Âne Rouge
                // const jeu = new AneRougeGame("mon-conteneur", "jeu_", defiConfigObject);
                return defiConfigObject;
            } catch (error) {
                console.error("{$phpLgArr['ERR_JSON']}", error);
            }        
        }
        
        /////////////////////////////////////////////
        function getLanguage(){
            //const lang = {'toto' : 'togodo', 'titi':'tigidi'}; 
            const lang = {$jsLgArr};  
            return lang;
        }
        /////////////////////////////////////////////
        async function loadAndInitAdmin(filePath) {
            try {
                // Première instanciation en passant l'objet de config
                adminInstance = new AneRougeAdmin(defiConfig, {}, getLanguage());
                console.log("{$phpLgArr['TARGET_LOADED']}", filePath);
            } catch (err) {
                console.error("{$phpLgArr['ERR_TARGET_LOADED']}", err);
            }
        }


        const defiSelect = document.getElementById('defiSelect');
        const loadDefiBtn = document.getElementById('loadDefiBtn');

        if (loadDefiBtn && defiSelect) {
            loadDefiBtn.addEventListener('click', () => {
                if (defiSelect.value) loadAndInitAdmin(defiSelect.value);
            });
            defiSelect.addEventListener('change', () => {
                if (defiSelect.value) loadAndInitAdmin(defiSelect.value);
            });

        }
            // Charger un premier défi par défaut si sélectionné, sinon instanciation vide
            let defiConfig = loadConfigJson();
                //alert('ici  152 : ' + defiConfig)
            adminInstance = new AneRougeAdmin(defiConfig, {}, getLanguage());
//            adminInstance.language = getLanguage();
//             alert(adminInstance.language.titi);
//                 let lg =  getLanguage(); alert(lg.toto);
                //alert('ici  153')
///////////////////////////////////////////////////

// Interception transparente de la soumission du formulaire parent par son ID
    const mainForm = document.getElementById('form'); // Remplacez 'form' par l'ID exact si besoin
    if (mainForm) {
        mainForm.addEventListener('submit', () => {
            if (adminInstance) {
                const configJson = adminInstance.generateConfigJson();
                const titleInput = document.getElementById('levelTitle');
                
                if (document.getElementById(propositionId) && titleInput) {
                    document.getElementById(propositionId).value = titleInput.value;
                }
                if (document.getElementById(bufferId)) {
                    document.getElementById(bufferId).value = JSON.stringify(configJson);
                }
            }
        });
    }
    </script>
__AneAdminAdmin__;

    $inpPlateau = new XoopsFormLabel('', $plateau);
    return $inpPlateau;

}

}
