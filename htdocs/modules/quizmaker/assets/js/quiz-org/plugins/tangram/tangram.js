
    
/*******************************************************************
*                     tangram
* *****************************************************************/
function getPlugin_tangram(question, slideNumber){
    return new tangram(question, slideNumber);
}

 /*******************************************************************
  *                     _tangram
  * *****************************************************************/
class tangram extends Plugin_Prototype{
name = 'tangram';
gameId = '';  
quizInstance = null;
isGameOk = false;
showRaccourcis = true; //pour eviter l'affichange des raccourcis a chaque rechargement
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
var name = this.getName();


    var name = this.getName();
    this.gameId = this.getId('gameBoard');
//alert('getInnerHTML')       
    let tpl = this.getDisposition(currentQuestion.options.disposition, this.getId('tbl'));

    if (currentQuestion.options.disposition == "disposition-01"){
        var panneau_gauche = this.getInnerHTML_gameBoard();
        var panneau_droite = this.getInnerHTML_imgDefi();
    }else{
        var panneau_gauche = this.getInnerHTML_imgDefi();
        var panneau_droite = this.getInnerHTML_gameBoard();
    }
    let html = `
    <div id="${this.gameId}" class="tangram-app-layout" style="display: flex; gap: 20px; align-items: flex-start; justify-content: center; margin-top: 10px;">
        
        <!-- Panneau latéral gauche pour les images de silhouette et solution -->
        ${panneau_gauche}

        <!-- Colonne droite contenant le SVG ET les raccourcis -->
        ${panneau_droite}
    </div>

    `
    

    return html;
}
/* *************************************
*    ${this.getId('')}
* ************************************** */
getInnerHTML_gameBoard(){
    let html = `
        <div style="display: flex; flex-direction: column; width: 400px;">
            
            <!-- Zone principale contenant votre SVG -->
            <div id="tangram-main-board">
                <svg id="tangram-board" class='tangram-board' width="400" height="267" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet"></svg>
            </div>

            <!-- Votre nouveau bloc de raccourcis juste en dessous 
            <div id="${this.getId('shortcuts-panel')}" class="tangram-raccourcis">
                <strong>Raccourcis :</strong> R = Rotation | C = Couleur | ...
            </div>
            -->

        </div>
    `
    return html;
}
/* *************************************
*    ${this.getId('')}
* ************************************** */
getInnerHTML_imgDefi(){
    var currentQuestion = this.question;
    if(currentQuestion.options.profile == 'dev'){
      var libDefi = 'Silhouette';
      var etat = ''
    }else{
      var libDefi = 'Défi';
      var etat = 'disabled'
    }
    
    let html = `
        <div id="${this.getId('side-images-panel')}" style="display: flex; flex-direction: column; gap: 15px; width: 200px;">
            <div class="image-container-block" style="background: #f8f9fa; border: 1px solid #dee2e6; padding: 10px; border-radius: 8px; text-align: center;">
                <button id="${this.getId('btn-toggle-silhouette-img')}" class="btn-actions" defi="" ${etat}>${libDefi}</button>
                <div id="${this.getId('wrapper-img-silhouette')}" class="image-preview-wrapper" style="width: 100%; max-height: 180px; overflow: hidden; background: #fff; border: 1px solid #ccc; border-radius: 4px; display: flex; justify-content: center; align-items: center;">
                    <img id="${this.getId('img-silhouette')}" src="" alt="Silhouette de référence" style="max-width: 100%; max-height: 160px; width: auto; height: auto; object-fit: contain;" />
                </div>
            </div>
        </div>
    `
    return html
//                <button id="${this.getId('btn-show-action')}" class="btn-actions" raccourcis="">Voir les actions</button>            
}

