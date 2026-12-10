/* *************************************** */
/* ********* functions d'interface  ********** */
/* *************************************** */

 /*******************************************************************
  *                     
  * *****************************************************************/
  function initGame(quizmakerMainId, hideInterface) {

    if (typeof window.QuizMaker !== 'undefined') {
        // L'objet est bien là, on peut travailler
        if(hideInterface) {window.QuizMaker.FocusManager.lock();}
        window.QuizMaker.MessageManager.init(quizmakerMainId); // quiz_div_main
    } else {
        // Sinon, on réessaie dans 100ms
        setTimeout(initGame, 100, quizmakerMainId, hideInterface);
    }
}

 /*******************************************************************
  *                     
  * *****************************************************************/
  function endGame() {

    if(quiz.hide_interface) {
        if (typeof window.QuizMaker !== 'undefined') {
            // L'objet est bien là, on peut travailler
            window.QuizMaker.FocusManager.unlock();

        } else {
            // Sinon, on réessaie dans 100ms
            setTimeout(endGame, 100);
        }
    }
    
    if (document.fullscreenElement && quiz.full_screen) {
        document.exitFullscreen();
        document.body.style.overflow = 'scroll';
    }
    
    quiz_config.screenMode = 0;

}

/* ***************************************
* 
* *************************************** */
function activerPleinEcran() {
  const element = document.documentElement; // Cible toute la page

  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.mozRequestFullScreen) { // Firefox
    element.mozRequestFullScreen();
  } else if (element.webkitRequestFullscreen) { // Chrome, Safari, Opera
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) { // IE/Edge ancien
    element.msRequestFullscreen();
  }
  //document.body.style.scroll = "hidden";
  document.body.style.overflow = 'hidden';
  //document.html.style.overflow = 'hidden';
  quiz_config.screenMode = 1;
}
/*
function desactiverPleinEcran() {
    if(quiz_config.screenMode == 1){
        endGame()
    }else{
        initGame('quiz_div_main', quiz.hide_interface);
        activerPleinEcran();
    }
}
*/
function desactiverPleinEcran() {
    if (document.fullscreenElement && quiz.full_screen) {
        document.exitFullscreen();
        document.body.style.overflow = 'scroll';
    }
    quiz_config.screenMode = 0;

}
function basculerPleinEcran() {
    if(quiz_config.screenMode == 1){
        desactiverPleinEcran()
    }else{
        activerPleinEcran();
    }
}

/* ***************************************
algorithme qui calcul la position absolue d'un div sur une page html 
**************************************** */
function getAbsolutePosition(element) {
  //return { 'x': 0, 'y': 0 };
  let x = 0;
  let y = 0;
  let currentElement = element;

  while (currentElement && currentElement !== document.body) {
    x += currentElement.offsetLeft;
    y += currentElement.offsetTop;
    currentElement = currentElement.offsetParent;
  }
    //console.log(`getAbsolutePosition :  obSource : ${element.id} - x = ${x} - y = ${y}`);

  return { 'x': x, 'y': y };
}

/* ******************************************

********************************************* */   
function moveWindowPosTo (objId) {
    var container = document.getElementById(objId);
    var newPos = container.offsetTop;
    //console.log('===> moveWindowPosTo : ' + newPos);
    window.scroll(0, newPos);
  }

/* *********************************
*
* */
  function gotoSlideNum (exp) {
    //console.log("gotoSlideNum => " + exp);
//alert(exp)
    document.getElementById("quiz_goto_slide").value = exp;
    document.getElementById('quiz_btn_goto_slide').click();
    //alert("gotoSlideNum => " + exp);
    //evt.stopPropagation();
    return true;
  }
/* *********************************
*
* */
  function gotoNextSlide () {
    //console.log("gotoSlideNum => " + exp);
    //btnNextSlide.click(); 
    //alert('gotoNextSlide quizDivChronos.stop')
    quizDivChronos.stop();
    quizDivChronos.hide();
    document.getElementById('quiz_btn_nextSlide').click();
    return true;
  }
  
/* *******************************************
* affiche un mask qui empeche toute interaction avec le slide courant
* ********** */
function quiz_show_mask(visible, opacity = -1, setCursorWait=false, bgColor=null){
 
    divMask =  document.getElementById('quiz_mask');    
    if(visible){
        //alert('opacity = ' + divMask.style.opacity);
        //if(opacity){divMask.style.opacity = opacity;}
        if(opacity >= 0){
            divMask.style.filter = `grayscale(${opacity}) opacity(${opacity})`;
        }
        
        if(bgColor){divMask.style.backgroundColor = bgColor;}
        divMask.style.visibility = 'visible';
        if(setCursorWait){document.body.style.cursor = 'wait';}
    }else{
        document.body.style.cursor = 'default';
        divMask.style.visibility = 'hidden';
    }
    return true;
}


