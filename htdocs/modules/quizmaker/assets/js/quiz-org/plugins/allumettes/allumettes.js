function getPlugin_allumettes(question, slideNumber){
    return new allumettes(question, slideNumber, 'allumettes')
}  

 /*******************************************************************
  *                     allumettes
  * *****************************************************************/
/*
mettre dans le plugin allumettes les methodes communes et faire hériter les deux autre sur allumettes
*/
class allumettes extends Plugin_Prototype{
name = "allumettes";

/* *************************************
*
* ******** */
buildSlide (bShuffle = true){
    this.boolDog = true;
    return this.getInnerHTML(bShuffle);
    
 }
/* *************************************
*
* ******** */
getInnerHTML(bShuffle = true){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    
    var html = [];
    html .push(`<div id="${this.getId('main_container')}">`)
    html .push(`<center><div id="${this.idPlateau}" class="allumettes_plateau" oncontextmenu="return false;" >`)
    html .push(`</div></center>`)
    html .push(`</div>`)
    //html .push(`<input type='button' value='${quiz_messages.btnReloadInitial}' onclick="allumettes_call_events(event, ${this.slideNumber}, 'compare_tableaux');">`)
    
    if(options.maxAttempts == 0 || options.maxAllumettesToAdd || options.maxAllumettesToDel > 0){
        html .push(`<br>`)
    }
    
    if(options.maxAllumettesToAdd > 0 || options.maxAllumettesToDel > 0){
        html .push(`<input type='button' id=${this.getId('add_alumettes')} value='${entityEncode(options.msg_addallumettes)}' disabled onclick="allumettes_call_events(event, ${this.slideNumber}, 'addNewAllumettes');" style='background:#CCFF00'>`)
        html .push(`<input type='button' id=${this.getId('del_alumettes')} value='${entityEncode(options.msg_delallumettes)}' disabled onclick="allumettes_call_events(event, ${this.slideNumber}, 'delLastAllumette');" style='background:#FFCCFF'>`)
    }   
 
    if(options.maxAttempts == 0){
        html .push(`<input type='button' value='${quiz_messages.btnReloadInitial}' onclick="allumettes_call_events(event, ${this.slideNumber}, 'reloadQuestion');" style='background:#FFBB00'>`)
    }
    //html.push(`<div id=mouchard>mouchard</div>`);
    

    return html.join("\n");
}

/* *************************************
*
* ******** */
prepareData(){
    let currentQuestion = this.question;
    var options = currentQuestion.options;
    if (currentQuestion.points*1 == 0) {currentQuestion.points = 1;}
    this.scoreMaxiBP = currentQuestion.points*1;   
    this.scoreMiniQP = 0;   
    this.memoireArr = [null, null, null, null, null];   
    this.idPlateau = this.getId('plateau');
    this.lastClickedAllumette = null; // Mémorisation de la dernière allumette cliquée
   
    if(!options.maxAllumettesToAdd){options.maxAllumettesToAdd = 0;}
    options.barometre = 0;

    options.maxMouvements = options.maxMouvements*1;
    options.nbMouvements = 0;
    options.maxAttempts = options.maxAttempts*1;
    options.nbAttempts = 0;
}
//---------------------------------------------------
onEnter() {
    super.onEnter();
}
//---------------------------------------------------
//---------------------------------------------------
onFinalyse (){
    let currentQuestion = this.question;
    var options = currentQuestion.options;
    super.onFinalyse ();
    this.computeScore = true;
    var plateau = document.getElementById(this.idPlateau);
    
    plateau.style.setProperty('--plateau-w', options['gameWidth'] + 'px');
    plateau.style.setProperty('--plateau-h', options['gameHeight'] + 'px');
    plateau.style.setProperty('--grid-size', options['gridSize'] + 'px');
    plateau.style.setProperty('--match-h',   options['allumetteHeight']  + 'px');
    plateau.style.setProperty('--match-w',  options['allumetteWidth']  + 'px');
    plateau.style.setProperty('--background-color',  options['backgroundColor']);
    
    options.rotationAngle = 360 / options.rotation;
    currentGridSize  = parseInt(options.gridSize*1) ;
    options.gridSize  = parseInt(options.gridSize*1) ;
    options.barometre = 0;
    
    this.restaurerFromPlugin();
    this.updateBarometre();
    
    // ==========================================
    // AJOUT DE L'ÉVÉNEMENT CLAVIER (Touche Suppr)
    // ==========================================
    if (!this.keyboardListenerInitialized) {
        this.keyboardListenerInitialized = true;
        
            document.addEventListener('keydown', (e) => {
                    if (e.key === 'Delete' || e.key === 'Backspace') {
                        if (this.lastClickedAllumette) {
                            e.preventDefault();
                            //this.supprimerDerniereAllumette();
                            this.updateBarometre('del');
                        }
                    }
            });
        if(options.maxAllumettesToDel > 0){
        }
    }
}

/* *************************************
*
* ******** */
restaurerFromPlugin() {
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    
    for (var id = 0; id < currentQuestion.answers.length; id++){
        //alert(currentQuestion.answers[id].proposition);
      var data = JSON.parse(currentQuestion.answers[id].proposition);
      this.memoireArr[id] = data;
    }
    var id = 0;
    this.restaurer(id);
    

}

/* *************************************
*
* ******** */

getAllPropositions (flag = 0){
    return "allumettes"
 }


/* *************************************
*
* ******** */
getScoreByProposition ( answerContainer = ''){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
var score = 0;
    var idSolution = this.compare_tableaux();
    //console.log (`===>getScoreByProposition : solution = ${idSolution} `);
    if(idSolution*1 > 0){
        score = currentQuestion.points;  
        //alert(`getScoreByProposition : points = ${score} - ${currentQuestion.points}`);      
    }
    //alert(`getScoreByProposition : idSolution = ${idSolution}`);      
   //if (score == this.scoreMaxiQQ){zoom_moins_event(null, this.slideNumber);}   
   //this.getMouvements();
   return score;

  }

 
/* ************************************
*
* **** */
getMouvements()
{
  var currentQuestion = this.question;   
    var nbMouvements = 0;  
  
    var plateau = document.getElementById(this.idPlateau); 
  
    var nbMouvements = 0;
    //alert(plateau.querySelectorAll('.allumette[data-status="1"]').length)
    plateau.querySelectorAll('.allumette[data-status="1"]').forEach(a => { 
   console.log('===> a.dataset.nbMouvements = ' +  a.dataset.nbMouvements);
    
        if(a.dataset.nbMouvements*1 > 0) {
            nbMouvements++;
        }
    });
    //alert(`Nombre d'allumettes déplacées : ${nbMouvements}`); 
    //comparerEtats(); 
    return nbMouvements;

/*

// 1. On récupère les éléments avec le bon statut
var allItems = plateau.querySelectorAll('.allumette[data-status="1"]');

// 2. On transforme le NodeList en tableau et on filtre sur la valeur numérique
var items = Array.from(allItems).filter(item => {
    // On convertit l'attribut en nombre (le '+' ou Number() font la conversion)
    return parseInt(item.getAttribute('data-nbMouvements')*1) > 0;
});   
return items.length;   
*/
}

/* ************************************
*
* **** */
endOfGame(div = null){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    
   // computeAllScoreEvent();
   if(div) {div.dataset.nbMouvements++;}
   options.nbMouvements = this.getMouvements(); 
        
console.log(`endOfGame :  ===>this.getScoreByProposition() = ${this.getScoreByProposition()}\n nbMouvements = ${options.nbMouvements}`)

   if(this.getScoreByProposition() > 0){
        this.show_avertissement_WL (true);
        return;      
   }else if(options.nbMouvements > options.maxMouvements && options.maxMouvements != 0){      
        options.nbAttempts++;
        if(options.nbAttempts >= options.maxAttempts && options.maxAttempts != 0){ 
            this.show_avertissement_WL (false);
        }else if(options.maxAttempts == 0){
            options.nbMouvements = 0
            quiz_show_avertissement (options.msg_replay, options.msg_duree, {'background':options.msg_background}, false);            
            this.reloadQuestion();
        
        }else{
            options.nbMouvements = 0
            var exp = options.msg_replay + "\n" + options.msg_remaining.replace("{nbAttempts}", (options.maxAttempts-options.nbAttempts));
            //var exp = "togodo";
            quiz_show_avertissement (exp, options.msg_duree, options.msg_background, false);            
            this.reloadQuestion();
        }
        
       
        
        
        
   }
   
      
//    console.log('===> div.dataset.nbMouvements = ' +  div.dataset.nbMouvements)
//    console.log('===>nbMouvements = ' + options.nbMouvements)

/*
   options.nbMouvements++;
   console.log(`onmousedown :\n nbMouvements = ${options.nbMouvements} / ${options.maxMouvements}\n nbAttempts = ${options.nbAttempts} / ${options.maxAttempts}`);
   console.log('===>div.dataset.nbMouvements = ' + div.dataset.nbMouvements)
   this.getMouvements();
*/   

}

/* ************************************
*
* **** */
setMouvements2(div = null){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    
   if(div) {div.dataset.nbMouvements++;}
   options.nbMouvements = this.getMouvements(); 

   if(this.getScoreByProposition() > 0){
        quiz_show_avertissement (options.msg_nextslide_winner, options.messagesDelai, {'background':options.messagesBG}, true);      
        return;      
   }else if(options.nbMouvements > options.maxMouvements && options.maxMouvements != 0){      
        options.nbAttempts++;
        if(options.nbAttempts >= options.maxAttempts && options.maxAttempts != 0){        
            quiz_show_avertissement (options.msgGameover, options.messagesDelai, {'background':options.messagesBG}, true);            
        }else if(options.maxAttempts == 0){
            options.nbMouvements = 0
            quiz_show_avertissement (options.msgReplay, options.messagesDelai, {'background':options.messagesBG}, false);            
            this.reloadQuestion();
        
        }else{
            options.nbMouvements = 0
            var exp = options.msgReplay + "\n" + options.msgremaining.replace("{nbAttempts}", (options.maxAttempts-options.nbAttempts));
            quiz_show_avertissement (exp, options.messagesDelai, {'background':options.messagesBG}, false);            
            this.reloadQuestion();
        }
        
       
        
        
        
   }
   
      
//    console.log('===> div.dataset.nbMouvements = ' +  div.dataset.nbMouvements)
//    console.log('===>nbMouvements = ' + options.nbMouvements)

/*
   options.nbMouvements++;
   console.log(`onmousedown :\n nbMouvements = ${options.nbMouvements} / ${options.maxMouvements}\n nbAttempts = ${options.nbAttempts} / ${options.maxAttempts}`);
   console.log('===>div.dataset.nbMouvements = ' + div.dataset.nbMouvements)
   this.getMouvements();
*/   

}

/* ************************************
*
* **** */
reloadQuestion(bShuffle = true){
    super.reloadQuestion(bShuffle);
    this.onFinalyse();
//options.nbAttempts = 0;   
}

/* *************************************
*
* ******** */
showGoodAnswers ()
  {
    let  currentQuestion = this.question;
    var answers = currentQuestion.answers;
    var arr = [];
    for(var k = 1; k < answers.length; k++){
        if (answers[k]){
            arr.push(k);
        }
    }
    var idx = getRandom(arr.length);
    this.restaurer(arr[idx]);
    computeAllScoreEvent();    
    return true;
  
  } 

/* ************************************
*
* **** */
showBadAnswers()
{
  var currentQuestion = this.question;   

    var plateau = document.getElementById(this.idPlateau); 
    plateau.querySelectorAll('.allumette').forEach(a => { 
        var r = getRandom(360);
        a.dataset.rotation = 0; 
        a.style.transform = `rotate(${r}deg)`;
    });
    computeAllScoreEvent(); 
    //comparerEtats(); 
}
  
///////////////////////////////
restaurer(id) { 
    const data = this.memoireArr[id];
    if (!data) return;
    document.getElementById(this.idPlateau).innerHTML = '';
    this.lastClickedAllumette = null; // Réinitialisation
    data.forEach(a => this.ajouterAllumette(a.x, a.y, a.rotation, a.status));

    if(id != 0) {
        const data0 = this.memoireArr[0];
        data0.filter(a => a.status == 0)
            .forEach(b => this.ajouterAllumette(b.x, b.y, b.rotation, b.status));
    }
}

/* ****************************************

******************************************* */ 
ajouterAllumette(x = 0, y = 0, rot = 0, status = 1) {

    let currentQuestion = this.question;
    var options = currentQuestion.options;
    const div = document.createElement('div');
    div.className = 'allumette';
    div.style.left = x + 'px'; div.style.top = y + 'px';
    div.dataset.rotation = rot;
    div.dataset.nbMouvements = 0;
    div.style.transform = `rotate(${rot}deg)`;
    div.dataset.status = status;
    div.oncontextmenu = "oncontextmenu='return false;'";
    
    if(status == 1){
        div.classList.add('allumette_mobile');
        var bgTete = 'red';
        var bgCorps = options.allumetteMobileColor;
    }else{
        div.classList.add('allumette_fixe');
        var bgTete ='black';
        var bgCorps = options.allumetteFixeColor;
    }
    /*
    div.innerHTML = `<div class="allumettes_tete" style='background:${bgTete}' oncontextmenu='return false;'></div>`
                  + `<div class="allumettes_corps"  style='background:${bgCorps}' oncontextmenu='return false;'></div>`;
    */
                  
    div.innerHTML = `<div class="allumettes_tete" style='background:${bgTete}' oncontextmenu='return false;'></div>`
                  + `<div class="allumettes_corps"  style='background:${bgCorps}' oncontextmenu='return false;'></div>`
                  + `<button class="allumettes_del_btn" onclick="this.parentElement.remove(); comparerEtats();">×</button>`;
                  
                  
                  
//alert(`Ajout status = ${status}`)
    div.onmousedown = (e) => {
        e.stopPropagation();
        if (status == 0) { e.preventDefault(); return; }

        // Mettre en valeur la dernière allumette cliquée (bâton en bleu)
        if (this.lastClickedAllumette && this.lastClickedAllumette !== div) {
            const prevCorps = this.lastClickedAllumette.querySelector('.allumettes_corps');
            if (prevCorps) {
                prevCorps.style.background = options.allumetteMobileColor; // couleur d'origine
            }
        }
        this.lastClickedAllumette = div;
        const corps = div.querySelector('.allumettes_corps');
        if (corps) {
            corps.style.background = options.lastAllumetteColor; // couleur pour la sélection
            this.updateBarometre();
        }

        // Activer le bouton de suppression
        if(corps && options.barometre < options.maxAllumettesToDel){
            //updateButton(this.getId('del_alumettes'), 1, null, 'allumettes_call_events');
            this.updateBarometre();
        }
        
        // Rotation clic droit (inverse)
        if (e.button === 2 && options.allowRotation == 1) { 
            e.preventDefault(); 
            rotate(div, -options.rotationAngle); 
            this.endOfGame(div);
            return; 
        }
        
        let isMoving = false;
        var newDiv = div;
        var alRect = newDiv.getBoundingClientRect();
        var plateau = document.getElementById(this.idPlateau);
        
        draggedElement = e.currentTarget;
        const rectPlateau = plateau.getBoundingClientRect();
        
        startOffsetX = e.clientX - rectPlateau.left - parseFloat(draggedElement.style.left);
        startOffsetY = e.clientY - rectPlateau.top - parseFloat(draggedElement.style.top);

        const move = (e) => {
            isMoving = true;
            var currentGridSize = options.gridSize;
            
            let targetX = e.clientX - rectPlateau.left - startOffsetX;
            let targetY = e.clientY - rectPlateau.top - startOffsetY;

            targetX = Math.round(targetX / currentGridSize) * currentGridSize;
            targetY = Math.round(targetY / currentGridSize) * currentGridSize;
            
            if (targetX < 0) {targetX = 0;} 
            else if(targetX > (rectPlateau.width - alRect.width/2 - currentGridSize)) {targetX = rectPlateau.width - alRect.width/2 - currentGridSize;}

            if (targetY < -newDiv.offsetHeight/2 + currentGridSize) {targetY = -newDiv.offsetHeight/2 + currentGridSize;}       
            else if(targetY > (rectPlateau.height -newDiv.offsetHeight/2 - currentGridSize)) {targetY = rectPlateau.height -newDiv.offsetHeight/2 - currentGridSize;}

            setMouchard(targetX, targetY);
            draggedElement.style.left = targetX + 'px';
            draggedElement.style.top  = targetY + 'px';
        };

        const up = (e) => {
            document.removeEventListener('mousemove', move);
            if (!isMoving && e.button === 0 && options.allowRotation == 1) {
                rotate(div, options.rotationAngle);
                this.endOfGame(div);
            } else if (isMoving) {
                this.endOfGame(div);
            }
        };

 
        if(options.allowMovement == 1){
            document.addEventListener('mousemove', move);
            document.addEventListener('mouseup', up, {once: true});
        }
        
        if(options.allowMovement == 0 && options.allowRotation == 0){
        
             // Création de l'événement keydown pour la touche Delete
            const deleteEvent = new KeyboardEvent('keydown', {
              key: 'Delete',
              code: 'Delete',
              keyCode: 46, // Obsolète mais parfois utile pour la rétrocompatibilité
              which: 46,   // Obsolète
              bubbles: true,
              cancelable: true
            });
            document.dispatchEvent(deleteEvent);       
        }
    };
    div.oncontextmenu = (e) => e.preventDefault();
    document.getElementById(this.idPlateau).appendChild(div);
    
    return div;
}

/* ************************************
* Supprime la dernière allumette cliquée (mémorisée)
* ************************************* */
supprimerDerniereAllumette() {
    let currentQuestion = this.question;
    var options = currentQuestion.options;
    
    this.updateBarometre('del');
    return false;
}

/* ****************************************

**************************************** */
updateBarometre(btnClicked = 'none'){
    let currentQuestion = this.question;
    var options = currentQuestion.options;
    let btnAdd = 0;
    let btnDel = 0;
    let bolOk = true;
console.log(`===>barometre = ${options.barometre}`);
    
    if(options.maxAllumettesToAdd == 0 && options.maxAllumettesToDel == 0){
        updateButton(this.getId('add_alumettes'), 0, null, 'updateBarometre');    
        updateButton(this.getId('del_alumettes'), 0, null, 'updateBarometre');
        return false;
    }
    //-----------------------------------------------
    if(btnClicked == 'add'){
        if(options.barometre < options.maxAllumettesToAdd){
    //alert('add')
            options.barometre++
        }
    }else if (btnClicked == 'del' && this.lastClickedAllumette){
        if(options.barometre > -options.maxAllumettesToDel*1){
            options.barometre--;
            this.lastClickedAllumette.remove();
            this.lastClickedAllumette = null;

//console.log(`btnClicked = ${btnClicked}`)
        }
    }
    if(!this.lastClickedAllumette){bolOk = false;}
    //----------------------------------------------------------
    if(options.barometre <  options.maxAllumettesToAdd){btnAdd = 1;}
    if(options.barometre > -options.maxAllumettesToDel && bolOk){btnDel = 1;}
    

    //---------------------------------------------------------------
    updateButton(this.getId('add_alumettes'), btnAdd, null, 'updateBarometre');    
    updateButton(this.getId('del_alumettes'), btnDel, null, 'updateBarometre');

console.log(`barometre = ${options.barometre}`
                  + `\n maxAllumettesToAdd = ${options.maxAllumettesToAdd} `
                  + `\n maxAllumettesToDel = ${options.maxAllumettesToDel} `
                  + `\n btn = ${btnAdd}/${btnDel}`);   
    this.endOfGame();
}

/* **********************************************
* renvoie l'id de la solution qui correspond à la position actuelle des allumettees.
* Si aucune solutioni ne correspond, renvoie 0
* le renvoie d'un booleen ne permet pas de tracer correctement les solutions
* *********************************************** */
compare_tableaux(){
    let  currentQuestion = this.question;
    var options = currentQuestion.options;
    var resultat = 0;
    var bolOk = false;
    var solution = '';    
    var plateau = document.getElementById(this.idPlateau); 
    const data = Array.from(plateau.querySelectorAll('.allumette')).map(a => ({x: parseInt(a.style.left), y: parseInt(a.style.top), rotation: parseFloat(a.dataset.rotation), status: a.dataset.status}));
//if(this.questionNumber != 3) return; 
    //var solution = JSON.parse(this.memoireArr[id];
    for(var k = 1; k < currentQuestion.answers.length; k++){
        var solution = JSON.parse(currentQuestion.answers[k].proposition);
        bolOk = sontEquivalents(data, solution);
        if(bolOk) {
            resultat = k;
            break;
        }
 
    }
    
            //alert(`compare_tableaux ${this.idPlateau}: resultat = ${resultat}`);
    //console.log(`===>Les tableaux sont équivalents : ${resultat}`, bolOk);
    return resultat;
}

} // ----- fin de la class ------

//////////////////////////////////////////////////