/* **********************************************************

************************************************************* */
 prepareData(){
    var currentQuestion = this.question;
    var nbSoluces = 0;
    var sep = '|';
    
    let index = getRandom(currentQuestion.answers.length-1)
    let n = currentQuestion.answers[index].image1.lastIndexOf('-');
    this.data.defi = currentQuestion.answers[index].image1.substring(0, n);
        this.scoreMaxiBP = currentQuestion.points*1;
    

}
//---------------------------------------------------
onFinalyse() {
    let currentQuestion = this.question;
    let options = this.question.options;
    
    
    
    
    
    super.onFinalyse();
        let urlImg = quiz.urlMain + '/plugins/tangram/defis'
//alert(`urlImg = ${urlImg}`)    
    //this.quizInstance = new window.QuizMaker.TangramQuiz(this.getId(), urlImg, options.showSilhouette*1);
//     this.quizInstance = new window.QuizMaker.TangramQuiz({'defisUrl'          : urlImg, 
//                                                           'prefixId'          : this.getId(), 
//                                                           'showSilhouette'    : options.showSilhouette*1, 
//                                                           'silhouetteOpacity' : options.silhouetteOpacity*1, 
//                                                           'silhouetteColor'   : options.silhouetteColor, 
//                                                           'snapThreshold'     : options.snapThreshold, 
//                                                           'profile'           : options.profile, 
//                                                           'fillColor'         : options.fillColor});
          
    //on ajoute quelques parametres
    options.defisUrl = urlImg;
    options.prefixId = this.getId();
    options.tangramPath  = "../" + "../tangram/defis";    
    options.messagesPath = "./languages";

    this.quizInstance = new window.QuizMaker.TangramQuiz(options);
    
    
    //quizInstance.demarrerApplication();

//alert(`image1 = ${this.data.defi}`) ;   
    this.quizInstance.setNewDefi(this.data.defi, currentQuestion.options.tangram); 
    this.quizInstance.demarrerApplication(); 
    //this.quizInstance.activateSvgButtons(["btn-toggle-win-svg","btn-test-svg","btn-pattern-svg"], false);

/*
    //import { lierInterface } from './interface.js';
    
    alert('demarrerApplication')

http://127.0.0.25/uploads/quizmaker/quiz-js/tangram/defis/coeur/defis/defi-007-solution.png
D:\_JJD-WorkSpace-D\Wamp-Serveur\Sites\xoops-2511c-fr\htdocs\modules\quizmaker\assets\js\quiz-org\plugins\tangram\defis\coeur\defis
*/
    // Un seul appel pour lier toute l'interface de test à quiz1
    //lierInterface(quiz1);
    
    // ========================================================
    //                 Écouteurs globaux
    // ========================================================
    document.addEventListener('tangramMessage', (e) => {
        const { message, color, action} = e.detail;
//         if (messageDiv && !action) {
//             messageDiv.textContent = message;
//             messageDiv.style.color = color;
//         }
//    console.log (`tangramMessage : ${message}`)
         switch(action){
             case "nextDefi": changeNumDefi(1); break;
             case "previoustDefi": changeNumDefi(-1); break;
//              case "showRacourcis": 
//                  const shortcutsPanel = document.getElementById(this.getId('shortcuts-panel'));
//                  //if (shortcutsPanel) shortcutsPanel.innerHTML = message; 
//                  if (shortcutsPanel) shortcutsPanel.innerHTML = quiz_consignes['tangram'];
//                  break;
             case "solveTangram": if (quizInstance) quizInstance.solveTangram(true, true); break;
//             case "exporterLesPositions": exportAllCoordonnees(); break;
//             case "exporterCoordonneesOfPiece": 
//                 coordsDiv.innerHTML = quizInstance.getCoordonneesOfPiece(message);
//                 break;
//             default:
             case "tangramResolu": this.endOfGame(true); break;
        }
    });
    
    //----------------------------------------------------
//     if(options.showSilhouette*1 == 1){
//     //alert('showSilhouette')
//         this.quizInstance.afficherSilhouette(true, "#bdc3c7", 1, true);
//     }    
    
    const btnToggleSil = document.getElementById(this.getId('btn-toggle-silhouette-img'));
    const wrapperSil = document.getElementById(this.getId('wrapper-img-silhouette'));
    if (btnToggleSil && wrapperSil) {
        btnToggleSil.addEventListener("click", () => {
            this.bascule_image();
        });
    }
    
let styleArr = {'alignment':'left','fontSize':'1.1em','showGauge':true, 'top': '0px'};

/*
    const btnShowActions = document.getElementById(this.getId('btn-show-action'));
    if (btnShowActions) {
        btnShowActions.addEventListener("click", () => {
            let duree = (options.consigneMode*1 > 0) ? options. consigneMode: 8 ;
            quizDivChronos.suspendreChrono(duree, 'red');
            QuizMaker.MessageManager.show(quiz_consignes['tangram'], duree,'', styleArr, this.isZoomed);
        });
    }
*/
    

//alert(this.quizInstance.getMessage('bravo'));  

/*
    if(options.previewConsigne*1 > 0 && this.showRaccourcis){
        this.showRaccourcis = false;
        //quizDivChronos.startDiffere(options.ShowConsigne, currentQuestion.timer, true);
        quizDivChronos.suspendreChrono(options.ShowConsigne, 'red');
        QuizMaker.MessageManager.show(quiz_consignes['tangram'], options.ShowConsigne,'', styleArr, this.isZoomed);
    }
*/


}

