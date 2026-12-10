//import "./composantsJS/Chronos.js"; // Doit être présent tout en haut !
//import { ChronosComponent } from "../../js/composantsJS/Chronos.js";
// alert ("ok : " + myQuestions.length);
// alert ("ok : " + myQuestions[0].question);


// myQuestions.forEach((currentQuestion, questionNumber) => {
//     alert ("ok : " + currentQuestion.question);
// });

 // a traiter showResultAllways
 

// permet de récupérer les variables $_GET ou $_POST utililsés pour des messages personnalisés
const quiz_request_keys=['uid','uname','name','email','ip','quiz_id'];
var quiz_rgp = requestGetPost();
//alert ("quiz_rgp : " + quiz_rgp.uname + "\nquiz_id : " + quiz_rgp.quiz_id);
var qbr =  '<br>' ;
var qhr =  '<hr>' ;
var quizDivChronos = null

const reloadOrg = -1;
const reloadClassified = 0;
const reloadShuffle = 1;

const quiz_config = {
    name : 'Quizmaker',
    version : "8.00 beta 1",
    date_creation : "25-01-2019",
    date_release : "12-06-2025",
    author : "J°J°D",
    email : "jjdelalandre@orange.fr",
    //urlImgRoot :   `${quiz.urlMain}/images`,
    //urlImgRoot :   `${quiz.urlMain}/__images__`,
    urlAssets :   `${quiz.urlMain}/plugins`,
    urlImgRoot :   `${quiz.url}/__images__`,        
    //urlQuiz :   (quiz_execution == 1) ? `${quiz.url}/${quiz.folderJS}` : ``,
    //urlQuizSound :   (quiz_execution == 1) ? `${quiz.url}/${quiz.folderJS}/sounds` : `sounds`,
    urlQuizImg :   (quiz_execution == 1) ? `${quiz.url}/${quiz.folderJS}/images` : `images`,
    urlCommonImg : (quiz_execution == 1) ? `${quiz.url}/images` : `../__images__`,
    regexAllLetters : /\{[\w+\0123456789 àéèêëîïôöûüù]*\}/gi,
    //regexAllLettersPP : /\{[\w+\0123456789 àéèêëîïôöûüùç,\;\-\?\!\.\_\=\/]*\}/gi, //PP pour plus ponctuation
    regexAllLettersPP : /{[^{}]+}/gi,           //PP pour plus ponctuation
    
    dad_flip_img  :  0, //echange des deux images par l'attribut src
    dad_shift_img :  1, // decalage d'image par remplacement successif
    dad_move_img  :  2, // deplace l'image et changement de div contenair
    dad_flip_div  :  3, //echange des deux div
    suffixCoche : '-coche',
    screenMode : 0,
    statTimerDefault : 0,
    statTimerOn : 1,
    statTimerOff : -1
};
//alert(`path : ${quiz_config.urlAssets}`)
//alert (`quiz_execution = ${quiz_execution} \n urlImgRoot=${quiz_config.urlImgRoot} \n urlQuizImg = ${quiz_config.urlQuizImg} \n folderJS = ${quiz.folderJS}`);
var aze = 'quizmaker';


const quiz_css = {
    header      : `item-round-top ${quiz.theme}-item-head`,
    navigation  : `item-round-no  ${quiz.theme}-item-body`,
    
    slide       : `item-round-no ${quiz.theme}-item-body `,
    question    : `item-round-no ${quiz.theme}-item-info`,
    proposition : `item-round-no ${quiz.theme}-item-body`,
    
    //buttons     : `item-round-no ${quiz.theme}-item-body`,
    buttons     : `quizButton ${quiz.theme}-item-button`,
    horloge     : `quizHorloge ${quiz.theme}-item-button`,
    progressbar : `item-round-no ${quiz.theme}-item-body`,
    message     : `item-round-no ${quiz.theme}-item-foot`,
    footer      : `item-round-bottom ${quiz.theme}-item-head`,
    
    popup       : `item-round-all ${quiz.theme}-item-body`,
    log         : `item-round-all ${quiz.theme}-item-body`
};

var h = 0;
var optionsIhm = quiz.optionsIhm*1;
quiz.startBtnPosition  = isBitOk(h++, optionsIhm); 
quiz.showScoreMinMax   = isBitOk(h++, optionsIhm); 
quiz.showAllSolutions  = isBitOk(h++, optionsIhm); 
quiz.showSlideBar      = isBitOk(h++, optionsIhm); 
quiz.allowedPrevious   = isBitOk(h++, optionsIhm); 
quiz.useTimer          = isBitOk(h++, optionsIhm); 
quiz.shuffleQuestions  = isBitOk(h++, optionsIhm);  
quiz.showResultPopup   = isBitOk(h++, optionsIhm);  
quiz.submitBtnPosition = isBitOk(h++, optionsIhm); 
quiz.showHorloge       = isBitOk(h++, optionsIhm); 
quiz.realignWindowPos  = isBitOk(h++, optionsIhm);  
quiz.hide_interface    = isBitOk(h++, optionsIhm);  
quiz.full_screen       = isBitOk(h++, optionsIhm);  
quiz.timerInBtnNext    = 0;   
quiz.chronometreOnZoom = 0;   // pas pratique de mettre le chronomettre dans les div zoomés, a revoir
//quiz.minusOnShowGoodAnswers = isBitOk(h++, optionsIhm);  

//alert("optionsDev = " + quiz.optionsDev);
var h = 0;
var optionsDev = quiz.optionsDev*1;
quiz.showPlugin         = isBitOk(h++, optionsDev); 
quiz.showReloadAnswers  = isBitOk(h++, optionsDev); 
quiz.showGoToSlide      = isBitOk(h++, optionsDev); 
quiz.showGoodAnswers    = isBitOk(h++, optionsDev); 
quiz.showBadAnswers     = isBitOk(h++, optionsDev); 
quiz.showLog            = isBitOk(h++, optionsDev); 
quiz.showResultAllways  = isBitOk(h++, optionsDev);
quiz.showReponsesBottom = isBitOk(h++, optionsDev); 
quiz.showRightClickMenu = isBitOk(h++, optionsDev); 
quiz.showTricheur       = isBitOk(h++, optionsDev);   
quiz.showModeNormal     = isBitOk(h++, optionsDev);   

// **************************************
// blocage du click droit de la souris
// **************************************
if(!quiz.showRightClickMenu){
    document.addEventListener('contextmenu', event => event.preventDefault()); 
}

var quizard = [];
var globalCurrentSlideNumber = 0;
// ----------------------------------------------------------
// ------------------- the Quiz ----------------------------
// ----------------------------------------------------------