/* *******************************************
*  Fonction pour afficher le prompt  
*  @message string : message a afficher
*  @options object : table de style et options à appliquer au dialogue
* ********** */
function afficherPrompt_old(message, options = {}) {
    // Déstructuration des options avec leurs valeurs par défaut (dont le placeholder)
    const { 
        background = '#FDE9FF', 
        textColor = '#333333',        
        fontSize = '18px',
        boxShadow = '0 4px 8px rgba(0,0,0,0.3)', 
        opacity = '0.25',
        alignment = 'center',
        showGauge = false, 
        top = 0,
        placeholder = '' // Nouveau paramètre pour le texte indicatif
    } = options;

    return new Promise((resolve) => {
        const dialog = document.getElementById('customPrompt');
        const input = document.getElementById('promptInput');
        const promptMessage = document.getElementById('promptMessage');
        const form = dialog ? dialog.querySelector('form') : null;

        // Si le dialogue n'existe pas, on arrête tout de suite
        if (!dialog) {
            resolve(null);
            return;
        }

        // Application des styles propres et directs grâce aux variables déstructurées
        dialog.style.backgroundColor = background;
        dialog.style.color = textColor;
        dialog.style.boxShadow = boxShadow;
        
        if (promptMessage) {
            promptMessage.style.fontSize = fontSize;
            promptMessage.textContent = message || "Entrez votre texte :";
        }
        
        if (input) {
            input.value = '';
            // Désactivation de la petite fenêtre d'historique et application du placeholder
            input.setAttribute('autocomplete', 'off');
            input.setAttribute('placeholder', placeholder);
        }

        let submitted = false;
        const handleSubmit = (e) => {
            submitted = true;
        };
        
        if (form) {
            form.addEventListener('submit', handleSubmit, { once: true });
        }

        dialog.showModal();
    
        dialog.onclose = () => {
            // Nettoyage des styles inline pour la prochaine ouverture
            dialog.style.backgroundColor = '';
            dialog.style.color = '';
            dialog.style.boxShadow = '';
            if (promptMessage) {
                promptMessage.style.fontSize = '';
            }

            if (submitted && dialog.returnValue !== 'cancel') {
                resolve(input ? input.value : null);
            } else {
                resolve(null);
            }
        };
    });
}

/* *******************************************
*  Fonction pour afficher le prompt  
*  @message string : message a afficher
*  @options object : table de style et options à appliquer au dialogue
* ********** */
function afficherPrompt(message, options = {}) {
    const { 
        background = '#FDE9FF', 
        textColor = '#333333',        
        fontSize = '18px',
        boxShadow = '0 4px 8px rgba(0,0,0,0.3)', 
        placeholder = '',
        width = '400px',
        defaultValue = '' // <-- Nouveau paramètre avec une valeur vide par défaut
    } = options;

    return new Promise((resolve) => {
        const dialog = document.getElementById('customPrompt');
        const input = document.getElementById('promptInput');
        const promptMessage = document.getElementById('promptMessage');
        const cancelBtn = document.getElementById('cancelBtn');
        const form = dialog ? dialog.querySelector('form') : null;
        
        if (!dialog) {
            resolve({ text: null, button: null });
            return;
        }

        // ... application des styles ...
        dialog.style.backgroundColor = background;
        dialog.style.color = textColor;
        dialog.style.boxShadow = boxShadow;
        dialog.style.width = width;
        dialog.style.maxWidth = '90vw';
        
        if (promptMessage) {
            promptMessage.style.fontSize = fontSize;
            promptMessage.textContent = message || "Entrez votre texte :";
        }
        
        // Attribution de la valeur par défaut au champ input
        if (input) {
            input.value = defaultValue; // <-- On injecte la valeur ici
            input.setAttribute('placeholder', placeholder);
            // Optionnel : sélectionner automatiquement le texte pour qu'il soit écrasé dès qu'on tape
            input.select(); 
        }

        let clickedButtonValue = null;

        const handleCancelClick = () => {
            dialog.close('cancel');
        };
        if (cancelBtn) {
            cancelBtn.addEventListener('click', handleCancelClick, { once: true });
        }

        const handleFormClick = (e) => {
            if (e.target.tagName === 'BUTTON' && e.target.type === 'submit') {
                clickedButtonValue = e.target.value;
            }
        };
        if (form) {
            form.addEventListener('click', handleFormClick);
        }

        dialog.showModal();

        dialog.onclose = () => {
            // Nettoyage des styles inline
            dialog.style.backgroundColor = '';
            dialog.style.color = '';
            dialog.style.boxShadow = '';
            dialog.style.width = '';
            if (promptMessage) {
                promptMessage.style.fontSize = '';
            }

            if (cancelBtn) cancelBtn.removeEventListener('click', handleCancelClick);
            if (form) form.removeEventListener('click', handleFormClick);

            if (!clickedButtonValue && form) {
                const firstSubmit = form.querySelector('button[type="submit"]');
                if (firstSubmit) clickedButtonValue = firstSubmit.value;
            }

            if (dialog.returnValue === 'cancel' || !clickedButtonValue) {
                resolve({ text: null, button: 'cancel' });
            } else {
                resolve({
                    text: input ? input.value : null,
                    button: clickedButtonValue
                });
            }
        };
    });
}

function displayBtnConsigne(showBtnConsigne = true){
    //si quiz.consigneMode > 0 le bouton est systematiquement affiché donc inutile de modifier
    //if(quiz.consigneMode > 0){return;}
    
    //affichage et masquage ponctuel selon le plugin.
    let btnShowConsigne = document.getElementById('quiz_btn_show_consigne');
    
    if(showBtnConsigne){
        btnShowConsigne.style.display = '';
        btnShowConsigne.style.visibility = '';
    }else{
        btnShowConsigne.style.display = 'none';
        btnShowConsigne.style.visibility = 'hidden';
    }
}
