 /*******************************************************************
  *                     _Plugin_Prototype
  * *****************************************************************/
class Plugin_Prototype{
name = "Plugin_Prototype";  
isQuestion = true;
divMainId = "";
question = Object;
typeName = '';
slideNumber = 0;     // numero du slide y compris les pageBegin, pageEnd, pageGroup et page Info
questionNumber  = 0; //numero des slide question uniquement
timer = 0;
scoreMiniBP = 0;
scoreMaxiBP = 0;
points = 0;
reponseOk = 0;
isAntiseche = false;
data  = [];
focusId = '';
boolDog = false;
isZoomed = false;
isLettrine = false;
allowNextSlide = true;

stats = {
      scoreMin:  0,
      repondu:   0,
      score:     0
    };
//---------------------------------------------------
 constructor(question = null, slideNumber = 0, className='') {
//alert('ptototype : ' + this.typeName);

    this.name = question.type;
    this.question = question;
    this.typeName =  (className) ? className : question.type;
    //this.pluginName = question.type;
    this.isQuestion = (question.type.substring(0, 4) != 'page');         
//alert(`constructor - ${question.type} - ` + ((this.isQuestion) ? 'oui' : 'non'));    

    this.slideNumber = slideNumber;
    this.divMainId =  this.getId('main');//mais apres affectation de slideNumber si même id    

    this.getOptionsDefaults();
    this.proto_initSlide();
    this.prepareData();
//    this.computeScoresMinMax();
//alert(this.typeName)    
    }
    
/* **********************************************************
*
************************************************************* */
zzzzz(){
    return this.isZoomed;
}
  
/* **********************************************************
Initialise toutes les données communes à tous les plugins
Appelé pour chaque slide à la fin du chargement du html
contrairement a "prepareData" qui n'accède pas encore au DOM
permet de finaliser l'initialisation du slide en accedant au DOM construction

************************************************************* */
proto_initSlide (){

    var currentQuestion = this.question;
    var ans = null;
    var points = 0;
 
    //calcul des points min et max standarts
    for(var k in currentQuestion.answers){
        ans = currentQuestion.answers[k];
        //identifiant global du slide , contient le nom du plugin et le numero du slide tout slide compris 
        //pour eviter tout conflit entre slide
        ans.index = k;
        ans.ansId = this.getId("ans",k);
        ans.name  = this.getName('ans');
        ans.points = ans.points*1;
        
        //recupe des points pour chaque propositions et s'assure que c'est un numérique
        points = (ans.points) ? ans.points*1 : 0;    
        if(points > 0){
            ans.isOk = true;
            this.scoreMaxiBP += points;
            
         }else{
            ans.isOk = false;
            this.scoreMiniBP -= points;
        } 

        //decodage de chaque proposition (answer)                
        ans.proposition = decodeHTMLEntities(ans.proposition);
    }   

    this.initMinMaxQQ(0);
    this.blob(`===>computeScoresMinMax BP [1] - ${this.getName()}: ${this.scoreMaxiBP}   - ${this.scoreMiniBP}`, true);
    this.blob(`===>computeScoresMinMax QQ [2] - ${this.getName()}: ${this.scoreMaxiQQ} - ${this.scoreMiniQQ}`, true);
    return true;


}
/* **********************************************************
Initialise toutes les données communes à tous les plugins
modeDeCalcul:
0 : mode standart
1 : force les points défini au niveau de la question plutot qu'au niveau des propositions
2 : force le cacul spécifique défini dans le plugin
************************************************************* */
initMinMaxQQ (modeDeCalcul = 0){
    var currentQuestion = this.question;
    
    switch(modeDeCalcul){
    
        //les propositions n'ont pas de points attribué,
        //on recupere le nombre de points attribué à la question
        case 1 :
            this.scoreMaxiBP = currentQuestion.points;
            this.scoreMiniBP = 0;
            break;
            
        //le plugin a un mode de calcul spécifique,
        //on appelle la fonction computeScoresMinMaxByProposition du plugin
        case 2 :
            this.computeScoresMinMaxByProposition();
            break;
            
        //dans tous les autres cas on utilise le calcul fait dans proto_initSlide    
        default: break;
    }
    
    //si c'est le score de la question qui prime
    if(currentQuestion.points*1 > 0){
//alert(`currentQuestion.points = ${currentQuestion.points}`)
          this.scoreMaxiQQ = currentQuestion.points*1;
          this.scoreMiniQQ = 0;
    }else{
          this.scoreMaxiQQ = this.scoreMaxiBP;
          this.scoreMiniQQ = this.scoreMiniBP;
    }     
}

/* **********************************************************

************************************************************* */
getObDivMain (){
    return document.getElementById(this.divMainId);
}

/* *******************************************
* getName : renvoi le nom utilisé pour l'attribut name des objets du dom
* @ return: nom pour l'attribut "name"
* ********** */
getName (suffix1 = null, suffix2 = null){
    var idn = `question-${this.slideNumber}`;    //  -${this.name}
    if (suffix1 != null)  {idn += '-' + suffix1};
    if (suffix2 != null)  {idn += '-' + suffix2};
    return idn;
}

/* *******************************************
* getId : renvoi un id unique composé de getName et d'un index pour l'attribut id des objets du dom
* @index : string
* @ indexElement : integer // permet d'identifier des sous élément d'un ensemble ex: image d'un div principal
* @ return : string pour l'attribut "id"
* ********** */
getId (uid, indexElement = null){
    return this.getName(uid, indexElement);
}

/* *******************************************
*
* ********** */
getScoreInfos (){
    return {'question_min': this.scoreMiniBP, 
            'question_max': this.scoreMaxiBP, 
            'question_points': this.getScore(), // this.getScoreByProposition(0), 
            'quiz_nb_answers' : 0,
            'quiz_nb_questions' : 0,
            'quiz_score': 0,
             };
}
//---------------------------------------------------
 buildSlide (bShuffle = true){
     return this.getInnerHTML(bShuffle);
}
 
/* ************************************
*
* **** */
getInnerHTML(bShuffle = true){}

/* **********************************************************

************************************************************* */
getChildById(id){
    return document.getElementById(id);
    
    //return document.getElementById(this.divMainId).getElementById(id);
}
/* **********************************************************

************************************************************* */
// getQuerySelector (selector){
//     return document.getElementById(this.divMainId).querySelectorAll(selector);
// }
/*********************************************
 * extra a utiliser avec checked par exemple  
 * **** */
getQuerySelector(balise, name = "", typeObj = "", extra="", extra2 = "")
{ 
    var selector = balise;
    
    if (name != '') selector += `[name=${name}]`;    
    if (typeObj != '') selector += `[type=${typeObj}]`;    
    
    if (extra != '') {
        if (extra[0] == "["){
            selector += `${extra}`    
        }else{
            selector += `:${extra}`    
        }
    }
    if (extra2 != '') {
        if (extra2[0] == "["){
            selector += `${extra2}`    
        }else{
            selector += `:${extra2}`    
        }
    }

    return document.getElementById(this.divMainId).querySelectorAll(selector);
}

/* **********************************************************

************************************************************* */
getOptionsDefaults (){
    var currentQuestion = this.question;
    
    if(!currentQuestion.options){
        currentQuestion.options = Object.create(currentQuestion.optionsDefault);
        return true;
    }
    
    var arr = [];
    var keys = Object.keys(currentQuestion.optionsDefault);    
    keys.forEach((key, index) => { 
        if(currentQuestion.options[key]){
            arr[key] = currentQuestion.options[key];
        }else{
            arr[key] = currentQuestion.optionsDefault[key];
        }
    
    });            
    currentQuestion.options = Object.create(arr);
    return true;
 }
//---------------------------------------------------
initSlide (){return false;}
//---------------------------------------------------
build_footer (){
    return "<center>construction du footer</center>";
 }
//---------------------------------------------------
submitAnswers(){return false;}

/* *******************************************
* prepareData : prépare les données dns le tableau data pour faciliter les traitements
* @ return: null
* ********** */
prepareData(){}

/* *******************************************
* computeScoresMinMaxByProposition : calcul les scores minimum et maximum dans min et max
* @ return: null
* ********** */
computeScoresMinMaxByProposition(){return 0;}

/* ***************************************
*
* *** */
getImageUrl(){
    var currentQuestion = this.question;
    if(currentQuestion.image){
        return `${quiz_config.urlQuizImg}/${currentQuestion.image}`;
    }else{
        return '';
    }
}

/* ***************************************
*
* *** */
getImage(isLettrine = null){
    var name = this.getName();
    var currentQuestion = this.question;
    if (!currentQuestion.image) {return '';}

    //alert(currentQuestion.image_style);
    //var obStyle = Object.create(currentQuestion.image_style);
    //var obStyle = JSON.parse(JSON.stringify(currentQuestion.image_style));
    var obStyle = JSON.parse(currentQuestion.image_style);
    
    
    if(isLettrine) {this.isLettrine = true;}  
    //affectation de valeur par defaut pour palier au quiz qui qui n'aurait pas été regéné après maj des questions
    //this.isLettrine = (obStyle.lettrine)       ? obStyle.lettrine.value*1 : 0;
    this.imgHeight   = (obStyle.height)         ? obStyle.height.value*1 : 120;
    //alert(`this.imgHeight = ${this.imgHeight}`)
    //var imgHeight   = (obStyle.height)         ? obStyle.height.value : 120;
    var borderRound = (obStyle.borderRound)    ? obStyle.borderRound.value   : 8;
    var shadowColor = (obStyle.shadowColor)    ? obStyle.shadowColor.value.toUpperCase() : '#000000';
    var shadowOffset = (obStyle.shadow_offset) ? obStyle.shadow_offset.value : 8;
    
    
    
    //alert(obStyle.join("\n"));
    //alert(obStyle.height.value + "=" + obStyle.shadow.value);
    
    //alert(`lettrine = ${obStyle.lettrine.value}`);
    //if(obStyle.lettrine) (this.isLettrine = (obStyle.lettrine.value*1 == 1));
//this.isLettrine=false;       
    var imgStyle = `height:${obStyle.height.value}px;max-width:800px;`;   
    if(this.isLettrine) {
        imgStyle += 'float:left;margin:0px 16px 12px 0px;';
    }

    
    if(shadowColor != '#FFFFFF' && shadowOffset != 0){
        imgStyle += `box-shadow: ${shadowOffset}px ${shadowOffset}px 5px ${obStyle.shadow.value};`;
    }
    
    imgStyle += `border-radius:${borderRound}px;`;
    
    //---------------------------------------------
    if(this.isLettrine){
        return `<img src="${quiz_config.urlQuizImg}/${currentQuestion.image}" class='' alt="" title="" style="${imgStyle}">`;
    }else{
        return `<center><img src="${quiz_config.urlQuizImg}/${currentQuestion.image}" class='' alt="" title="" style="${imgStyle}"></center>`;
    }
        
}
/* ***************************************
*
* *** */
isImage(){
    return this.question.image;
}

getBackground(){
//alert(quiz.background);
    var currentQuestion = this.question;

    if(currentQuestion.background){
        var background = currentQuestion.background;
    }else if(quiz.background){
        var background = quiz.background;
    }else{
        return false;
    }
    
    var url = `url(${quiz_config.urlQuizImg}/${background})`;
    var obDiv = document.getElementById(this.getId('main')).parentNode;
    obDiv.style.backgroundImage = url;
    
    var obDiv = document.getElementById(this.getId('main')).parentNode.parentNode;
    obDiv.style.backgroundImage = url;
    
    //var obDiv1 = obDiv.firstChild;
    //obDiv1.style.backgroundImage = url;
}

/* ***************************************
*
* *** */
showConsigne(){
    //let currentQuestion = this.question;
    //let options = this.question.options;
    let styleArr = {'alignment':'left','fontSize':'1.1em','showGauge':true, 'top': '0px', 'background' : quiz.consigneBackground};
    let duree = this.question.previewConsigne;        
              
    //if(options.consigneMode*1 > 0){
        this.showDialogConsigne = false;
        //quizDivChronos.startDiffere(dureensigne, currentQuestion.timer, true);
        quizDivChronos.suspendreChrono(duree, 'red');
        //quizDivChronos.sleepChrono(duree, 'red');
        QuizMaker.MessageManager.show(quiz_consignes[this.name], duree, '', styleArr, this.isZoomed);


        document.body.addEventListener("messageManagerEvents", (e) => {
            if(e.detail.action == "closeDialog"){
            //if(e.detail.action == "manualClose" || e.detail.action == 'gaugeFinished'){
            quizDivChronos.restartChrono();
            }
        });

    //}
//displayBtnConsigne(false);                

}

/* ***************************************
*show_avertissement_WL : affiche le messaage winer ou looser selon
*                       permmet juste de faciliter la lecture dans les plugin aux vues de lalongueur des parametres
* *** */
show_avertissement_WL(isWiner = true){
    computeAllScoreEvent();    
    var options = this.question.options;
    var message = (isWiner) ? options.msg_nextslide_winner : options.msg_nextslide_looser;
    if(isWiner){
        var message    = options.msg_nextslide_winner;
        var background = options.msg_nextslide_bgWinner;
    }else{
        var message    = options.msg_nextslide_looser;
        var background = options.msg_nextslide_bgLooser;
    }
 //alert(`show_avertissement_WL : msg : ${message}\n bg = ${background}`)  
    if(!background) background = '#FFCCFF';
    var btnNextSlideId = (options.msg_nextslide_gotonext*1) ? 'quiz_btn_nextSlide' : '';
    //alert(`${options.msg_nextslide_gotonext} ===> ${btnNextSlideId}`)
    QuizMaker.MessageManager.show(replaceBalisesByValues(message), options.msg_nextslide_duree, btnNextSlideId, {'background': background, 'fontSize':'1.5em','textColor':'blue'});    
}


/* ***************************************
* && !bStopTimer
* 
* *** */
reStartChronos(){
    let currentQuestion = this.question;
//alert(`currentQuestion.timer  = ${currentQuestion.timer}\n this.slideNumber = ${this.slideNumber} \n quiz.useTimer = ${quiz.useTimer}\n $currentQuestion.startTimer = ${currentQuestion.startTimer}`)    
    if (currentQuestion.timer > 0 && this.slideNumber > 0 && (quiz.useTimer || currentQuestion.startTimer) && currentQuestion.startTimer == quiz_config.statTimerOff){
        statsTotal.slideTimer = currentQuestion.timer;
        quizDivChronos.stopAndGo(currentQuestion.timer);
    }


}
/* ***************************************
*
* *** */
getImageAns(img){
    var name = this.getName();
    var currentQuestion = this.question;
    if (currentQuestion.image) {
        //return `<center><img src="${quiz_config.urlQuizImg}/${currentQuestion.image}" alt="" title="" height="${currentQuestion.height}px"></center>`;
        return `<center><img src="${quiz_config.urlQuizImg}/${currentQuestion.image}" alt="" title="" style="height:${currentQuestion.height}px;max-width:800px"></center>`;
    }else{
        return "";
    }
}

/* *******************************************
* * @ return: null
* ********** */
setFocus(){
    //alert("setFocus");
    if(this.focusId != ''){
        try{
        document.getElementById(this.focusId).focus({focusVisible:true});
        //console.log('===>setFocus : ' + this.focusId + " = " + document.getElementById(this.focusId).value);
        }catch{}
    }
}

/* *******************************************
* shuffleArr :  Mélanges les propositions de réponse si this.shuffle_answers est vrai
* @ arr : tableau à mélanger
* @ return: le tableau mélangé
* ********** */
 shuffleArray(arr){
 //alert(this.question.shuffleAnswers);
    try{
      if(this.question.options.shuffleAnswers == 1){
          var arr = shuffleArray(arr);
      }
    }catch{
          //var arr = shuffleArray(arr);
    }
        
        
    return arr;
 }
/* *******************************************
* shuffleArr :  Mélanges les propositions de réponse si this.shuffle_answers est vrai
* @ arr : tableau à mélanger
* @ return: le tableau mélangé
* ********** */
 shuffleArrayKeys(arr){
    //this.blob (this.name + ' ===> shuffleArrayKeys = ' + this.question.options.shuffleAnswers)
    try{
      if(this.question.options.shuffleAnswers == 1){
          arr = shuffleArrayKeys(arr);
      }
    }catch{
      if(this.question.shuffleAnswers == 1){
          arr = shuffleArrayKeys(arr);
      }
    }
    
    return arr;
 }
/* *******************************************
* shuffleArr :  Mélanges les propositions de réponse si this.shuffle_answers est vrai
* @ arr : tableau à mélanger
* @ return: le tableau mélangé
* ********** */
 shuffleAnswers(force = false){
    //this.blob (this.name + ' ===> shuffleArrayKeys = ' + this.question.options.shuffleAnswers)
    var arr = null;    
//var ok =false;
    try{
        if(this.question.shuffleAnswers == 1 || force){
            arr = shuffleArray(this.question.answers);
//            ok = true;
        }else{
            arr = this.question.answers;
        }
    }catch{
            arr = this.question.answers;
    }
//if (ok) alert("melange ok");
    return arr;

 }


/* *******************************************
* getScore : renvoie le nombre de points obtenu pour la question
* @ return: nombre de poits obtenus
* ********** */
getScore (answerContainer = null){
var points = 0;

    var currentQuestion = this.question;
    var score = this.getScoreByProposition(answerContainer);

   //alert(`===>getScore : ${this.slideNumber} - currentQuestion.question : score = ${score} ===> this.scoreMaxiBP = ${this.scoreMaxiBP}`);
    this.blob(`===> getScore : ${this.getName()} : score=${score} - scoreMaxiBP=${this.scoreMaxiBP} - scoreMaxiQQ=${this.scoreMaxiQQ}`);
    if(currentQuestion.points > 0 && score == this.scoreMaxiBP){
    //alert(`getScore => cas 1 : getScore : ${currentQuestion.points}`);
        return currentQuestion.points
    }else if(currentQuestion.points > 0 && score != 0){ 
    //alert(`getScore => cas 2 : getScore : ${currentQuestion.points}`);
        return 0;
    }else{return score;}
}

//---------------------------------------------------
getScoreByProposition (answerContainer){return 0;}

/* *******************************************
*
* * ********** */
isScoreOk (){
    return (this.getScoreByProposition(null) == this.scoreMaxiQQ);
 }

/* *******************************************
* isInputOk : renvoie vrai si reponsemin = 0 ou si le nombre minimum de réponse requise est atteint
* @ answerContainer: tableau des réponses/propositions
* function obsolette
* ********** */
isInputOk (answerContainer){
    return true;
 }
/* *******************************************
* getAllReponses : renvoie les réponse à la question
* @ flag int: 0 = aucune réponse  1 = toutes les réponses / 2 = que les bonnes réponses
* ********** */
getAllReponses (flag=0){
//    return ('Fonction "getGoodReponses" à développer pour la classe : ' + this.name);
    if(quiz.showReponsesBottom){
        return this.question.explanation + '<hr>' + this.getAllPropositions (0);    
    }else{
        return this.question.explanation;
    }
    //return this.getAllReponses (1);
 }

/* *******************************************
* getAllPropositions : renvoie les réponse à la question
* @ flag int: 0 = toutes les réponses / 1 = que les bonnes réponses
* ********** */
getAllPropositions (flag=0){
    return '';
}
//---------------------------------------------------
getGoodReponses (){
//    return ('Fonction "getGoodReponses" à développer pour la classe : ' + this.name);
    return this.getAllReponses (1);
 }

//---------------------------------------------------
//---------------------------------------------------
getScoreMinMax (){
    return {'min':this.scoreMiniBP, 'max': this.scoreMaxiBP};
 }

/* ************************************************
Appelé aux modifications du contenu d'un slide
*************************************************** */
onUpdate() {}

/* ************************************************
Appelé au debut de l'affichage d'un nouveau slide
*************************************************** */
onEnter() {
}

/* ************************************************
Appelé à la fin de l'affichage d'un nouveau slide
*************************************************** */
onFinalyse() {
    var currentQuestion = this.question;
    if (currentQuestion.options.msg_nextslide_duree*1 > 0){
        //document.getElementById('quiz_btn_nextSlide').setAttribute('disabled','disabled');
        //document.getElementById('quiz_btn_nextSlide').disabled = 'disabled';
        updateButton('quiz_btn_nextSlide', 0, null, 'getScoreByProposition');
    }else{
        //document.getElementById('quiz_btn_nextSlide').disabled = '';
        updateButton('quiz_btn_nextSlide', 1, null, 'getScoreByProposition');
    }

    if(currentQuestion.zoom == 2) {
        zoom_plus_event(event, this.slideNumber);  
    }  
    
    if(currentQuestion.consigneAutoOpen == 1) {
       this.showConsigne();
    }  
}

//---------------------------------------------------
/* ************************************
* renvoi un template de la dispodition
* le template renvoyé contient des expression entoutée d'accolades sui seront remplacées par les objets du slide
* @disposition string : chaine de caracter correspondant à l'icone (sans lextension) selectionné dans la question.
*                       exemple : disposition_00, disposition_01, ...
* @objectId string : id falcutatif de l'objet principal
* **** */
getDisposition(disposition, objectId=null){}  

/* ************************************
*
* **** */
sanityse_exp(exp, binValue = 127)
{
    var newExp = exp;
    //remplace les underscore par des espace inséquable
    if(isBitOk(0, binValue)){
        newExp = newExp.replaceAll('_', '&nbsp;');
    }
    
    //remplace le / par des retour à la ligne
    if(isBitOk(1, binValue)){
        newExp = newExp.replaceAll('/'+'/', qbr);
    }
    
    //supprime les acollades 
    if(isBitOk(1, binValue)){
        newExp = newExp.replaceAll('{', '').replaceAll('}', '');
    }
    
    //remplace le codes balisés par les valeurs des statistique
    if(isBitOk(2, binValue)){
        newExp = newExp.replaceAll("{scoreMaxiQQ}", this.scoreMaxiQQ);
        newExp = newExp.replaceAll("{timer}", this.question.timer);
    }

    return newExp;
    
  } 
  
sanityse_question(bReplaceSlash = false)
{
    var newExp = this.sanityse_exp(this.question.question); 
    return newExp;
    
  } 
  
/* ************************************
*function reloadQuestion : recharge le slide selon le mode passé en parametre
* const reloadOrg = -1;
* const reloadClassified = 0;
* const reloadShuffle = 1;
bShuffle
* **** */
reloadQuestion(reloadMode = reloadShuffle){
    //alert('reloadQuestion : ' + ((reloadMode) ? 'true': 'false'));
//return false;
    var currentQuestion = this.question;
    if (currentQuestion.hasZoom && currentQuestion.zoom > 0){
        var htmlSlide = zoom_getCapsule(this.buildSlide(reloadMode), this.slideNumber, 1, false);
    }else{
        var htmlSlide = this.buildSlide(reloadMode);
    } 
    
    document.getElementById(this.divMainId).innerHTML = htmlSlide;

  //alert('===>reloadQuestion');
    //document.getElementById(this.divMainId).innerHTML = this.getInnerHTML(reloadMode);
    this.initSlide();
    this.setFocus();
  } 
  
/* ************************************
*evalSlideForNext : function d'évaluation du slide.
*                   permet de défini le comportement a adopter en cas d'échec ou de victiore selon le slide
* nouvelle fonction destinée à harmoniser tous les plugins, a mettre à jour donc
* pour faciliter la tâche ce sont les fonction qui contiennent en général "quiz_show_avertissement" ou "show_avertissement_WL"
* **** */
evalSlideForNext(){
}
  
/* ************************************
*
* **** */
showGoodAnswers(currentQuestion, quizDivAllSlides)//, answerContainer
  {
    this.reloadQuestion(false);
  } 
/* ************************************
*
* **** */
showBadAnswers(currentQuestion, quizDivAllSlides)//, answerContainer
  {
    this.reloadQuestion(true);
  } 
//---------------------------------------------------
toString()
  {
    return this.name + " | " + this.question.question + " | " + this.question.pluginName;
  } 

//---------------------------------------------------
blob(message, bForcer=false)
  {//return true;
    if(!this.boolDog && !bForcer) return;
    if(Array.isArray(message)){
        console.log(`......................`);
        for(var i = 0; i < t.length; i++){
            console.log(`>array : ${i} : ${t[i]}`);
        }
    }else{
        console.log(">>> " + this.getName() + " : " + message);

    }
  } 

}  // ----- fin de la class ------