const zzzz = (function theQuiz(){

function quizmaker() {
    alert ("quizmaker");
    return isInputOk();
}
//alert ("01 : " + myQuestions.length);


/* *************************************************************************
 *   GENERATION DES SLIDES
 * *********************************************************************** */ 
  function buildQuiz(){
//    alert ("02 : " + myQuestions);

//alert('===>buildQuiz');   
//une première passe pour calculer les stat qui seront utilisé dans les slides
getStatAllSlides();

//getStatAllSlides();

var content = `  
    <div id='quiz_div_main'>
      <chronos-component id="quiz_chronos" 
      size="50" 
      thickness="12" 
      position="top-left" 
      offset-x="+1" 
      offset-y="+1" 
      background="#FFCC99" 
      color="blue">          
      </chronos-component>
      ${getHtmlDialog()}
      ${getHtmlHeader()}${getHtmlAvertissement()}
      <div id='quiz_div_body'>
        ${getHtmlPopup()}
        <div id='quiz_div_all_slides' name='quiz_div_all_slides' class="${quiz_css.slide}">
            ${getHtmlAllSlides()}
        </div>
        ${getHtmlNavigation()}
        ${getHtmlMessage()}
        ${getHtmlFooter()}
      </div>
      <input type='hidden' name='quiz_data' id = 'quiz_data0' value=''>
      <input type='hidden' name='quiz_data' id = 'quiz_data1' value=''>
      <input type='hidden' name='quiz_data' id = 'quiz_data2' value=''>
    ${build_timer_html()}
    </div>
    <br>${getHtmlLog()}`; 

    //    style='background:blue;'
    //---------------------------------------------------------------------
    const quizQuizmaker = document.getElementById('quiz_div_module_xoops');
    //quizDivMain.innerHTML = output.join('');
    quizQuizmaker.innerHTML = content;
  

    if (quiz.showSlideBar){pb_init(quizard.length, 1);}
/*
*/
    quizard.forEach((clQuestion, index) => {
        //alert ("===> test : " + clQuestion.question.pluginName  + " - " + clQuestion.question.question);
        clQuestion.getBackground();
        clQuestion.initSlide ();
      });
      
     //lors de la construction des slide les scores mini et maxi ne sont pas encore completement connus
     //il faut réactualiser le slide pageBegin pour pour pouvoir afficcher ces valeurs apres parcours de tous les slides 
    quizard[0].onUpdate();
    initGame('quiz_div_main', quiz.hide_interface);


}

/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlHeader(){
var showPlugin = (quiz.showPlugin) ? ` [build${quiz_messages.twoPoints}${quiz.build}]` : "";

    return `<div id="quiz_div_header" name="quiz_div_header" class="${quiz_css.header}">${quiz.name}${showPlugin}</div>`;
}
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlNavigation(){
  if (quiz.showSlideBar){
        var html = `<div id='quiz_div_navigation'style='height:${100}px' class='${quiz_css.navigation}'>
                      ${getHtmlButtons()}
                      ${getProgressbarHTML()}
                    </div>`; 
    }else{
        var html = `<div id='quiz_div_navigation'style='height:${50}px' class='${quiz_css.navigation}'>
                      ${getHtmlButtons()}
                    </div>`; 
    }
    return html;
}
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlFooter(){
                 
    return `<div id="quiz_div_footer" name="quiz_div_footer" class="${quiz_css.footer}">
            ${getVersion()}
            </div>`;
}
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlMessage(){
    var libBegin = (quiz.libBegin) ? quiz.libBegin : quiz_messages.btnStartQuiz;
    var libEnd   = (quiz.libEnd)   ? quiz.libEnd   : quiz_messages.btnSubmit;
let styleExtra1 = 'font-size:1.8em;visibility: none; display: inline-block;z-index:9999;';
let styleExtra2 = 'font-size:1.8em;visibility: hidden; display: inline-block;z-index:9999;';

    return `<div id="quiz_div_message" name="quiz_div_message" class="${quiz_css.message}">${quiz_messages.messages}</div>
            <div id="quiz_div_start" name="quiz_div_start" class="${quiz_css.message}">
            <center><br>
            <button id="quiz_btn_startQuiz"     name="quiz_btn_startQuiz"     class="${quiz_css.buttons}" style="${styleExtra1}">${libBegin}</button>
            <button id="quiz_btn_submitAnswers" name="quiz_btn_submitAnswers" class="${quiz_css.buttons}" style="${styleExtra1}">${libEnd}</button>
            <button id="quiz_btn_goto_slide_page_begin"  name="quiz_btn_goto_slide_page_begin" class="${quiz_css.buttons}" style="${styleExtra2}">${quiz_messages.btnGotoSlide}</button>

            </center>
            </div>`
}
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlButtons(){                       //   style='background:blue;'
    var horloge = '';
    if(quiz.showHorloge){
        horloge = `<button id="quiz_div_horloge" class="${quiz_css.horloge}">00:00</button>`;
    }

  return  `<div id="quiz_div_buttons" name="quiz_div_buttons">
            ${horloge}
            <button id="quiz_btn_previousSlide"      class="${quiz_css.buttons}">${quiz_messages.btnPrevious}</button>
            <button id="quiz_btn_nextSlide"          class="${quiz_css.buttons}">${quiz_messages.btnNext}</button>
            <button id="quiz_btn_reload_answers"     class="${quiz_css.buttons}">${quiz_messages.btnReload}</button>
            <button id="quiz_btn_show_good_answers"  class="${quiz_css.buttons}">${quiz_messages.btnAntiseche}</button>
            <button id="quiz_btn_show_bad_answers"   class="${quiz_css.buttons}" style="transform: rotate(0.5turn);">${quiz_messages.btnAntiseche}</button>
            <button id="quiz_btn_show_tricheur"      class="${quiz_css.buttons}">${quiz_messages.btnTricheur}</button>
            <button id="quiz_btn_goto_slide"         class="${quiz_css.buttons}">${quiz_messages.btnGotoSlide}</button>
            <button id="quiz_btn_goto_plugin_begin"  class="${quiz_css.buttons}">${quiz_messages.btnGotoSlideBegin}</button>
            <button id="quiz_btn_mode_normal"   class="${quiz_css.buttons}">${quiz_messages.btnShowModeNormal}</button>
            <input  type="hidden" id="quiz_goto_slide" value="">
            </div>${getHtmlConsignesButtons()}`;

}

/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlDialog(){
    let html = `
<dialog id="customPrompt" style="width:350px;">
  <form method="dialog">
    <p id="promptMessage">Entrez votre texte :</p>
    <input type="text" id="promptInput" autocomplete="off">
    
    <div style="margin-top: 15px;">
      <button type="button" id="cancelBtn" value="xxx">Annuler</button>
      <button type="submit" value="gotoQuestion" id="confirmBtnGotoQuestion" style="background:#66CC00;">Question</button>
      <button type="submit" value="gotoSlide" id="confirmBtnGotoSlide" style="background:#00CCFF;">Slide</button>
    </div>
  </form>
</dialog>`;
    
    return html;
}

/*
function getHtmlDialog(){
    let html = 
`<dialog id="customPrompt">
  <form method="dialog">
    <p id="promptMessage">Entrez votre texte :</p>
    <input type="text" id="promptInput">
    <div style="margin-top: 15px;">
      <button value="cancel">Annuler</button>
      <button type="submit" value="confirm" id="confirmBtn">Valider</button>
    </div>
  </form>
</dialog>`;
    
    return html;
}

*/
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlPopup(){
    //icone provisoir pour eviter une erreur JS par absence d'image, round
    var EMOJI   = quiz.url + '/images/emoji/emoji_icon_02.png';    
    var divScore = '';

    if(quiz.showReponsesBottom) {
        divScore = `<hr class="quiz-style-two">
                    <div id='quiz_div_popup_footer' class="${quiz_css.popup}">
                    <div id="quiz_div_popup_points"   name="quiz_div_popup_points"   >__POINTS__</div>
                    <div id="quiz_div_popup_score"    name="quiz_div_popup_score"   >__SCORE__</div>
                    </div>`;
    } 
    
    return `<div id="quiz_div_disabled_all"    name="quiz_div_disabled_all">
              <div id="quiz_div_popup_main"    name="quiz_div_popup_main" class="${quiz_css.popup}">
                <div id="quiz_div_popup_emoji" name="quiz_div_popup_emoji"     class="${quiz_css.popup}">
                    <img  id="quiz_popup_emoji_icon" name="quiz_popup_emoji_icon" src="${EMOJI}" style="width:80px;margin:5px;float:left;"><br>
                    <span id="quiz_popup_emoji_text" name="quiz_popup_emoji_text">__EMOJI_TEXT__</span>
                </div>
                <hr class="quiz-style-two">
                <div id="quiz_div_popup_quest" name="quiz_div_popup_quest" class="${quiz_css.popup}">__QUESTION__</div>
                <center><div id="quiz_div_popup_answers" name="quiz_div_popup_answers" class="${quiz_css.popup}" style="clear:both;">__ANSWERS__</div></center>
                ${divScore}
                <br><button id="btnPopContinue" class="${quiz_css.buttons}" onclick="event_hide_popup_result();">${quiz_messages.btnContinue}</button>
              </div>
            </div>`;
            
}
/**************************************************************************
 *   
 * ************************************************************************/
function getHtmlLog(){
      return `<br>
             <div id="quiz_div_log" name="quiz_div_log" style="display: none;overflow-y: scroll;overflow: hidden;" class="${quiz_css.log}">${quiz_messages.showReponses}
             <span class="question-reponsesOk">
             <div id="quiz_div_answers_bottom" ></div>
             </span></div>`;

}
//---------------------------------------------------
function getHtmlAvertissement(){

    var html = `<div id="quiz_mask" class='quiz_mask'></div>`
             + `<div id="quiz_avertissement" class='quiz_avertissement'>Message d'avertissement lors du passage au slide suivant</div>`;
    
    return html;
}


/**************************************************************************
 *  Affiche le bouton 'consignes'
 *  mis à par pour envisager un placement personaliser, à voir
 * ************************************************************************/
function getHtmlConsignesButtons(){
 // voir la classe quiz_infobulle
let consigneWidth  = 300;   // voir la classe quiz_infobulle
let consigneHeight = 150;  // voir la classe quiz_infobulle
let imgHeight = 48;
let offset1 = 16;
let offset2 = offset1*2;
let consigneTop = imgHeight-offset1;
let btnPosition = ''; 
let ConsignePosition = '';
let classConsigne = '';
let btnConsigne = '';

        //le bouton d'aide reste masqué et sera affiché à la demande selon le slide et si showPreview est > 0
        let displayConsigne = (quiz.consigneVisible == 1) ? '' : 'display:none;';
 
//    alert(`getHtmlConsignesButtons : \n quiz.consigneMode = ${quiz.consigneMode} \n quiz.consignePosition = ${quiz.consignePosition} \n quiz.consigneVisible = ${quiz.consigneVisible}`);
    
    switch(quiz.consignePosition){  
    case 2:  btnPosition = "top:+5px;right:5px;";     ConsignePosition = `top:+${offset2}px;left:-${consigneWidth+offset1}px;`;  break;   // Top/Right
    case 3:  btnPosition = "bottom:+5px;right:5px;";  ConsignePosition = `top:-${consigneHeight}px;left:-${consigneWidth+offset1}px;`;  break;    // Bottom/Right
    case 4:  btnPosition = "bottom:+5px;left:5px;";   ConsignePosition = `top:-${consigneHeight}px;left:${offset2}px;`;  break;    // Bottom/Left
    
    case 1:    
    default: btnPosition = "top:+5px;left:5px;";      ConsignePosition = `top:+${consigneTop}px;left:${offset2}px;`;  break;    // Top/Left
    }                                                                                                                //
    ConsignePosition += `opacity:100%;`;
 
 
    switch(quiz.consigneMode){
        //affichage d'une infobulle avec un textarea pour afficher la consigne
        case 1:
            btnConsigne =  `<div id='quiz_btn_show_consigne' name='quiz_btn_show_consigne' class='quiz_infobulle' style='${displayConsigne}position:absolute;${btnPosition};z-index:9000;' >
                    <img src="${quiz_config.urlCommonImg}/Help.png" alt="" title="" style="max-height:48px;opacity:100%;"/>    
                    <div id="quiz_div_consigne" class="custom" width350="" style="${ConsignePosition};">
                      <span id='quiz_consignes' name='quiz_consignes' >
                        Texte des consignes<br>
                        Texte des consignes
                      </span>
                    </div>    
                    </div> `;
            break;
        
        //le bouton d'aide reste masqué et sera affiché à la demande selon le slide et si showPreview est > 0    
        default:    
        case 2:
            //let ConsigneOnClick = `onClick="alert('affichage d une boite de dialogue pour la consigne');"`;
            let ConsigneOnClick = `onClick="consigneModeModal();"`;

            btnConsigne = `<div id='quiz_btn_show_consigne' name='quiz_btn_show_consigne' class='' style='${displayConsigne}position:absolute;${btnPosition};z-index:9000;' ${ConsigneOnClick}>
                    <img src="${quiz_config.urlCommonImg}/Help.png" alt="" title="" style="max-height:48px;opacity:100%;"/>    
                    </div> `;
            break;
            
    }  
    return btnConsigne;
    
}



/**************************************************************************
 *   
 * ************************************************************************/
function getProgressbarHTML(showChrono=false){
//    if (!quiz.showSlideBar){return '';}
        var chrono = '';
    var scrolbarWidth = 600;
    if(quiz.showGoToSlide == 1){
        var extra = `onclick="event_pb_gotoSlide(event);" style="cursor: pointer;max-width:${scrolbarWidth}px;"`; 
    }else{
        var extra = `style="max-width:${scrolbarWidth}px;"`; 
    }    
        
    if(showChrono){
        var chrono = `<div style='float:left;'><button id="quiz_div_horloge" style='width:130px;' >00:00</button></div>`;
    }

return `<div id="quiz_div_progressbar_main" name="quiz_div_progressbar_main" style="padding: 0px 0px 5px 0px;"><center>
          <div id="pb_contenair" name="pb_contenair" class='${quiz_css.navigation}' style='width:90%;'>
            ${chrono}<div id="pb_text" name="pb_text" style='width:80px;'>0 / 0</div>
            <div id="pb_base" name="pb_base" ${extra}>
                <div id="pb_indicator"></div>
            </div>
          </div>
        </center></div>`;
}


/**************************************************************************
 *   
 * ************************************************************************/

function getHtmlAllSlides(){
    const output = [];

    quizard.forEach((clQuestion, numSlide) => {
        output.push(getHtmlSlide (clQuestion));    
    });

    return output.join("\n");
}

/**************************************************************************
 *   preparation de quizard
 * ************************************************************************/
function getStatAllSlides(){

var slideNumber = 0;        //n° du slide y compris les pageBegin, pageEnd et pageGroup ...
var questionNumber = 0;     //n° du de la question sans les pageBegin, pageEnd et pageGroup ...
 
//alert ("getStatAllSlides : nb questions = " + myQuestions.length);
// alert ("zz : " + myQuestions[0].question);
    statsTotal.quiz_questions  = 0;
    statsTotal.quiz_score_maxi = 0;
    statsTotal.quiz_score_mini = 0;

    
    myQuestions.forEach((currentQuestion, index) => {
//          alert (`getHtmlAllSlides : index = ${index}`);

      if(currentQuestion){

//       console.log ("getHtmlAllSlides : nb myQuestions = " +  myQuestions.length 
//                  + "\n type : " + currentQuestion.type 
//                  + "\n question : " + currentQuestion.question
//                  + "\n quesId : " + currentQuestion.questId);
      
            // debut du type de slide a traiter
            var clQuestion = getTplNewClass2 (currentQuestion, slideNumber);

            if(clQuestion){
                
                if(clQuestion.isQuestion){
                    clQuestion.questionNumber = ++questionNumber;
                    statsTotal.quiz_questions  += 1;
                    statsTotal.quiz_score_maxi += clQuestion.scoreMaxiQQ;
                    statsTotal.quiz_score_mini += clQuestion.scoreMiniQQ;
                }else{
                    clQuestion.questionNumber = 0;
                }
 

                quizard.push(clQuestion);
                slideNumber++;
                

            }
      }
    });
}

/**************************************************************************
 *   GENERATION DES SLIDES
 * ************************************************************************/
  function getHtmlSlide (clQuestion){
//  alert(clQuestion.typeName);
    var slideNumber = clQuestion.slideNumber;
        
 //alert(`getHtmlSlide - maxiQQ = ${clQuestion.scoreMaxiQQ}\n${clQuestion.question.question}\n${statsTotal.quiz_score_maxi}`)  ;    
       //quiz.questPosComment1 = 2; 
       var comment1 = '';  
       var comment2 = '';  
       var expQuestionNumber = '';
       //----------------------------------------------------
       if (!quiz.questPosComment1) {quiz.questPosComment1 = 1;}
       if (!clQuestion.question.posComment1) {clQuestion.question.posComment1 = 0;}
       var posComment1 = (clQuestion.question.posComment1 == 0 ) ? quiz.questPosComment1 : clQuestion.question.posComment1;

       if (clQuestion.question.comment1) {
       //alert(clQuestion.question.comment1);
            var comment = replaceBalisesByValues(clQuestion.question.comment1, slideNumber, false);
            //comment = clQuestion.sanityse_exp(getMessage(comment));
            switch(posComment1){
            case 1:
                //comment1 = `<hr class="quiz-style-two"><span style="color:blue;font-style:oblique;font-size:0.8em;">${comment}</span>`;
                comment1 = `<hr class="quiz-style-two">${comment}`;
                break;
            case 2:
                comment2 = `<div class="quiz-shadowbox"  style='width:90%;' disabled>${comment}</div><br>`;
                break;
            }
       }

       var divPoints = "";
       //est-ce qu'on affiche le score min et max ?
       if(clQuestion.question.isQuestion == 1 && quiz.showScoreMinMax == 1){
        var libMaxPoint = (clQuestion.scoreMaxiQQ > 1) ? quiz_messages.forPoints0 : quiz_messages.forPoint0;
        var forPoints = ((clQuestion.scoreMiniQQ == 0) ? libMaxPoint : quiz_messages.forPoints1 );
        var divPoints = forPoints.replace("{pointsMin}", clQuestion.scoreMiniQQ).replace("{pointsMax}", clQuestion.scoreMaxiQQ);
         //var divPoints = quiz_messages.forPoints.replace("{pointsMin}", clQuestion.scoreMiniQQ).replace("{pointsMax}", clQuestion.scoreMaxiQQ);
         //Ajout du timer si il est utilisé (quiz_timer)
         if (quiz.useTimer == 1){
              var divChrono =  `<label id="question${slideNumber}-slideTimer" class="quiz-timer">${clQuestion.question.timer}</label>`;
              divChrono  = quiz_messages.forChrono.replace("{timer}", divChrono);
              divPoints += " " + divChrono;
         }
         //divPoints += "<br>";

       }else if(clQuestion.question.timer > 0 && quiz.useTimer == 1 && quiz.showScoreMinMax == 1){
        //c'est une page begin, end ou group
              var divChrono =  `<label id="question${slideNumber}-slideTimer" class="quiz-timer">${clQuestion.question.timer}</label>`;
              divChrono  = quiz_messages.readerTimer.replace("{timer}", divChrono);
              divPoints += " " + divChrono + "<br>";
       }
       
      // var question = clQuestion.question.question.replace('/','<br>') 
       var question =  clQuestion.sanityse_exp(clQuestion.question.question);
       //alert(question) ;
         
         
       if(clQuestion.questionNumber > 0){
            var expQuestionNumber = `${clQuestion.questionNumber}/${statsTotal.quiz_questions}${quiz_messages.twoPoints}`;
        }
        if(clQuestion.question.question_style){
            //alert(clQuestion.question.question);
            //alert(clQuestion.question.question_style);
            var styleArr = JSON.parse(clQuestion.question.question_style);
            //alert(clQuestion.question.question_style + "\n--------------\n" + styleArr.size.value);
            /* a voir si ca vaut le coup de faire une boucle
            var tStyle = new Array();
            for(var key in tStyle){
                tStyle.push(`${key}:${styleArr[]['value'].size.value}em;color:${styleArr.color.value};'`;)
            }
            var style = `style='font-size:${styleArr.size.value}em;color:${styleArr.color.value};line-height:${styleArr['line-height']['value']}'`;            */
            var style = `style='font-size:${styleArr.size.value}em;color:${styleArr.color.value};}'`;
            //alert('===>' + clQuestion.question.question + `\nstyle = ${style}`)
        }else{
            style = '';
        }
        
        var title = `${divPoints}<div  class="quiz-shadowbox-question" disabled><span ${style}>${expQuestionNumber}${question}</span>${comment1}</div>`;


        // add this question and its answers to the output    
       var output = [];
       var classCSS = `quiz_div_plugin_main ${quiz_css.slide}` + ((clQuestion.question.pluginName == 'pageBegin') ? " quiz_div_plugin_begin" : "");
       var PropositionsWwidth = 95;
        //---------------------------------------------------------------     
        if (clQuestion.question.hasZoom && clQuestion.question.zoom > 0){
            var htmlSlide = zoom_getCapsule(clQuestion.buildSlide(), clQuestion.slideNumber, 1, false);
        }else{
            var htmlSlide = clQuestion.buildSlide();
        } 
        
//alert(`hasZoom = ${clQuestion.question.hasZoom}`);
        
        output.push(
          `<div id="slide[${slideNumber}]" name="slide${slideNumber}"  class="${classCSS}" >
            <div class="quiz_plugin_question_main ${quiz_css.question}" >
                <div class="quiz_plugin_question">${title}</div>
                
            </div>
            
            <div class="quiz_plugin_propositions ${quiz_css.proposition}">
                <div id="${clQuestion.divMainId}" class="${clQuestion.typeName}" style='margin:auto;width:${PropositionsWwidth}%;'>${comment2}${htmlSlide}</div>
            </div>
          </div>`
        );       

    return output.join('');
}  



 /************************************************************************
  *   TESTE SI LE USER A REPONDU
  * ***********************************************************************/
  function isInputOk (){
//alert("isInputOk");
    var bolOk = false;

    const answerContainers = quizDivAllSlides.querySelectorAll('.answers');
    const answerContainer = answerContainers[globalCurrentSlideNumber];
    currentQuestion = quizard[globalCurrentSlideNumber];

    //-------------------------------------------------------

    bolOk = currentQuestion.isInputOk(answerContainer, globalCurrentSlideNumber);
    //-------------------------------------------------------

//alert("isInputOk===> " + currentQuestion.type + " | " + globalCurrentSlideNumber +  " | " + bolOk);

       return bolOk;

 }

/************************************************************************
 *  calcul le nombre de reponses, vraies ou fausses,
 *  faite par l'utilisateur pour permettre le passage au slide suivant
 * *********************************************************************/
  function countInputOk (){
//alert("isInputOk");
var bolOk = false;
var answerContainer;
 
//    var answerALLContainers = quizDivAllSlides.querySelectorAll('.answers');
    var reponses = 0;

    quizars.forEach( (currentQuestion, index) => {
//        var answerContainer = answerALLContainers[index];
        answerContainer = currentQuestion.answers;
        
        bolOk = false;
        //-------------------------------------------------------

            bolOk = currentQuestion.isInputOk(answerContainer, globalCurrentSlideNumber);
        //-------------------------------------------------------
        if (bolOk) reponses++;
    });

       return reponses;

 }
/**************************************************************************
 *   renvois les réponses OK pour chaque slide, cad celle qui donnent des points.
 * ************************************************************************/

 function getGoodReponses (currentQuestion){

      let reponseOk = currentQuestion.getGoodReponses();
      
//alert("getGoodReponses : " + reponseOk);

//        var obRep = document.getElementById(qdic.divLog);
//        obRep.style.display = "block";
       showDivById('quiz_div_log', quiz.showLog);    

       return reponseOk;

 }

/**************************************************************************
 *   renvois toutes les réponses pour chaque slide. Utilisé pour le develeoppement,
 *   ces réponses sont affichées en bas du formulaire pour faciliter les tests
 * ************************************************************************/

 function getAllReponses (currentQuestion){

    let reponseOk = "";
    //-------------------------------------------------------
    reponseOk = currentQuestion.getAllReponses();
    //-------------------------------------------------------
    showDivById('quiz_div_log', quiz.showLog);
    return reponseOk;

 }
 /**********************************************************************
  *  CALCUL DU SCORE MAXIMUM POUR CHAQUE QUESTION / SLIDE
  * ********************************************************************/
 function getScoreMinMax (currentQuestion){

      //score = quizard[currentQuestion].getScoreMinMax();
      score = currentQuestion.getScoreMinMax();
      //-------------------------------------------------------
       return score;
 }
 /**********************************************************************
  *  CALCUL DU SCORE MAXIMUM ET MINIMUM POUR CHAQUE QUESTION / SLIDE
  * ********************************************************************/
 function getAllScoreMinMax (){
    //currentQuestion = myQuestions[numQuestion];
    
    AllScoresMinMax = {min:0, max:0};
   
    quizard.forEach((clQuestion, index) => {
        var scoreMinMax = quizard.getScoreMinMax();
        AllScoresMinMax.max+= scoreMinMax.max;
        AllScoresMinMax.min+= scoreMinMax.min;
    });


        return AllScoresMinMax;
 }
 /************************************************************************
  *    CALCUL DES RESULTATS
  *    allSlide = true : calcul le score pour tous les slides
  *    allSlide = false ; calcul le score jusqu'au slide courant (utile en cas de retour arrière)
  * ***********************************************************************/
  function getAllScores (nextSlide = false){
    // gather answer containers from our quiz
    const answerContainers = quizDivAllSlides.querySelectorAll('.answers');

    var result = {repondu: 0,
                  score: 0,
                  duree: 0};

    // for each question...
    quizard.forEach((clQuestion, index) => {
    //console.log(`getAllScores => ${index} = ${clQuestion.getScoreByProposition()*1}`);
        if(index <= globalCurrentSlideNumber) {
          //alert ('getAllScores ===> ' +  index + " / " + globalCurrentSlideNumber);
          //result.repondu +=  clQuestion.getScore(answerContainers[index]);// ((points>0) ? points : 0;
          result.repondu  += (clQuestion.isInputOk( answerContainers[index]) ? 1 : 0);  
          //result.score  += clQuestion.points*1;  
          //result.score  += clQuestion.getScoreByProposition()*1;  
          result.score  += clQuestion.getScore()*1;  
          //alert(clQuestion.question.question + '->' + clQuestion.getScoreByProposition()*1);
          //clQuestion.getScore()*1;  
          //result.score  += clQuestion.points*1;
          /*
          if (clQuestion.isAntiseche && quiz.minusOnShowGoodAnswers != 0) {
              result.repondu  = 0;  
              result.score  -= quiz.minusOnShowGoodAnswers;  
          }
          */
        };
          
    });

    return result;
  }
  
 /************************************************************************
  *    CALCUL DES RESULTATS
  * ***********************************************************************/
  function getStatistiques (currentQuestion = null){
                        
    //Ajout de la question courante
    if(currentQuestion) {
        statsTotal.question_number = currentQuestion.question.questionNumber;
        statsTotal.question_min = currentQuestion.scoreMiniBP;
        statsTotal.question_max = currentQuestion.scoreMaxiBP; 
        statsTotal.question_points = currentQuestion.getScoreByProposition(0); 
        }
  alert(`getStatistiques : ${statsTotal.question_points}`)  
    return statsTotal;
}

//----------------------------------------------------------
  function submitAnswers(){
    currentQuestion = quizard[globalCurrentSlideNumber];
    currentQuestion.submitAnswers();
//alert ("submitAnswers");
//currentQuestion.showGoodAnswers(currentQuestion, quizDivAllSlides);
//       }
  }
//----------------------------------------------------------
  function showResults (){
    // gather answer containers from our quiz
    var answerContainers = quizDivAllSlides.querySelectorAll('.answers');
    //if(globalCurrentSlideNumber==0)updateOptions();
    // keep track of user's answers
//     let numCorrect = 0;
//     let numPoints = 0;
//     let points = 0;

//alert("showResults");
    var results = getAllScores();
    var currentQuestion = quizard[globalCurrentSlideNumber];
    if(currentQuestion.isQuestion){
        scoreCurrentSlide = "";
    }else{
        var score = currentQuestion.getScore();
        var scoreMaxi = currentQuestion.scoreMaxiQQ;
        scoreCurrentSlide = quiz_messages.resultThisSlide.replaceAll("{score}",score).replaceAll("{scoreMaxi}", scoreMaxi);  
    }
    //alert (scoreCurrentSlide);

    statsTotal.cumul_score = results.score;
    statsTotal.cumul_questions = results.repondu;

    var exp = quiz_messages.resultOnSlide;
    exp = exp.replaceAll("{reponses}", results.repondu)
             .replaceAll("{questions}", statsTotal.quiz_questions)
             .replaceAll("{points}", results.score)
             .replaceAll("{totalPoints}", statsTotal.quiz_score_maxi);
    //.replaceAll("{horloge}", horloge);


    //pour le dev ajout du type de question, en prod a desativer dans le formulaire du quiz
    if(quiz.showPlugin)
        exp += `<br><span style="font-size:1.2em;font-weight:800;">[ ${currentQuestion.question.pluginName} 
               | quiz_id = ${currentQuestion.question.quizId} 
               | quest_id = ${currentQuestion.question.questId} ]`; 
               //- ${currentQuestion.question.timestamp})</span>`;
    
    quizDivMessage.innerHTML = scoreCurrentSlide + "<br>\n" + exp;
    //resultsContainer.innerHTML = `resultat(${chrono}) : ${numCorrect} out of ${myQuestions.length} | points = ${numPoints}`;
    
       
  }

//----------------------------------------------------------
  function showFinalResults (){
    // gather answer containers from our quiz
    //var answerContainers = quizDivAllSlides.querySelectorAll('.answers');
    var results = getAllScores();
//console.log('showFinalResults => score = ' + results.score);
    statsTotal.cumul_score = results.score;
    statsTotal.cumul_questions = results.repondu;

    
  }


/* *********************************
*
* */
  function showGoodAnswers  (evt) {
    currentQuestion = quizard[globalCurrentSlideNumber];
//alert ("showAntiSeche => lMinMax = " + evt.target.id);
    currentQuestion.showGoodAnswers(currentQuestion, quizDivAllSlides);
    
    if (!quizard[globalCurrentSlideNumber].isAntiseche) {
        quizard[globalCurrentSlideNumber].isAntiseche = true;
    }
    showSlide(globalCurrentSlideNumber);
    //// this.blob(myQuestions[globalCurrentSlideNumber].question);
    //alert("showCurrentSlide");
    return true;
  }
  
/* *********************************
*
* */
  function showBadAnswers  (evt) {
    currentQuestion = quizard[globalCurrentSlideNumber];
//alert ("showAntiSeche => lMinMax = " + evt.target.id);
    
    currentQuestion.showBadAnswers(currentQuestion, quizDivAllSlides);
    
    if (!quizard[globalCurrentSlideNumber].isAntiseche) {
        quizard[globalCurrentSlideNumber].isAntiseche = true;
    }
    showSlide(globalCurrentSlideNumber);
    //// this.blob(myQuestions[globalCurrentSlideNumber].question);
    //alert("showCurrentSlide");
    return true;
  }
  
/* *********************************
*
* */
  function showTricheur  (evt) {
    currentQuestion = quizard[globalCurrentSlideNumber];
//alert ("showAntiSeche => lMinMax = " + evt.target.id);
    currentQuestion.showGoodAnswers(currentQuestion, quizDivAllSlides);
    
    if (!quizard[globalCurrentSlideNumber].isAntiseche) {
        quizard[globalCurrentSlideNumber].isAntiseche = true;
    }
    updateButton('quiz_btn_nextSlide', 1, null, 'showTricheur').click();
    //// this.blob(myQuestions[globalCurrentSlideNumber].question);
    return true;
  }
/* *********************************
* evenment onClick du bouton btnGotoSlide
* */
  function gotoSlide_old (evt) {
      var bolOk = false;
    var obGotoSlide = document.getElementById("quiz_goto_slide");
    var exp = obGotoSlide.value;
    obGotoSlide.value = ""; // raz : c'est juste un transfert de valeur
    
    if(!exp) {exp = prompt(quiz_messages.numSlideToGo);}    
    if(!exp) {return;}
    
    var numSlide = parseInt(exp);    
    
    if (Number.isInteger(numSlide)){
    //alert("numSlide : " + numSlide);
        showSlide(numSlide);
        bolOk = true;
      //alert("quiz-main => gotoSlide");
    }else{
      for (var h=0; h<quizard.length; h++){
          currentQuestion = quizard[h].question;
          if(currentQuestion.identifiant1 == exp){
              bolOk = true;
              showSlide(h); 
              break;
          }
      }
    }
    if (!bolOk) {showSlide(0);}
    //alert("gotoSlide : " + numSlide);
    //evt.stopPropagation();
    return false;
  }

async function gotoSlide(evt) {
    // Si c'est un événement de formulaire, on prévient le comportement par défaut
    if (evt && typeof evt.preventDefault === 'function') {
        evt.preventDefault();
    }

    var bolOk = false;
    var obGotoSlide = document.getElementById("quiz_goto_slide");
    var exp = obGotoSlide ? obGotoSlide.value : "";
    
    if (obGotoSlide) {
        obGotoSlide.value = ""; // raz : c'est juste un transfert de valeur
    }
    
    // Si le champ 'exp' est vide, on affiche notre <dialog> personnalisé
    if (!exp) {  
        // On attend la réponse de l'utilisateur grâce à 'await'
        const result = await afficherPrompt(quiz_messages.numSlideToGo || "Entrez le numéro ou l'identifiant du slide :", {
            'placeholder': 'N° ou identifiant du slide', 
            'background': '#D0D0D0',
            'textColor': 'blue' // (Attention: c'était 'color' dans votre essai, mais c'est 'textColor' dans les options)
        }); 

        console.log("Texte saisi :", result.text);
        console.log("Bouton cliqué :", result.button);

        // Si l'utilisateur a cliqué sur "Annuler" ou a fermé la fenêtre
        if (result.button === 'cancel' || !result.text) {
            exp = 0;
            //return false;
        }

        // On récupère le texte saisi
        exp = result.text;


        // Vous pouvez aussi traiter le bouton cliqué ici si besoin :
        if (result.button === 'gotoQuestion') {
            // Traitement spécifique pour ce bouton si nécessaire
            exp = '+' + exp;
        }
    }
    //----------------------------------------------------------------------
    if (!exp) { return false; }

    var numSlide = parseInt(exp, 10);    
    if ('+qQ*'.includes(exp[0])) {
        numSlide = parseInt(exp.substring(1), 10);    
        
        for (var h = 0; h < quizard.length; h++) {
            var currentQuestion = quizard[h].question;
            if (quizard[h].questionNumber * 1 == numSlide * 1) {
                bolOk = true;
                showSlide(h); 
                break;
            }
        }
    } else if (Number.isInteger(numSlide) && !isNaN(numSlide)) {
        showSlide(numSlide);
        bolOk = true;
    } else {
        for (var h = 0; h < quizard.length; h++) {
            var currentQuestion = quizard[h].question;
            if (currentQuestion.identifiant1 == exp) {
                bolOk = true;
                showSlide(h); 
                break;
            }
        }
    }
    
    if (!bolOk) { 
        showSlide(0); 
    }
    
    return false;
}



/* *********************************
* evenment onClick du bouton btnGotoSlide
* */
  function gotoSlideBegin (evt) {
    showSlide(0);   
    //evt.stopPropagation();
    return false;
  }

/* *********************************
*
* */
function reloadQuestion() {
    var clPlugin = quizard[globalCurrentSlideNumber];

    clPlugin.reloadQuestion(reloadOrg);
    showSlide(globalCurrentSlideNumber);
    //// this.blob(myQuestions[globalCurrentSlideNumber].question);
//setTimeout(sleep, 3000);   
    
    clPlugin.setFocus();
    return true;
}


/* *********************************
*
* */
  function showCurrentSlide  () {

        showFinalResults();
        showSlide_new();
        return true;
  }
 

  function showSlide (n) {
    //alert("showSlide : " + n);
    //onTimesUp()  ;  
    showSlide_new (n - globalCurrentSlideNumber);
    quizard[globalCurrentSlideNumber].setFocus();
    return true;
    
   }

  function showNextSlide () {
    quizDivChronos.stop();
    quizDivChronos.hide();

  //console.log("===>showNextSlide");
    //alert("showNextSlide");
    //if (globalCurrentSlideNumber > 0 && quiz.showResultPopup) event_show_popup_result(globalCurrentSlideNumber);
    //onTimesUp()  ;  
    showSlide_new(+1);
    quizard[globalCurrentSlideNumber].setFocus();

  }

  function showPreviousSlide () {
    //alert("showPreviousSlide");
    showSlide_new(-1);
    quizard[globalCurrentSlideNumber].setFocus();
    
  }
//--------------------------------------------------------------------

/* ***********************************************
*
*   function showSlide_new  (offset)
*   @ offset int : 0=current slide, >=1 next slide, <=1 previous slide
*
* */

/* ***********************************************
*
*   function showSlide_new  (offset)
*   @ offset int : 0=current slide, >=1 next slide, <=1 previous slide
*
* */

  function showSlide_new (offset=0) {
    var oldSlide = globalCurrentSlideNumber; //pour faciliter la lecture du code
    var oldClQuestion = quizard[oldSlide];
    var oldQuestion = quizard[oldSlide].question;        
    
    if(quiz.realignWindowPos){moveWindowPosTo('quiz_div_module_xoops');}
    //console.log("===>showSlide_new - offset=" + offset);
    //affichage du popup des solutions si offset > 0 uniquement
    if (oldSlide > 0 && quiz.showResultPopup && offset > 0) event_show_popup_result(oldSlide);
    //alert("showSlide_new : " + offset);

    var newSlide = oldSlide + offset;
    
    if (newSlide >= objAllSlides.length) {
        newSlide = objAllSlides.length-1;
        if (oldQuestion.timer>0) {
            submitAnswers();
        }else{alert('Erreur 1954')};
    }
    //alert(`c'est une question :\n oldSlide =  ${oldSlide}\n newSlide = ${newSlide}\n offset = ${offset}\n quizard.length = ${quizard.length } \n objAllSlides.length = ${objAllSlides.length}`);
    if (newSlide < 0) newSlide = 0;
    var isNewSlide = (oldSlide != newSlide);
    //actualisation du slide courant
    globalCurrentSlideNumber = newSlide; 
    
    objAllSlides[oldSlide].classList.remove('quiz_div_plugin_begin');
    //objAllSlides[oldSlide].classList.remove('quiz_div_plugin_question' + quiz.showResultAllways);
    objAllSlides[oldSlide].classList.remove('quiz_div_plugin_question0');
    objAllSlides[oldSlide].classList.remove('quiz_div_plugin_question1');
    
     if(oldQuestion.zoom > 0 && offset > 0) {
         zoom_moins_event(null, oldClQuestion.slideNumber);  
     }  

    
    //maj de la barre de progression
    if (quiz.showSlideBar){pb_setValue(newSlide + 1);}
    
    
        if (isNewSlide){
          //onTimesUp();
          showFinalResults();
          clearInterval(idSlideTimer);
          statsTotal.slideTimer = 0;
          idSlideTimer = 0;
          quizard[newSlide].onEnter();
          quizard[newSlide].setFocus();
          //updateButton (btnShowConsigne, ((quiz.consigneVisible) ? 1 : 3), null, 'showSlide_new');
          updateButton (btnShowConsigne, ((quizard[newSlide].question.showConsigne) == 1 ? 1 : 3), null, 'showSlide_new');
        }
    //----------------------------------------------
    // pour faciliter la lecture du code    
    //var firstSlide  = (newSlide === 0);
    //var lastSlide   = (newSlide === (objAllSlides.length-1));
    var secondSlide = (newSlide === 1); //en realité la premiere question normalement
    var isQuestion  = (quizard[newSlide].isQuestion);  
    //var startTimer  = (quizard[newSlide].name != 'pageBegin');  

    //arret de slideTime si on est  sur pageEnd
    //var bStopTimer  = (newSlide === (objAllSlides.length-1) && !quizard[newSlide].isQuestion);  
    bStopTimer=false;

    var newQuestion = quizard[newSlide].question;
    if(quiz.consigneMode == 1){
        //si le mode d'affichage de la consigne est "tooltip", afecte le contenu de la consigne au span enfant.
        let consigne = newQuestion['consigne'];
        //si la question n'a pas de consigne recupere la consigne du plugin
        if(!consigne) consigne = quiz_consignes[newQuestion['type']];    
        let obHelp = document.getElementById("quiz_consignes");
        if(obHelp) {obHelp.innerHTML = consigne;}
    }  
    //alert('updateButton')
  
   
    //est-que le quizTimer est activé et y-a-il un timer sur le slide;

    if (newQuestion.timer > 0 && idSlideTimer == 0 && (quiz.useTimer || newQuestion.startTimer) 
       && newQuestion.startTimer!= quiz_config.statTimerOff && !bStopTimer){
       
    //alert("start slide timer : |" + newQuestion.timer + "|");
        statsTotal.slideTimer = newQuestion.timer;
        
        //retiré du bouton pour être remplacer par chrono
/*
        if(quiz.timerInBtnNext == 1){
            btnNextSlide.innerHTML = `${quiz_messages.btnNext} (${statsTotal.slideTimer})`;
        }
        idSlideTimer = setInterval(updateSlideTimer, 1000);
        startChronometre(newQuestion.timer);
*/        
        
        if(isNewSlide){
            quizDivChronos.stopAndGo(newQuestion.timer);
        }
    }
    //----------------------------------------------
    //alert(`newSlide = ${newSlide}`)
    if (quiz.showReponsesBottom)
        QuizDivAnswersBottom.innerHTML = quizard[newSlide].getAllPropositions();
      
    var allowedGotoNextslide = (isInputOk() || !quizard[newSlide].isQuestion ||  quizard[newSlide].allowNextSlide)  ;
    //var allowedGotoNextslide = (isInputOk() || !quizard[newSlide].isQuestion) && oldSlide.allowNextSlide;
    //var bolOk = isInputOk() || !quizard[newSlide].isQuestion;
    //var allowedGotoNextslide = (bolOk &&  quiz.showSlideBar) || !quiz.showSlideBar;
    //------------------------------------------
    showDivById('quiz_div_start',  false);
    showDivById('quiz_div_message', quiz.showResultAllways);

    if(quizard[newSlide].name == 'pageBegin'){
        showSlide_pageBegin(newSlide);  
    }else if(quizard[newSlide].name == 'pageEnd'){
        //finalement affichage du bouton de soumlmission dans tous les cas
        //showSlide_pageEnd(newSlide, (newQuestion.timer == 0));   
        showSlide_pageEnd(newSlide, true);   
    }else if(!isQuestion){  //c'est donc une pageGroup ou pageInfo                  
        showSlide_group(newSlide,allowedGotoNextslide,bStopTimer);   

    }else{  //c'est une question
        showSlide_question(newSlide,allowedGotoNextslide,bStopTimer);   
    }
    newQuestion = quizard[newSlide];
    newQuestion.onUpdate(); 
    //showDivById('quiz_btn_submitAnswers', true);

   
  //alert("showSlide_new : " + offset);
    if (quiz.showResultAllways) {showResults()};
  //if (newSlide == 1 && quiz.showReponsesBottom)  updateOptions();  
    if (isNewSlide){
        quizard[newSlide].onFinalyse();
    }
   }
   
   
/* ******************************************

********************************************* */   
  function moveWindowPosTo (objId) {
  
var container = document.getElementById(objId);
        var newPos = container.offsetTop;
        //console.log('===> moveWindowPosTo : ' + newPos);
        window.scroll(0, newPos);
  }
  


/* ******************************************

********************************************* */   
  function showSlide_pageBegin (newSlide) {
//        objAllSlides[currentSlide].classList.remove('quiz_div_plugin_question');
    objAllSlides[newSlide].classList.add('quiz_div_plugin_begin');
        
        // c'est le premier slide - présentation du quiz
//         enableButton(btnPreviousSlide, 0);
//         enableButton(btnNextSlide, 0);
        //updateButton (btnPreviousSlide, 0, null, 'showSlide_pageBegin');
        //updateButton (btnNextSlide, 0, null, 'showSlide_pageBegin');
        updateButton (btnGotoSlidePageBegin, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_question');        

       if ( quiz_rgp.isAnonymous){        
            //enableButton (btnStartQuiz, 0);
            updateButton (btnStartQuiz, 0, null, 'showSlide_pageBegin');
            document.getElementById("quiz_pseudo").focus();
       }
          
       showDivById('quiz_div_message', false);
       showDivById('quiz_div_start', (!quiz.startBtnPosition));
       showDivById('quiz_btn_startQuiz', (!quiz.startBtnPosition)); //si true le bouton est dans le corps du slide, voir plugin page_end
       showDivById('quiz_btn_submitAnswers', false);

       showDivById('quiz_div_navigation', false);
       quizDivMessage.innerHTML = "";
               
  }
  
/* ******************************************

********************************************* */   
  function showSlide_pageEnd (newSlide, showBtnSubmit) {
        objAllSlides[newSlide].classList.add('quiz_div_plugin_begin');
    
        //c'est le dernier slide
        showFinalResults();
        //quizard[currentSlide].reloadQuestion();
        stopTimer();
        
//         enableButton(btnPreviousSlide, ((quiz.allowedPrevious && !quiz.useTimer) ? 1 : 0));
//         enableButton(btnNextSlide, 0);
        updateButton (btnPreviousSlide, ((quiz.allowedPrevious && !quiz.useTimer) ? 1 : 0), null, 'showSlide_pageEnd');
        updateButton (btnNextSlide, 0, null, 'showSlide_pageEnd');
        updateButton (btnGotoSlidePageBegin, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_question');
        
        showDivById('quiz_div_message', false);
        showDivById('quiz_div_start', (!quiz.submitBtnPosition));
        showDivById('quiz_btn_startQuiz', false);
        
        //soummission manuelle si showBtnSubmit=true cad currentQuestion.timer == 0
        if (showBtnSubmit) {        
            //si true le bouton est dans le corps du slide, voir plugin page_end
            showDivById('quiz_btn_submitAnswers', (!quiz.submitBtnPosition)); 
        }
//        showDivById('quiz_btn_submitAnswers', false); //si true le bouton est dans le corps du slide, voir plugin page_end
        //enableButton(btnSubmit, ((quiz.submitBtnPosition) ? 1 : 3));
        showDivById('quiz_div_navigation', false);       
  }
/* ******************************************

********************************************* */   
  function showSlide_group(newSlide,allowedGotoNextslide,bStopTimer) {

        objAllSlides[newSlide].classList.add('quiz_div_plugin_question' + quiz.showResultAllways);

        showDivById('quiz_div_navigation', true);       

        //alert("premiser slide");
        //c'est le 1er slide de question - démarage du chrono - le premier slide est le 0
        //au cas ou le bouton précédent est ctivé evite de ralancer le chrono
        if (idQuizTimer == 0 ) idQuizTimer = startTimer();

        

        //updateButton (btnPreviousSlide, ((quiz.allowedPrevious && quizard[globalCurrentSlideNumber].question.timer == 0 && !quiz.useTimer) ? 1 : 0), null, 'showSlide_group');
        updateButton (btnPreviousSlide, ((quiz.allowedPrevious ) ? 1 : 0), null, 'showSlide_group');
        updateButton (btnNextSlide, ((allowedGotoNextslide && globalCurrentSlideNumber != objAllSlides.length-1) ? 1 : 0), null, 'showSlide_group');
        
        updateButton (btnReloadAnswers, (quiz.showReloadAnswers ? 0 : 3), null, 'showSlide_group');
        updateButton (btnShowGoodAnswers, (quiz.showGoodAnswers ? 0 : 3), null, 'showSlide_group');
        updateButton (btnShowBadAnswers, (quiz.showBadAnswers  ? 0 : 3), null, 'showSlide_group');
        updateButton (btnTricheur, (quiz.showTricheur ? 1 : 3), null, 'showSlide_question');
        updateButton (btnGotoSlide, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_group');
        updateButton (btnGotoSlideBegin, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_group');
        updateButton (btnShowModeNormal, (quiz.btnShowModeNormal  ? 1 : 3), null, 'showSlide_question');
        
        if(bStopTimer){stopTimer();}
        
  }
/* ******************************************

********************************************* */   
  function showSlide_question(newSlide,allowedGotoNextslide,bStopTimer) {
        objAllSlides[newSlide].classList.add('quiz_div_plugin_question' + quiz.showResultAllways);
        //au cas ou l'appel aurait été fait pa l'appel de gotoSlide externe à l'objet
        showDivById('quiz_div_navigation', true);       

        //alert("premiser slide");
        //c'est le 1er slide de question - démarage du chrono - le premier slide est le 0
        //au cas ou le bouton précédent est activé evite de ralancer le chrono
        if (idQuizTimer == 0 ) {idQuizTimer = startTimer();}

        //updateButton (btnPreviousSlide, ((quiz.allowedPrevious && !quiz.useTimer && globalCurrentSlideNumber != 0) ? 1 : 0), null, 'showSlide_question');
        updateButton (btnPreviousSlide, ((quiz.allowedPrevious && globalCurrentSlideNumber != 0) ? 1 : 0), null, 'showSlide_question');
        updateButton (btnNextSlide, ((allowedGotoNextslide && globalCurrentSlideNumber != objAllSlides.length-1) ? 1 : 0), null, 'showSlide_question2');
        //updateButton (btnNextSlide, allowedGotoNextslide, null, 'showSlide_question-' + getRandom(100));

        updateButton (btnReloadAnswers, (quiz.showReloadAnswers ? 1 : 3), null, 'showSlide_question');
        updateButton (btnShowGoodAnswers, (quiz.showGoodAnswers ? 1 : 3), null, 'showSlide_question');
        updateButton (btnShowBadAnswers, (quiz.showBadAnswers  ? 1 : 3), null, 'showSlide_question');
        updateButton (btnTricheur, (quiz.showTricheur ? 1 : 3), null, 'showSlide_question');
        updateButton (btnShowModeNormal, (quiz.showModeNormal ? 1 : 3), null, 'showSlide_question');
        updateButton (btnGotoSlide, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_question');
        updateButton (btnGotoSlideBegin, (quiz.showGoToSlide  ? 1 : 3), null, 'showSlide_question');
        updateButton (btnShowModeNormal, (quiz.btnShowModeNormal  ? 1 : 3), null, 'showSlide_question');
        
        
        

        if(bStopTimer){stopTimer();}
//alert("showSlide_question : " + newSlide);        
  }

  /**************************************************************
   *  TIMER : mise à jour du délai de la question et passage à la suivante si dépassé
   * ************************************************************/
  function updateSlideTimer (){
     currentQuestion =  quizard[globalCurrentSlideNumber];

     var obSlideTimer = document.getElementById("question" + globalCurrentSlideNumber + "-slideTimer");
     //var obSlideTimer = document.getElementById("question" + currentQuestion.questionNumber + "-slideTimer");
     if(obSlideTimer) {obSlideTimer.innerHTML = statsTotal.slideTimer;}
//      if(!obSlideTimer) alert("obSlideTimer pas trouvé");
//      obSlideTimer.innerHTML = statsTotal.slideTimer;
    
    //ajout du timer dans le bouton "next"
    if(statsTotal.slideTimer >= 0 && quiz.timerInBtnNext == 1){
        btnNextSlide.innerHTML = `${quiz_messages.btnNext} [${statsTotal.slideTimer}]`;
//        alert ('updateSlideTimer - ' + btnNextSlide.innerHTML);
    } else{
        btnNextSlide.innerHTML = quiz_messages.btnNext;
    }
                                              

      //passage a la question suivante si le timer est a zéro
      if (statsTotal.slideTimer < 0){
         clearInterval(idSlideTimer);
         //onTimesUp();
         idSlideTimer = 0;
         showNextSlide();
      }
      
      statsTotal.slideTimer --;
      //alert("slideTimer = " + statsTotal.slideTimer);
  }


  //----------------------------------------------------------------
  function updateQuizTimer (){
    statsTotal.cumul_timer = Math.floor((Date.now() - statsTotal.begin_timer) / 1000);
    if(quizDivHorloge){
        quizDivHorloge.innerHTML = formatChrono(statsTotal.cumul_timer);
    }
  }
  
  function startTimer () {
    idQuizTimer = setInterval(updateQuizTimer, 1000);
    statsTotal.begin_timer = Date.now();
    return idQuizTimer;
  }
  
  function stopTimer () {
    if(idQuizTimer != 0){
        clearInterval(idQuizTimer);
    }
  }


/*****************************************************************
 *    FUNCTION EVENEMENT
 * ****************************************************************/

  function testClick () {
    a = getRandom(100);
    alert("testClick : " + a);
  }

  function eventList_delItem (e) {
    a = getRandom(100);
    alert("eventList_delItem : " + a);
  }

 
/* ***********************************************
*
* */
  function eventList_init () {
   //alert("testClick : " + tEvents[0].id + " - "  + tEvents[0].evnt + " - " + tEvents[0].fnc);


    tEvents.forEach(
      (ev, evNumber) => {
      ObEvent = document.getElementById(ev.id);
     // alert(ObEvent);
    //alert("eventList_init : " + ObEvent.id + " : " + ev.id + " - "  + ev.event + " - " + ev.fnc);
      ObEvent.addEventListener(ev.event, ev.fnc);

/*
*/
    })

  }

 
/* ***********************************************
*
* */

function event_show_popup_result(slideNumber) {
//alert("event_show_popup_result");
    
     var currentQuestion = quizard[slideNumber];

    if (!currentQuestion.isQuestion) {
        return false;
    } 
    
     var divDisabledAll = document.getElementById('quiz_div_disabled_all');     
    getStatistiques(currentQuestion);
/*
    'min':this.scoreMiniBP, 
    'max': this.scoreMaxiBP, 
    'nbGnswers' : 0,
    'nbGoodAnswers' : 0,
    'points': this.getScoreByProposition(0),
*/     

    if (statsTotal.question_points == statsTotal.question_max){
        var emoji = 'emoji_icon_01.png';
        var message = quiz_messages.emoji_text_01;
    }else if (statsTotal.question_points == statsTotal.question_min){
        var emoji = 'emoji_icon_00.png';
        var message = quiz_messages.emoji_text_00;
    } else{
        var emoji = 'emoji_icon_02.png';
        var message = quiz_messages.emoji_text_02;
    }
    document.getElementById('quiz_popup_emoji_icon').src= `${quiz.url}/images/emoji/${emoji}`;
    document.getElementById('quiz_popup_emoji_text').innerHTML = message;
     //quiz_div_popup_results_emoji
     
    document.getElementById('quiz_div_popup_quest').innerHTML = currentQuestion.question.question;     

     

    var divScore = document.getElementById('quiz_div_popup_footer');
    if(divScore){
         msg2 = quiz_messages.popupScore.replace("{points}", statsTotal.question_points);
         msg2 = msg2.replace("{max}", statsTotal.question_max);
        document.getElementById('quiz_div_popup_points').innerHTML = msg2;

       
         msgScore =  quiz_messages.popupScoreCumule.replace("{nbReponses}", statsTotal.question_number);
         msgScore =  msgScore.replace("{nbQuestions}", statsTotal.quiz_questions);    
         msgScore =  msgScore.replace("{score}", statsTotal.cumul_score);    
         msgScore =  msgScore.replaceAll("{total}", statsTotal.quiz_score_maxi);    
         document.getElementById('quiz_div_popup_score').innerHTML = msgScore;
    }
    
    //var ans = getAllReponses(currentQuestion); //JJDai
    var ans = currentQuestion.getAllReponses();
    document.getElementById('quiz_div_popup_answers').innerHTML = ans;
     
     divDisabledAll.style.visibility = "visible";    
     return true;
}


  /**************************************************************
   *       FONCTIONS GENERALES
   * ************************************************************/
 function change_theme(){
  var ttheme=["default",
                 "grey1",
                 "blue",
                 "blue2",
                 "green",
                 "green2",
                 "purple",
                 "purple2",
                 "red",
                 "red2",
                 "saumon",
                 "saumon2",
                 "yellow",
                 "yellow2",
                 "braun2",
                 "France",
                 "allBlack"];



    var index = getRandom(ttheme.length -1);
    return ttheme[index];

 }


 
/* ***********************************************
*
* */
 function showDivById (id, etat=0){
    return showDivObj(document.getElementById(id), etat);
 }
/* ***********************************************
*
* */
 function showDivObj (obDiv, etat=0){
// this.blob(id); //JJDai
    if(!obDiv) {
        alert(`showDivById : |${id}| n'existe pas`);
        return false;
    }
    obDiv.style.display = (etat == 1) ? "inline-block" : "none";
    return true;
 }
/* ***********************************************
*
* */
 function showDivByName (name, etat=0){
// this.blob(id); //JJDai
    var obs = document.getElementsByName(name);
    obs.forEach((obDiv, index) => { 
    //alert(obDiv.getAttribute("name") +"-"+ index);
       obDiv.style.display = (etat == 1) ? "block" : "none";
    })
 }

/* ***********************************************
*
* */
function getArrayIndex(firstValue, lastValue, bShuffle = true){
    var tIndex = [];
    //alert("getArrayIndex : " + firstValue + " / " + lastValue);
    for(var h = firstValue; h <=lastValue; h++){
        tIndex.push(h);
    }
    if(bShuffle){
        tIndex =  shuffleArray(tIndex);
    }
    return tIndex;
}
/* ***********************************************
*
* */
function shuffleMyquiz () {
    //rechercher des groupes
    var i = 0;
    var j = 0;
    var allGroups = [];
    var newGroupe = true;
    
    //recherchez les groupes si il existent
    for(var h = 0; h < myQuestions.length; h++){
        //console.log ("pluginName = " + myQuestions[h].pluginName);
        if (myQuestions[h].pluginName == "pageGroup" | myQuestions[h].pluginName == "pageEnd"){
            if ( i > 0){
                var newGroups = myQuestions.slice(i,j+1);
                allGroups.push(newGroups);
            }
            i = h;
            j = i;
        }else if (i > 0){
            j = h;
        }
    }
    //console.log("++++++++++++++++++++++++++++++++++++++++++++");
    //---------------------------------------------------------------
    if(allGroups.length == 0){
        var newQuestions = [];
        var tIndex = getArrayIndex(1, myQuestions.length-2);
        newQuestions.push(myQuestions[0]);
        
        for(var h = 0; h < tIndex.length; h++){
            var index = tIndex[h];
            newQuestions.push(myQuestions[index]);
        }
        newQuestions.push(myQuestions[myQuestions.length-1]);
        
    }else{
            //un ou plusieurs groupes
        var nbq = 0;
        allGroups = shuffleArray(allGroups);    
        var newQuestions = [];
        newQuestions.push(myQuestions[0]);    
        
        for(var h = 0; h < allGroups.length; h++){
            //console.log(`groupe ${h} - nb questions = ${allGroups[h].length} - ${allGroups[h][0].pluginName} - ${allGroups[h][0].question}`);
            nbq += allGroups[h].length;
            
            var newgroup = allGroups[h].slice(1,allGroups.length);
            newgroup = shuffleArray(newgroup);
            newgroup.unshift(allGroups[h][0]);   
            //newQuestions.push(newgroup);     
            newQuestions = newQuestions.concat(newgroup);
        }
          newQuestions.push(myQuestions[myQuestions.length-1]);    
        
        //console.log(`shuffleMyquiz - nb groups = ${allGroups.length} - nbq = ${nbq} <=> ${myQuestions.length}`);
        //console.log("===========================================")
    }
    
    
    //--------------------------------------------------------

    myQuestions = newQuestions;
    return true;
}

/* ***********************************************
*
  function getMessage (message, message2="", sep=" - "){

       if(message in quiz_messages){
            newMessage = quiz_messages[message];
       }else{
            newMessage = message;
       }
       
       if (message2 != "" && message2  in quiz_messages){
            newMessage += sep +  quiz_messages[message2];
       }else if(message2 != ""){
            newMessage +=  sep +  message2;
       }
       
       return newMessage;
  }
* */

 //------------------------------------------------------------------------
function startQuiz(){
    if(quiz.full_screen){
        activerPleinEcran();
    }
    showNextSlide();
}


/*****************************************************************
 *    INITIALISATION DES VARIABLES
 * ****************************************************************/


const tEvents = [];

/**************************************************************
 *     GENERATION DU QUIZ
 * ************************************************************/
//    quiz.theme = change_theme(); //changement aleatoire du theme utilisé pour les tests
    if (quiz.shuffleQuestions) {shuffleMyquiz();}
    buildQuiz();
//eventList_init();

/*****************************************************************
 *    INITIALISATION DES OBJETS APRES CONSTUCTION DU QUIZ
 * ****************************************************************/

  const quizDivAllSlides = document.getElementById('quiz_div_all_slides');
  const quizDivMessage = document.getElementById('quiz_div_message');

//  const btnContinue = document.getElementById('quiz_btn_continue');
  const btnSubmit = document.getElementById('quiz_btn_submitAnswers');
  const btnPreviousSlide = document.getElementById('quiz_btn_previousSlide');
  const btnNextSlide = document.getElementById('quiz_btn_nextSlide');
  const btnStartQuiz = document.getElementById('quiz_btn_startQuiz');
  //const btnEndQuiz = document.getElementById('quiz_btn_endQuiz');
  const btnReloadAnswers = document.getElementById('quiz_btn_reload_answers');
  const btnShowGoodAnswers = document.getElementById('quiz_btn_show_good_answers');
  const btnTricheur = document.getElementById('quiz_btn_show_tricheur');
  const btnShowBadAnswers = document.getElementById('quiz_btn_show_bad_answers');
  const btnGotoSlide = document.getElementById('quiz_btn_goto_slide');
  const btnGotoSlidePageBegin = document.getElementById('quiz_btn_goto_slide_page_begin');
  const btnGotoSlideBegin = document.getElementById('quiz_btn_goto_plugin_begin');
  const btnShowModeNormal = document.getElementById('quiz_btn_mode_normal');  
  const quizDivHorloge = document.getElementById('quiz_div_horloge');
  
    //---------------------------------------------------
  const dialog = document.getElementById('customPrompt');
  const input = document.getElementById('promptInput');
  const openBtn = document.getElementById('openPromptBtn');
  const cancelBtn = document.getElementById('cancelBtn');

  cancelBtn.addEventListener('click', () => {
      dialog.close('cancel'); // Ferme le dialog avec la valeur 'cancel'
  });


    
    //---------------------------------------------------
    // creation du component chronos et ajout de l'evenement de fin
    quizDivChronos = document.getElementById('quiz_chronos');
    // On attend que le composant "chronos-component" soit totalement enregistré par le navigateur
    customElements.whenDefined('chronos-component').then(() => {
      // Maintenant on est sûr à 100% que la classe et ses méthodes existent !
      //quizDivChronos.start(10);
      quizDivChronos.hide();
    });

/* ****************************************************
* 
* ***************************************************** */
quizDivChronos.addEventListener('times-up', (e) => {
  console.log("Le temps est écoulé ! Temps restant :", e.detail.timeLeft);
  if(globalCurrentSlideNumber >= (quizard.length-1)){
        //const btnSubmit = document.getElementById('quiz_btn_submitAnswers');  
        //cas particulier du dernier slide    
        quiz_show_avertissement (quiz_messages.submitResults, 5, null, -1);
 }else{
    let clCurrentSlide = quizard[globalCurrentSlideNumber];
    let options = clCurrentSlide.question.options;
    if (options.msg_nextslide_duree > 0 && options.msg_nextslide_gotonext){
        quiz_show_avertissement (options.msg_nextslide_looser, options.msg_nextslide_duree, {'background':options.msg_nextslide_bgLooser}, true);
    }else if(!clCurrentSlide.question.isQuestion){
        quiz_show_avertissement (quiz_messages.goToNextSlide2, 5, null, true);
    }else if (options.msg_nextslide_duree > 0){
        quiz_show_avertissement (quiz_messages.goToNextSlide1, options.msg_nextslide_duree , {'background':options.msg_nextslide_bgLooser}, true);
    }else{ 
        quiz_show_avertissement (quiz_messages.goToNextSlide1, 5, null, true);
    }
  }
});
//---------------------------------------------------
  
  //const resultsContainer = document.getElementById('results');
  const QuizDivAnswersBottom = document.getElementById('quiz_div_answers_bottom');
  const quizDivLog = document.getElementById('quiz_div_log');  
  const btnShowConsigne = document.getElementById('quiz_btn_show_consigne');

//  btnContinue.addEventListener("click", event_hide_popup_result);
  btnSubmit.addEventListener('click', submitAnswers);
  btnPreviousSlide.addEventListener("click", showPreviousSlide);
  btnNextSlide.addEventListener("click", showNextSlide);
  btnStartQuiz.addEventListener("click", startQuiz);
  //btnEndQuiz.addEventListener("click", submitAnswers);
  btnReloadAnswers.addEventListener('click', reloadQuestion);
  btnShowGoodAnswers.addEventListener('click', showGoodAnswers);
  btnShowBadAnswers.addEventListener('click', showBadAnswers);
  btnTricheur.addEventListener('click', showTricheur);
  btnGotoSlide.addEventListener('click', gotoSlide);
  btnGotoSlidePageBegin.addEventListener('click', gotoSlide);
  btnShowModeNormal.addEventListener('click', basculerPleinEcran);
  btnGotoSlideBegin.addEventListener('click', gotoSlideBegin);
  
  quizDivAllSlides.addEventListener("click", showCurrentSlide);
  quizDivAllSlides.addEventListener("input", showCurrentSlide);
  //quizDivAllSlides.addEventListener("onmouseover", showCurrentSlide);
  //quizDivAllSlides.addEventListener("onDrop", showCurrentSlide);
  //quizDivAllSlides.addEventListener("change", showCurrentSlide);


  // Pagination
  const objAllSlides = document.querySelectorAll(".quiz_div_plugin_main");
  let idSlideTimer = 0;
  let idQuizTimer = 0;
  // Show the first slide

  // Event listeners



  //quizDivAllSlides.addEventListener("keypress", showCurrentSlide);


//      const quizmaker = document.getElementById('quizmaker');
//   quizmaker.addEventListener("onclick", testClick);






/**********************************************************************
 *     AFFICHAGE DU PREMIER SLIDE ET LANCEMENT DU CHRONO
 * ********************************************************************/
 //alert('start');
    if (!quizIsStarted){
        globalCurrentSlideNumber = 0;
        showSlide(globalCurrentSlideNumber);
        quizIsStarted = true;
    }
  //startTimer();
  //initTimer(64,80,80,14);
  initTimer_for_quiz(quiz.showTimer, quiz.timerSize, 0);
  //initTimer_for_quiz(4,48,14);
  //startChronometre(25);
    

})();
//const zzz = new theQuiz();
