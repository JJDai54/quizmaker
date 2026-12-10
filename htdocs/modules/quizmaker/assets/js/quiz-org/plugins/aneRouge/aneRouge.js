
    
/*******************************************************************
*                     aneRouge
* *****************************************************************/
function getPlugin_aneRouge(question, slideNumber){
    return new aneRouge(question, slideNumber);
}

 /*******************************************************************
  *                     _aneRouge
  * *****************************************************************/
class aneRouge extends Plugin_Prototype{
name = 'aneRouge';
gameId = '';  
quizInstance = null;
isGameOk = false;
showDialogConsigne = true; //pour eviter l'affichange des raccourcis a chaque rechargement
/* ***************************************
*
* *** */
buildSlide (bShuffle = true){
    this.boolDog = false;
    return this.getInnerHTML(bShuffle);
 }

/* ***************************************
*
* *** */
getInnerHTML(bShuffle = true){
var currentQuestion = this.question;
var options = currentQuestion.options;
var name = this.getName();

    var name = this.getName();
    this.gameId = this.getId('gameBoard');

    let html = this.getInnerHTML_gameBoard();
    return html;
}
/* *************************************
*    ${this.getId('')}
* ************************************** */
/* *************************************
*    ${this.getId('')}
* ************************************** */
getInnerHTML_gameBoard(){
    let html = `
        <!-- Conteneur cible pour le jeu -->
        <center><div id="${this.getId('game-container')}"></div>`
    return html;
}

getInnerHTML_gameBoard_v01(){
    let html = `
    <div style="display: flex; flex-direction: column; align-items: center; gap: 15px; margin-top: 20px;">

        <!-- Conteneur cible pour le jeu -->
        <div id="${this.getId('game-container')}"></div>

        <!-- Zone de message externe persistante et cohérente 
        <div id="${this.getId('win-msg')}" class="external-game-message info-visible" style="width: 800px; padding: 10px; background: #f8f9fa; border: 1px solid #cbd5e1; border-radius: 6px; text-align: center; font-family: sans-serif;">
            Coups : <strong id="msg-coups">0</strong> / <span id="msg-max-coups">0</span> | Tentative : <strong id="msg-tentative">1</strong> / <span id="msg-max-tentatives">0</span> — <span id="msg-status-text">En cours</span>
        </div>
        -->
    </div>
    `
    return html;
}
//---------------------------------------------------
onFinalyse() {
var currentQuestion = this.question;
var options = currentQuestion.options;
var name = this.getName();
    
    super.onFinalyse();
    
        let currentGame = null;
        let defiConfig = decodeHtmlEntities(currentQuestion.answers[0].buffer);
        //alert(currentQuestion.answers[0].buffer)
                defiConfig.imageUrl = this.getImageUrl();
                defiConfig.contenaireWidth = 550;
                defiConfig.contenaireHeight = 300;
                defiConfig.boardMaxWidth = 300;
                defiConfig.maxTentatives = options.maxAttempts;
//alert(`defiConfig.showGrid = ${defiConfig.showGrid}`)
                //defiConfig.showGrid = (defiConfig.showGrid) ? 1 : 0;
                //alert(`TARGET_LOADED = ${defiConfig.language.TARGET_LOADED}` )  
                //"START_OVER":"recommencer"defiConfig.language.START_OVER
                
                currentGame = new AneRougeGame(this.getId('game-container'), this.getId(), defiConfig);
//alert(currentGame.lg)        
//alert(`onFinalise : ${this.getId('win')}`)

    //                 Écouteurs 
    // ========================================================
    const container = document.getElementById(`${this.getId('game-container')}`);

    // Écoute des événements du jeu pour synchroniser les messages externes
//     container.addEventListener(this.getId('win'), (e) => {
//         //alert(`Bingo : moves = ${e.detail.moves}`)
//         this.endOfGame(true, e.detail); 
//     });

    // Écoute des événements du jeu pour synchroniser les messages externes
    let message = '';
    container.addEventListener(this.getId('gameEvents'), (e) => {
        switch(e.detail.action){
            case 'win':
                this.endOfGame(true, e.detail); 
                break;
            case 'lose':
                this.endOfGame(false, e.detail); 
                break;
            case 'max_moves_reached':
                message = this.language.MAX_ATTEMPTS;
                this.endOfGame(false, e.detail); 
                break;
            case 'target_piece_bitten':
                message = this.language.LOSE_MONSTER;
                this.endOfGame(false, e.detail); 
                break;
        }
    });
                
    let styleArr = {'alignment':'left','fontSize':'1.1em','showGauge':true, 'top': '0px'};

/*
    const btnShowActions = document.getElementById(this.getId('consigne-btn'));
    if (btnShowActions) {
        btnShowActions.addEventListener("click", () => {
            let duree = (options.consigneMode*1 > 0) ? options. consigneMode: 8 ;
            quizDivChronos.suspendreChrono(duree, 'red');
            QuizMaker.MessageManager.show(quiz_consignes['aneRouge'], duree,'', styleArr, this.isZoomed);
        });
    }
*/

/*
    if(options.consigneMode*1 > 0 && this.showDialogConsigne){
        this.showDialogConsigne = false;
        //quizDivChronos.startDiffere(options.consigneMode, currentQuestion.timer, true);
        quizDivChronos.suspendreChrono(options.consigneMode, 'red');
        QuizMaker.MessageManager.show(quiz_consignes['aneRouge'], options.consigneMode,'', styleArr, this.isZoomed);
    }
*/               
    
//displayBtnConsigne(true);                
    updateButton('quiz_btn_nextSlide', 1, null, 'aneRouge-onFinalyse');           
}

/* **********************************************************

************************************************************* */
 prepareData(){
    var currentQuestion = this.question;
    var options = currentQuestion.options;
    var nbSoluces = 0;
    var sep = '|';
    
    let index = getRandom(currentQuestion.answers.length-1)
    let n = currentQuestion.answers[index].image1.lastIndexOf('-');
    this.data.defi = currentQuestion.answers[index].image1.substring(0, n);
        this.scoreMaxiBP = currentQuestion.points*1;
    

}

/* ************************************
*
* **** */
reloadQuestion(bShuffle = true){
    let currentQuestion = this.question;
    super.reloadQuestion(bShuffle);
    //let index = getRandom(currentQuestion.answers.length-1)
    //let n = currentQuestion.answers[index].image1.lastIndexOf('-');
    //this.data.defi = currentQuestion.answers[index].image1.substring(0, n);
//alert(`index = ${index} / ${currentQuestion.answers.length} - defi = ${this.data.defi}`)    
    //this.quizInstance.setNewDefi(this.data.defi, currentQuestion.options.aneRouge); 
    //this.quizInstance.demarrerApplication(); 


    this.onFinalyse();
}

//---------------------------------------------------
onEnter(){
    super.onEnter();
}
//---------------------------------------------------
getScoreByProposition ( answerContainer){
    var currentQuestion = this.question;
let score = 0;
let bolOk = 1;

    if (this.isGameOk){
        score = currentQuestion.points;    
    }else{
        score = 0;    
    }
    
    this.points = score;    
//alert(`===> ${this.isGameOk} - currentQuestion.points = ${currentQuestion.points} - ${score}` )
    return score;
  }
  
  
//---------------------------------------------------
endOfGame(isOk, detail){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    //alert('Bingo');
    this.isGameOk = isOk;
    computeAllScoreEvent();
    console.log(`moves = ${detail.moves}`);
//  const event = new CustomEvent(this.getId('win'), { detail: { moves: this.countMoves, tentative: this.tentativeCount keys:this.keysCollected } });

//     if (this.isGameOk){
//         this.show_avertissement_WL(true);
//     }else{
//         this.show_avertissement_WL(false);
//     }
         zoom_moins_event(null, this.slideNumber);
    this.show_avertissement_WL(isOk);

}  
//---------------------------------------------------
getAllPropositions (flag = 0){

 }

/* ************************************
*
* **** */
  showGoodAnswers()
  {
  } 

/* ************************************
*
* **** */
  showBadAnswers()
  {
    return true;
  } 
 

} // ============ FIN DE LA CLASSE =======================================