/* ******************************
*
* ******************************* */
bascule_image(){
    const btnToggleSil = document.getElementById(this.getId('btn-toggle-silhouette-img'));
    const wrapperSil = document.getElementById(this.getId('wrapper-img-silhouette'));
    const imgDiv = document.getElementById(this.getId('img-silhouette'));
    
    let src = imgDiv.src;
    if(src.indexOf('silhouette') > 0){
        src = src.replace('silhouette','solution');
        btnToggleSil.innerHTML = 'solution';
    }else{
        src = src.replace('solution','silhouette');
        btnToggleSil.innerHTML = 'silhouette';
    }
    imgDiv.src = src;

}
/* ************************************
*
* **** */
reloadQuestion(bShuffle = true){
    let currentQuestion = this.question;
    super.reloadQuestion(bShuffle);
    let index = getRandom(currentQuestion.answers.length-1)
    let n = currentQuestion.answers[index].image1.lastIndexOf('-');
    this.data.defi = currentQuestion.answers[index].image1.substring(0, n);
//alert(`index = ${index} / ${currentQuestion.answers.length} - defi = ${this.data.defi}`)    
    this.quizInstance.setNewDefi(this.data.defi, currentQuestion.options.tangram); 
    this.quizInstance.demarrerApplication(); 


    //this.obGauje = null;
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
endOfGame(isOk){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    //alert('Bingo');
    this.isGameOk = isOk;
    computeAllScoreEvent();


//     if (this.isGameOk){
//         this.show_avertissement_WL(true);
//     }else{
//         this.show_avertissement_WL(false);
//     }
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
//     let btn = document.getElementById(this.getId('btn-test-svg')); //.click();
//     alert(`showGoodAnswers : ${btn.id}`);
//     btn.action();
    this.quizInstance.playAndSolveTangram(true, true);
    this.isGameOk = true;
    computeAllScoreEvent();
    //this.endOfGame(true);
    return true;
  
  } 

/* ************************************
*
* **** */
  showBadAnswers()
  {
    this.quizInstance.playTangram();
    this.isGameOk = true;
    computeAllScoreEvent();
    //this.endOfGame(false);

    return true;
  } 
 
 getDisposition(disposition, tableId){
var currentQuestion = this.question;
var tpl = "";
var hr = '<hr class="quiz-style-two">';
var divAnswer = `<div name='${name}' id='${this.idDivReponse}' selected>{answer}</div>`;

// var isImage = currentQuestion.image;
// var isWords = (this.data.tWords.length > 0);
// var isDirective = currentQuestion.options.directive;
// var tokenImage = '';
// 
// //alert(disposition);
// //     var tpl = `<div class='tangram_global'><center>${this.get_htmlWords()}<br><div name='${name}' id='${this.idDivReponse}' class='tangram_letter_selected'>?</div><br>${this.get_htmlLetters()}</center></div>`;
// //     var tpl = `<div class='tangram_global'><center>${this.get_htmlWords()}<br><div name='${name}' id='${this.idDivReponse}' class='tangram_letter_selected'>?</div><br>${this.get_htmlLetters()}</center></div>`;
//     switch(disposition)     {
//     
//     default:
//     case 'disposition-00':
//         if(isImage) {tpl += '{img}';}
//         if(isWords) {tpl += '<center><span words>{words}</span></center>';}
//         tpl += divAnswer;
//         tpl += hr;
//         if(isDirective) {tpl += '<center><span directive>{directive}</span></center>'}
//         tpl += '<center><span>{alphanum}</span></center>';
//         break;
// 
//     case 'disposition-01':
//         if(isWords) {tpl += '<center><span words>{words}</span></center>';}
//         tpl += divAnswer;
//         if(isImage) {tpl += '{img}';}
//         tpl += hr;
//         if(isDirective) {tpl += '<center><span directive>{directive}</span></center>'}
//         tpl += '<center><span>{alphanum}</span></center>';
//         break;
// 
// 
//     }
    return tpl;
}

updatePanneauImages() {
    this.quizInstance.initialiserPanneauImages();

    const btnToggleSil = document.getElementById("btn-toggle-silhouette-img");
    const wrapperSil = document.getElementById("wrapper-img-silhouette");
    const imgDiv = document.getElementById("img-silhouette");
    if (btnToggleSil && wrapperSil) {
        btnToggleSil.addEventListener("click", () => {
    let src = imgDiv.src;
    if(src.indexOf('silhouette') > 0){
        src = src.replace('silhouette','solution');
        btnToggleSil.innerHTML = 'solution';
    }else{
        src = src.replace('solution','silhouette');
        btnToggleSil.innerHTML = 'silhouette';
    }
    imgDiv.src = src;
        });
    }
}
} // ============ FIN DE LA CLASSE =======================================


