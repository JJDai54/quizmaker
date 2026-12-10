
currentGridSize = 0

function rotate(el, deg) {
    el.dataset.rotation = (parseFloat(el.dataset.rotation) || 0) + deg;
    el.style.transform = `rotate(${el.dataset.rotation}deg)`;
    //comparerEtats();
    computeAllScoreEvent();    
}

function test_position(ev, slideNumber){
    var clPlugin = quizard[slideNumber]; 
    clPlugin.compare_tableaux();
}

/* *************************************
*
* exemple : allumettes_call_events(event, ${this.slideNumber}, 'compare_tableaux')
* exemple : allumettes_call_events(event, ${this.slideNumber}, 'reloadQuestion')
* ***************************************/
function allumettes_call_events(ev, slideNumber, fncName){

    var clPlugin = quizard[slideNumber]; 
    var options = clPlugin.question.options;
    
    switch(fncName){
    case 'compare_tableaux' : 
        clPlugin.compare_tableaux(); 
        break;
        
    case 'reloadQuestion' :   
        clPlugin.reloadQuestion(); 
        break;
        
    case 'addNewAllumettes' : 
        const newDiv = clPlugin.ajouterAllumette(10, 0, 0, 1); 
        
        // Mettre cette nouvelle allumette comme la dernière cliquée
        if (clPlugin.lastClickedAllumette && clPlugin.lastClickedAllumette !== newDiv) {
            const prevCorps = clPlugin.lastClickedAllumette.querySelector('.allumettes_corps');
            if (prevCorps) prevCorps.style.background = clPlugin.question.options.allumetteMobileColor;
        }
        clPlugin.lastClickedAllumette = newDiv;
        const corps = newDiv.querySelector('.allumettes_corps');
        if (corps) corps.style.background = clPlugin.question.options.lastAllumetteColor;

//         options.barometre++;
//         if(options.barometre >= options.maxAllumettesToAdd){
//             updateButton(clPlugin.getId('add_alumettes'), 0, null, 'allumettes_call_events');
//         }    
//         updateButton(clPlugin.getId('del_alumettes'), 1, null, 'allumettes_call_events');
        clPlugin.updateBarometre('add');
        clPlugin.endOfGame();
        break;
    
    case 'delLastAllumette' :  

        // Suppression de la dernière allumette mémorisée/cliquée
        if (clPlugin.lastClickedAllumette) {
            clPlugin.updateBarometre('del');

            //clPlugin.supprimerDerniereAllumette();
            //clPlugin.endOfGame();
        }
        break;
            }
}

/*
*/