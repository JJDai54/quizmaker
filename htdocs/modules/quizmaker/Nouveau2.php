<?php
/* ************************************************
*
* ************************************************* */
public static function build_quizinline($quiz, $path, $name){
global $utility, $xoopsConfig, $messagesHandler;    

    include_once XOOPS_ROOT_PATH.'/class/template.php';
    $tpl = new \xoopsTpl();
    $rootApp = QUIZMAKER_PATH_QUIZ_JS ;
    $urlApp  = QUIZMAKER_URL_QUIZ_JS  ;
    //----------------------------------------------
    //insertion des CSS
    $tCss = \JANUS\FSO\getFilePrefixedBy($rootApp.'/css', array('css'), '', false, false,false);
//echo "<hr><pre>CSS : " . print_r($tCss, true) . "</pre><hr>";
    $urlCss = QUIZMAKER_URL_QUIZ_JS. "/css";
    $tpl->assign('urlCss', $urlCss);
    $tpl->assign('allCss', $tCss);
    
    //----------------------------------------------
    //insertion du prototype des tpl
    $urlApp = QUIZMAKER_URL_QUIZ_JS. "";    
    $urlPlugins = QUIZMAKER_URL_QUIZ_JS.QUIZMAKER_FLD_PLUGINS_JS;    
    $tpl->assign('prototype', 'plugin_prototype.js');
    
    
    //----------------------------------------------
    //$tCss = \JANUS\FSO\getFilePrefixedBy($rootApp.'/css', array('css'), '', false, false,false);
    // intégration des fichiers CSS et JS de tous les plugins.
    //et génération de l'instanciation des classe des plugins
    $allPluginsCSS = array();
    $allPluginsJS = array();
    $allPlugins = array();
    $allFolders = \JANUS\FSO\getFolder2 ($rootApp.QUIZMAKER_FLD_PLUGINS_JS, true);
            
    //parcours de tous les dossiers des plugins
    foreach  ($allFolders as $fld=>$pluginPath){
        $allPlugins[] = $fld;
        $files2include = \JANUS\FSO\getFilePrefixedBy($pluginPath, array('css','js'), '', false, false,false);
        //echoArray($files2include,$pluginPath . '==>' . $fld);exit;
    
        //ajout des fichiers JS de functions event ... propre au plugin à placer en premier
        $extArr = array('fnc','function','functions','event','events','class','full.min');
        foreach($extArr as $ext){
        $fncFile = "{$pluginPath}/{$fld}-{$ext}.js";
            if(file_exists($fncFile)){
                $allPluginsJS[]  = $fld . '/' . $fld . "-{$ext}.js";
                $f = $fld . '/' . $fld . "-{$ext}.js";
                echo"===>{$f}<br>";
                //exit($fncFile);
            }
        }
        //ajout de la classe maitre du plugin   
        //pour permettre l'héritage dans certains plugins en les déclarant avant
        $allPluginsJS[]  = $fld . '/' . $fld . '.js';
        //pas besoin de le faire pour le CSS principal
        //$allPluginsCSS[] = $fld . '/' . $fld . '.css';
        
        foreach($files2include as $key=>$f){
            //if($key == "{$fld}.js") continue;
//             $f = $fld . '/' . $f;
            
            $fullName = $fld . '/' . $f;
}            
            if (substr($f,-3) == 'css'){
                $allPluginsCSS[] = $fullName;
            }else if(substr($f,-2) == 'js'){
                //la classe principale a déjà été ajoutée
                if(in_array($fullName, $allPluginsJS, true)) {continue;}
                //echo "===> {$fullName}<br>";
                $allPluginsJS[] = $fullName;
            }
// if($fullName == 'neRouge/aneRouge-class.js'){
//     echo"+++>{$fullName}<br>";
//    echoArray($allPluginsJS,'allPluginsJS');
// exit;
//        }
    }
   echoArray($allPluginsJS,'allPluginsJS');
    
   exit;
// echoArray($allFolders,'$allFolders');        
// echoArray($allPluginsJS,'$allPluginsJS');        
// echoArray($allPluginsCSS,'$allPluginsCSS');        
// echoArray($allPlugins,'$allPlugins',true);        
//     
    //chargement des JS de tous les plugins
    //$tpl->assign('composantsJS', "import { Gauge, Disc } from './composantsJS/index.js';");
    
    //chargement des JS de tous les plugins
    $tpl->assign('allPluginsJS', $allPluginsJS);
    //Chargement des CSS de tous les plugins
    $tpl->assign('allPluginsCSS', $allPluginsCSS);
    //construction du switch qui retourne la classe du plugin seon le type de question
    $tpl->assign('allPlugins', $allPlugins);


    //----------------------------------------------
    //insertion du fichier de langue
    $language = $xoopsConfig['language'];
    $langFile = $rootApp . QUIZMAKER_FLD_LANGUAGE_JS . "/quiz-" . $language . ".js";
    if (!file_exists($langFile)) { //JJDai : peut-etre forcer overwrite
        //self::buildJsLanguage($langFile);
        //$language = english;
        $messagesHandler->buildJsLanguage($language);
    }
    $tpl->assign('urlApp', $urlApp);
    $tpl->assign('urlPlugins', $urlPlugins);
    $tpl->assign('language', $language);
    

    //----------------------------------------------
    $quizUrl = QUIZMAKER_URL_UPLOAD_QUIZ . "/{$name}";
    $tpl->assign('quizUrl', $quizUrl);
    $tpl->assign('questions', 'quiz-questions');
    $tpl->assign('options', 'quiz-options');
 
    //attention à l'ordre de chargement des JS, "quiz-main" doit absolument être en dernier
    $jsArr = ['fnc_timer','fnc_progressBar','fnc_zoom','fnc_array','fnc_string', 'clsGroup',
              'fnc_htmlObjects','quiz_functions','fnc_interface','quiz_events','quiz_main',
              'clsGame', 'clsGridImg', 'clsListImg'];
    $tpl->assign('jsArr', $jsArr);

    //-------------------------------------------------
    $tpl->assign('outline', true);
    $tpl->assign('quiz_execution', 2);
    $content = $tpl->fetch('db:quizmaker_admin_quiz_inline.tpl' );    
    $fileName =  "{$path}/{$name}/index.html";
    \JANUS\FSO\saveTexte2File($fileName, $content);   
    
    //-------------------------------------------------
    $tpl->assign('outline', false);
    $tpl->assign('quiz_execution', 1);
    $content = $tpl->fetch('db:quizmaker_admin_quiz_inline.tpl' );    
    $fileName =  "{$path}/{$name}/index.tpl";
    \JANUS\FSO\saveTexte2File($fileName, $content);   
     
}

?>