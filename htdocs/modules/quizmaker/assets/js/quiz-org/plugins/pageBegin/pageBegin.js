/*******************************************************************
*                     pageBegin
* *****************************************************************/
function getPlugin_pageBegin(question, slideNumber){
    return new pageBegin(question, slideNumber);
}

 /*******************************************************************
  *                     pageBegin
  * *****************************************************************/

class pageBegin extends clsPage{
name = "pageBegin";
  
/* ***************************************
*
* *** */
getInnerHTML(bShuffle = true){
    
    let html = this.getHtmlPseudo() + super.getInnerHTML() + this.getHtmlStartBtn();
    return html;

  }

//---------------------------------------------------
getHtmlPseudo(){
let html = '';
    if ( quiz_rgp.isAnonymous){
        var id = this.getId('pseudo');
        html(`<div class="quiz-shadowbox "  style='width:90%;' disabled>
              <center>${quiz_messages.notConnected}</center><br> 
              ${quiz_messages.inputYourEmail}&nbsp;:<br><input type="text" id="quiz_pseudo" name="quiz_pseudo" oninput="quiz_input_pseudo_event(event, '${id}');" autocomplete="email">
              </div>`);
    }
    return html;
}
//---------------------------------------------------
getHtmlStartBtn(){
    let html = '';
    
    if(quiz.startBtnPosition){
        let style=`margin-top:50px;font-size:1.5em;height:40px;padding: 0px 24px 0px 24px;`;
        let onclick = `startQuiz();`;
        let caption = (quiz.libBegin)   ? quiz.libBegin   : quiz_messages.btnSubmit;
            
        html = `<input type='button' value='${caption}' style='${style}'' onclick='${onclick}'>`;
    }
    
    return html;
}
//---------------------------------------------------
//---------------------------------------------------
onUpdate() {
  this.onEnter();
}


} // =============== FIN DE LA CLASSE ==========================


function quiz_input_pseudo_event(ev, id) {
//alert("quiz_input_pseudo_event : " + id + "\n" + ev.currentTarget.id + "\n" + ev.currentTarget.value);
    ///var pseudo = ev.currentTarget.value;
//     pseudo = pseudo.replace('-','');
//     pseudo = pseudo.replace('_','z');
    var pseudo = ev.currentTarget.value;
    //var pseudo = ev.currentTarget.value.replace(/#|_/g, '').replace(/[^\w\s]/gi, '');
    //ev.currentTarget.value = pseudo;
    
    var btn = document.getElementById('quiz_btn_startQuiz');
    
    //if (pseudo == 'Anonymous' || pseudo.length < 5){    
    if (!isEmail(pseudo)){    
        //alert('pas ok - pseudo = ' + pseudo);    
        //theQuiz.enableButton (btnStartQuiz, 0, true);
        quiz_rgp.uname = pseudo;        
        
        btn.style.display = 'inline-block';
        btn.style.visibility="visible";
        btn.disabled = 'disabled';
        
    }else{
        //alert('ok - pseudo = ' + pseudo);    
        //enableButton (btnStartQuiz, 1, true);
        quiz_rgp.uname = pseudo;   
        quiz_rgp.isAnonymous = false;       
              
        btn.style.visibility="visible";
        btn.style.display = 'inline-block';
        btn.disabled = '';
    }

} 

function startQuiz(){
    var btnStartQuiz = document.getElementById("quiz_btn_startQuiz");
    btnStartQuiz.click();
}


