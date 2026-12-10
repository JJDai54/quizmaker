/*********************************************
 * ================ class clsPage =========
 * classe de base pour pageGroup, pageInfo, pageAnswer,...
 * pas utiliser pour ageBegin et pageEnd qui sont plus spécifiques
 * *******************************************/

class clsPage extends Plugin_Prototype{
source = null;
cible = null;
urlImg = ''; 
colImg = [];

name = "";

//---------------------------------------------------
buildSlide (bShuffle = true){
    var currentQuestion = this.question;
    return this.getInnerHTML(bShuffle);
 }
  
  
/* ***************************************
*
* *** */
getInnerHTML(bShuffle = true){

var currentQuestion=this.question;
var name = this.getName();
let k = 0;
    
    //this.isLettrine = (currentQuestion.options.disposition == 'disposition-01');
    let img = this.getImage((currentQuestion.options.disposition == 'disposition-01'));
    let tplDisposition = this.getDisposition();
    //this.isLettrine = (this.isImage() && (currentQuestion.options.disposition == 'disposition-01'));
//     if (currentQuestion.answers.length == 0) {
//         return img;
//     };
// if(this.slideNumber==9){
//     alert(`===>nb ans = ${currentQuestion.answers.length}\ndisposition = ${currentQuestion.options.disposition}\n${tplDisposition}`);
// }

if(this.slideNumber==9 && currentQuestion.answers.length > 0){
//alert(`slideNumber=${this.slideNumber}\nnbProposition = ${currentQuestion.answers.length}\ndisposition= $ {currentQuestion.options.disposition }<hr>${tplDisposition}`)
}


        if(img && this.isLettrine && currentQuestion.answers.length > 0) {
            currentQuestion.answers[k].proposition = img + currentQuestion.answers[k].proposition;
             //alert(`getDisposition ${this.name} - this.isLettrine = ${this.isLettrine}`)
              
        }else{
            //tplDisposition = this.getImage() + tplDisposition;
            tplDisposition = tplDisposition.replace('{image}', img);
        }
    
 
    return tplDisposition;
    
  }
/* ***************************************
*
* *** */

getDisposition(){
    let currentQuestion = this.question;
    let tpl = '';
    let nbAns = currentQuestion.answers.length;
    let divMinHeight = '';
    let disposition = currentQuestion.options.disposition;
    
    let bolImage = this.isImage();
    if(!bolImage){disposition = 'disposition-00';}
    if(bolImage && disposition == 'disposition-01') {this.isLettrine = true;}

    //--------------------------------------------
    if (bolImage && this.isLettrine){
        //let obStyle = JSON.parse(currentQuestion.image_style);
        //divMinHeight = 'min-height:' + ((obStyle.height) ? (obStyle.height.value*1 + 12) + 'px' : '120px') + ';';   
        let minHeight = this.imgHeight + 24;
        divMinHeight =  `min-height:${minHeight}px;`;        
    }else{
        divMinHeight = '';
    }
    //--------------------------------------------
    disposition = disposition + '-' + nbAns;
    let divProposition1 = `<div id="${this.getId(0)}" class="quiz-shadowbox "  style='width:90%;${divMinHeight}' disabled></div>`;
    let divProposition2 = `<div id="${this.getId(1)}" class="quiz-shadowbox "  style='width:90%;' disabled></div>`;
    //alert(divProposition1)


    switch(disposition){
        case 'disposition-00-1':
            tpl = `${divProposition1}<br>`;
            break;
        case 'disposition-00-2':
            tpl = `${divProposition1}<br>${divProposition2}`;
            break;
            
        case 'disposition-01-1':
            tpl = `${divProposition1}`;
             break;
        case 'disposition-01-2':
            tpl = `${divProposition1}<br>${divProposition2}`;
             break;
            
        case 'disposition-02-1':
            tpl = `{image}${divProposition1}<br>`;
            break;
        case 'disposition-02-2':
            tpl = `{image}${divProposition1}<br>${divProposition2}`;
            break;
            
        case 'disposition-03-1':
            tpl = `<table width='100%'><tr><td width='30%'>{image}</td><td width='60%'>${divProposition1}</td></tr></table>`;
            break;
        case 'disposition-03-2':
            tpl = `<table width='100%'><tr><td width='30%'>{image}</td><td width='60%'>${divProposition1}</td></tr><tr><td colspan='2'>${divProposition2}</td></tr></table>`;
             break;
            
        case 'disposition-04-1':
            tpl = `<table width='100%'><tr><td width='60%'>${divProposition1}</td><td width='30%'>{image}</td></tr></table>`;
             break;
        case 'disposition-040-2':
            tpl = `<table width='100%'><tr><td width='60%'>${divProposition1}</td><td width='30%'>{image}</td></tr><tr><td colspan='2'>${divProposition2}</td></tr></table>`;
            break;
	default:
            tpl = (bolImage) ? `{image}<br>` : '';

    }
// if(this.slideNumber==9){
//     alert(`+++>${disposition}\nnb ans = ${currentQuestion.answers.length}\ndisposition = ${currentQuestion.options.disposition}<hr>${tpl}`);
// }

    console.log(`disposition ${this.slideNumber} : ${disposition}\n${tpl}`);
    return tpl + '<br>';
}  

//---------------------------------------------------
isInputOk (answerContainer){
    return false;
 }
  
/* *********************************************
Mise à jour de l'affichage des scores pour cette page intermédiaire
************************************************ */
onEnter() {
  var currentQuestion=this.question;  

  for(var k in currentQuestion.answers){
    var id = this.getId(k);
    let obProposition = document.getElementById(id);
    if(currentQuestion.answers[k].proposition == '' || !obProposition) continue;
    //console.log("IDS ===>" + currentQuestion.questId + "-" + currentQuestion.parentId);
      var exp = replaceBalisesByValues(currentQuestion.answers[k].proposition, 0);
      obProposition.innerHTML = exp;
  }
}

  
/* *********************************************
evite le doublement de l'image principale, 
et de toute façon il n'y a pas de bonne ou mauvaise reponse pour ces slides.
************************************************ */
showGoodAnswers(){
    return true;
}
showBadAnswers(){
    return true;
}

} // ========== FIN DE LA CLASS =======================

    


 