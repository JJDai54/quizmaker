<?php

/*
 You may not change or alter any portion of this comment or credits
 of supporting developers from this source code or any supporting source code
 which is considered copyrighted (c) material of the original comment or credit authors.

 This program is distributed in the hope that it will be useful,
 but WITHOUT ANY WARRANTY; without even the implied warranty of
 MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
*/

/**
 * Quizmaker module for xoops
 *
 * @copyright     2020 XOOPS Project (https://xooops.org)
 * @license        GPL 2.0 or later
 * @package        quizmaker
 * @since          1.0
 * @min_xoops      2.5.9
 * @author         Jean-Jacques Delalandre - Email:<jjdelalandre@orange.fr> - Website:<https://xoopsfr.kiolo.fr>
 */
$isHelper = isset($quizmakerHelper);

if(isset($quizmakerHelper)){
    define ("QUIZMAKER_SHOW_TPL_NAME", $quizmakerHelper->getConfig('displayTemplateName') );
}else{
    define ("QUIZMAKER_SHOW_TPL_NAME", 0);
}
 
// if (isset($xoopsModuleConfig)) 
//     define('QUIZMAKER_SHOW_TPL_NAME', $xoopsModuleConfig['displayTemplateName']);
// else 
//     define('QUIZMAKER_SHOW_TPL_NAME', 0);
 
define ('QUIZMAKER_ADMIN_PERM', true); 

 
if (!defined('XOOPS_ICONS32_PATH')) {
	define('XOOPS_ICONS32_PATH', XOOPS_ROOT_PATH . '/Frameworks/moduleclasses/icons/32');
}
if (!defined('XOOPS_ICONS32_URL')) {
	define('XOOPS_ICONS32_URL', XOOPS_URL . '/Frameworks/moduleclasses/icons/32');
}

define('QUIZMAKER_DIRNAME', 'quizmaker');
//-------------- folders ------------------------------
define('QUIZMAKER_FLD_MODULE',   '/modules/'. QUIZMAKER_DIRNAME);
define('QUIZMAKER_FLD_UPLOADS',   '/'. QUIZMAKER_DIRNAME);
define('QUIZMAKER_FLD_QUIZ_JS',  '/assets/js');
define('QUIZMAKER_FLD_QUIZ_ORG', '/quiz-org');
define('QUIZMAKER_FLD_QUIZ_MIN', '/quiz-min');
define('QUIZMAKER_FLD_UPLOAD_QUIZ_JS', '/quiz-js');
define('QUIZMAKER_FLD_PLUGINS_JS', '/plugins');
define('QUIZMAKER_FLD_PLUGINS_PHP', '/plugins');
define('QUIZMAKER_FLD_LANGUAGE_JS', '/language');

define('QUIZMAKER_FLD_PLUGIN_IMAGES', '/images');
define('QUIZMAKER_FLD_PLUGIN_SOUNDS', '/sounds');
define('QUIZMAKER_FLD_EXPORT', '/export');
define('QUIZMAKER_FLD_IMPORT', '/import');
define('QUIZMAKER_FLD_IMPORT_BATCH', '/import_batch');

define('QUIZMAKER_FLD_IMAGES', '/__images__');
define('QUIZMAKER_FLD_SOUNDS', '/__sounds__');
//-------------- path ------------------------------
define('QUIZMAKER_PATH_MODULE', XOOPS_ROOT_PATH . QUIZMAKER_FLD_MODULE);
define('QUIZMAKER_PATH_PLUGINS_PHP', QUIZMAKER_PATH_MODULE . QUIZMAKER_FLD_PLUGINS_PHP);
define('QUIZMAKER_PATH_UPLOAD', XOOPS_UPLOAD_PATH.'/'.QUIZMAKER_DIRNAME);
define('QUIZMAKER_PATH_UPLOAD_EXPORT', QUIZMAKER_PATH_UPLOAD . QUIZMAKER_FLD_EXPORT);
define('QUIZMAKER_PATH_UPLOAD_IMPORT', QUIZMAKER_PATH_UPLOAD. QUIZMAKER_FLD_IMPORT);
define('QUIZMAKER_PATH_UPLOAD_IMPORT_BATCH', QUIZMAKER_PATH_UPLOAD.QUIZMAKER_FLD_IMPORT_BATCH);
define('QUIZMAKER_PATH_UPLOAD_QUIZ', QUIZMAKER_PATH_UPLOAD . QUIZMAKER_FLD_UPLOAD_QUIZ_JS);

define('QUIZMAKER_PATH_PLUGINS_INCLUDE', QUIZMAKER_PATH_MODULE . "/plugins_include");
//-------------- url ------------------------------
define('QUIZMAKER_URL_MODULE', XOOPS_URL . QUIZMAKER_FLD_MODULE);
define('QUIZMAKER_URL_ASSETS', QUIZMAKER_URL_MODULE.'/assets');

// echo "<hr>" . QUIZMAKER_URL_ADMIN . "<br>" . getQMFolder('u', 'm', 'admin/index.php') . "<hr>";

define('QUIZMAKER_URL_PLUGINS_PHP',  QUIZMAKER_URL_MODULE . QUIZMAKER_FLD_PLUGINS_PHP);
define('QUIZMAKER_URL_UPLOAD', XOOPS_UPLOAD_URL.'/'.QUIZMAKER_DIRNAME);
define('QUIZMAKER_URL_UPLOAD_QUIZ',  QUIZMAKER_URL_UPLOAD  . QUIZMAKER_FLD_UPLOAD_QUIZ_JS);

//replacer les url precedente par les suivante, 
//les constantes XOOPS_URL  XOOPS_UPLOAD_URL peuvent être ajouter au dernier moment
//dns certain cas elles sont génaante notemment quand il faut les enregistrer en base

//-------------- path et url poour quiz_org ou quiz_min ------------------------------
/*
$useJsMinified = $quizmakerHelper->getConfig('use_minified_files');
define('QUIZMAKER_QUIZ_JS_TO_RUN', QUIZMAKER_FLD_QUIZ_JS . (($useJsMinified) ? QUIZMAKER_FLD_QUIZ_MIN : QUIZMAKER_FLD_QUIZ_ORG)) ;
*/
define('QUIZMAKER_PATH_QUIZ_ORG', QUIZMAKER_PATH_MODULE . QUIZMAKER_FLD_QUIZ_JS . QUIZMAKER_FLD_QUIZ_ORG);
define('QUIZMAKER_PATH_QUIZ_MIN', QUIZMAKER_PATH_UPLOAD . QUIZMAKER_FLD_QUIZ_MIN );

// define('QUIZMAKER_PATH_QUIZ_MIN2', getQMFolder('p','u', QUIZMAKER_FLD_QUIZ_MIN));
// echo "<hr>" . QUIZMAKER_PATH_QUIZ_MIN . "<br>" . QUIZMAKER_PATH_QUIZ_MIN2 . "<hr>";
define('QUIZMAKER_URL_QUIZ_ORG', QUIZMAKER_URL_MODULE . QUIZMAKER_FLD_QUIZ_JS . QUIZMAKER_FLD_QUIZ_ORG);

if ($isHelper && $quizmakerHelper->getConfig('use_minified_files')){
    define('QUIZMAKER_QUIZ_JS_TO_RUN',    QUIZMAKER_FLD_QUIZ_MIN);
    define('QUIZMAKER_PATH_QUIZ_JS',      QUIZMAKER_PATH_UPLOAD . QUIZMAKER_QUIZ_JS_TO_RUN);
    define('QUIZMAKER_PATH_QUIZ_IMAGES',  QUIZMAKER_PATH_UPLOAD  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_IMAGES);
    define('QUIZMAKER_PATH_QUIZ_SOUNDSS', QUIZMAKER_PATH_UPLOAD . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_SOUNDS);
    define('QUIZMAKER_URL_PLUGINS_JS',    QUIZMAKER_URL_UPLOAD  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_PLUGINS_JS);
    define('QUIZMAKER_URL_QUIZ_JS',       QUIZMAKER_URL_UPLOAD  . QUIZMAKER_QUIZ_JS_TO_RUN);
    define('QUIZMAKER_URL_QUIZ_IMAGES',   QUIZMAKER_URL_UPLOAD  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_IMAGES);
    define('QUIZMAKER_URL_QUIZ_SOUNDSS',  QUIZMAKER_URL_UPLOAD . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_SOUNDS);
}else{
    define('QUIZMAKER_QUIZ_JS_TO_RUN',   QUIZMAKER_FLD_QUIZ_JS . QUIZMAKER_FLD_QUIZ_ORG);
    define('QUIZMAKER_PATH_QUIZ_JS',     QUIZMAKER_PATH_MODULE . QUIZMAKER_QUIZ_JS_TO_RUN);
    define('QUIZMAKER_PATH_QUIZ_IMAGES', QUIZMAKER_PATH_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_IMAGES);
    define('QUIZMAKER_PATH_QUIZ_SOUNDS', QUIZMAKER_PATH_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_SOUNDS);
    define('QUIZMAKER_URL_PLUGINS_JS',   QUIZMAKER_URL_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_PLUGINS_JS);
    define('QUIZMAKER_URL_QUIZ_JS',      QUIZMAKER_URL_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN);
    define('QUIZMAKER_URL_QUIZ_IMAGES',  QUIZMAKER_URL_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_IMAGES);
    define('QUIZMAKER_URL_QUIZ_SOUNDS',  QUIZMAKER_URL_MODULE  . QUIZMAKER_QUIZ_JS_TO_RUN . QUIZMAKER_FLD_SOUNDS);
}
/* QUIZMAKER_PATH_UPLOAD_QUIZ
if ($isHelper && $quizmakerHelper->getConfig('use_minified_files')){
}else{
}
*/
//-------------- / folders ------------------------------


/***
 * $folder : sous dossier
 * $options : M:Module/void:Uploads, U:FullUrl/void:FullPath, 
 * ***/
function getQMFolder($domaine, $subfld){
  
    switch(strtoupper(substr($domaine."x",0,1))){
        case 'U': $ret = XOOPS_URL ;  break;
        case 'P': $ret = XOOPS_ROOT_PATH ; break;
        default: $ret = ''; break;
    }
    
    $slash = ($ret) ? '/' : '';
    switch(strtoupper(substr($subfld."x",0,1))){
        case 'U': $ret .= $slash . 'uploads/' . QUIZMAKER_DIRNAME; break;
        case 'M': $ret .= $slash . 'modules/' . QUIZMAKER_DIRNAME; break;
        case 'T': $ret .= $slash . 'themes/'  . QUIZMAKER_DIRNAME; break;
    }
 
    $numArgs = func_num_args();    
    for($h = 2 ; $h < $numArgs; $h++){
        //echo "===>{$h}->{$ret}<br>";
        $arg = func_get_arg($h);
        $ret .= ((substr($arg,0,1) == '/') ? '' : '/') . $arg;
        //echo "===>{$h}->{$ret}<br>";
    }

    return $ret;
}

///--------------Obsolete----------------------

//-------------- autres constantes ------------------------------
define('QUIZMAKER_CAT_NAME_FOR_EXEMPLE', 'Plugins QuizMaker');
define('QUIZMAKER_PROPOSITION_VIDE', '$_void_$');
define('QUIZMAKER_SEP_EXP', '|');


define('QUIZMAKER_SELECT_ONCHANGE', 'onchange="document.quizmaker_select_filter.sender.value=this.name;document.quizmaker_select_filter.submit();"');
define('QUIZMAKER_ADD_ID', true);
define('QUIZMAKER_REQUIS', "<span style='color:red;'>*</span>");

define('QUIZMAKER_POINTS_POSITIF', 'blue');
define('QUIZMAKER_POINTS_NULL', 'black');
define('QUIZMAKER_POINTS_NEGATIF', 'red');

define('QUIZMAKER_FORMAT_DATE_SQL', 'Y-m-d h:i:s');
define('QUIZMAKER_FORMAT_DATE', 'd-m-Y h:i:s');

define('QUIZMAKER_TYPE_FORM_QUESTION',   0);
define('QUIZMAKER_TYPE_FORM_BEGIN',  1);
define('QUIZMAKER_TYPE_FORM_GROUP', 2);
define('QUIZMAKER_TYPE_FORM_END', 3);
define('QUIZMAKER_TYPE_FORM_INFO', 4);
define('QUIZMAKER_TYPE_FORM_ANSWER', 5);

define('QUIZMAKER_ALL', '__ALL__');
define('QUIZMAKER_ALL_ITEMS_KEY', '(*)');
define('QUIZMAKER_ALL_ITEMS_LIB', '(*)');
define('QUIZMAKER_TIMER_MAX', 360);

define('QUIZMAKER_PREFIX_OPTIONS_NAME', 'quest_options');
define('QUIZMAKER_PREFIX_CAT', '_CO_QUIZMAKER_PLUGIN_CAT_');    
define('QBR', '<br>');   
 
define('QUIZMAKER_FORCE_START_TIMER_ON',       1);    
define('QUIZMAKER_FORCE_START_TIMER_DEFAULT',  0);    
define('QUIZMAKER_FORCE_START_TIMER_OFF',     -1);    
    
    
define('QUIZMAKER_BG_LIST_CAT', '#FFCC99');    
define('QUIZMAKER_BG_LIST_QUIZ', '#CCFFFF');    
define('QUIZMAKER_BG_LIST_QUEST', '#E0FFF0');    
define('QUIZMAKER_BG_LIST_TYPEQUEST', '#FFFFCC');    
define('QUIZMAKER_BG_LIST_PLUGIN', '#FFE0E0');    
define('QUIZMAKER_BG_LIST_TYPEIMPORT', '#FFFFCC');    
define('QUIZMAKER_BG_LIST_GROUP', 'lightblue');    
define('QUIZMAKER_BG_LIST_POINTS', '#FFCC99');    
define('QUIZMAKER_BG_LIST_TIMER', '#FFCC99');    

define('QUIZMAKER_BG_LIST_FROM', '#CCFF99');    
define('QUIZMAKER_BG_LIST_TO', '#FFE100');    
define('QUIZMAKER_BG_LIST_NONE', '#EAEAEA');    



$h = 0;
define('QUIZMAKER_BIT_START_BUTTON', $h++);
define('QUIZMAKER_BIT_SHOW_SCOREMINMAX', $h++);
define('QUIZMAKER_BIT_SHOW_ALLSOLUTIONS', $h++);
define('QUIZMAKER_BIT_SHOW_SLIDEBAR', $h++);
define('QUIZMAKER_BIT_ALLOWEDPREVIOUS', $h++);
define('QUIZMAKER_BIT_USETIMER', $h++);
define('QUIZMAKER_BIT_SHUFFLEQUESTIONS', $h++);
define('QUIZMAKER_BIT_SHOW_RESULTPOPUP', $h++);
define('QUIZMAKER_BIT_SUBMIT_BUTTON', $h++);
define('QUIZMAKER_BIT_SHOW_HORLOGE', $h++);
define('QUIZMAKER_BIT_REPOSITION_WINDOW', $h++);
define('QUIZMAKER_BIT_HIDE_INTERFACE', $h++);
define('QUIZMAKER_BIT_FULL_SCREEN', $h++);

$h = 0;
define('QUIZMAKER_BIT_SHOW_PLUGIN', $h++);
define('QUIZMAKER_BIT_SHOW_RELOADANSWERS', $h++);
define('QUIZMAKER_BIT_SHOW_GOTOSLIDE', $h++);
define('QUIZMAKER_BIT_SHOW_GOODANSWERS', $h++);
define('QUIZMAKER_BIT_SHOW_BADANSWERS', $h++);
define('QUIZMAKER_BIT_SHOW_LOG', $h++);
define('QUIZMAKER_BIT_SHOW_RESULTALLWAYS', $h++);
define('QUIZMAKER_BIT_SHOW_REPONSESBOTTOM', $h++);
define('QUIZMAKER_BIT_SHOW_RIGHT_CLICK_MENU', $h++);
define('QUIZMAKER_BIT_SHOW_CHEATER', $h++);
define('QUIZMAKER_BIT_SHOW_MODE_NORMAL', $h++);

//-----------------------------------------------------

$h=10;
define('QUIZMAKER_PLUGIN_CAT_PAGE', $h++);
define('QUIZMAKER_PLUGIN_CAT_CLASSIQUE', $h++);
define('QUIZMAKER_PLUGIN_CAT_MATCHITEMS', $h++);
define('QUIZMAKER_PLUGIN_CAT_GROUPS', $h++);
define('QUIZMAKER_PLUGIN_CAT_ORDRE', $h++);
define('QUIZMAKER_PLUGIN_CAT_TEXT', $h++);
define('QUIZMAKER_PLUGIN_CAT_IMAGES', $h++);
define('QUIZMAKER_PLUGIN_CAT_MISCELLANEOUS', $h++);
define('QUIZMAKER_PLUGIN_CAT_FIRST_LAST', $h++);
define('QUIZMAKER_PLUGIN_CAT_GAMES', $h++);


$h=1;
define('QUIZMAKER_PERMIT_CATEGORIES',  $h++);
define('QUIZMAKER_PERMIT_IMPORTS', $h++);
define('QUIZMAKER_PERMIT_XXXXX', $h++);
define('QUIZMAKER_PERMIT_EXPORT',  $h++);
define('QUIZMAKER_PERMIT_PARTICIPATIONS',  $h++);
define('QUIZMAKER_PERMIT_MINIFY',  $h++);
define('QUIZMAKER_PERMIT_MESSAGES_JS',  $h++);
define('QUIZMAKER_PERMIT_CLONE',        $h++);
define('QUIZMAKER_PERMIT_PERMISSIONS',  $h++);
define('QUIZMAKER_PERMIT_PROPOSITIONS', $h++);
define('QUIZMAKER_PERMIT_PLAYERS', $h++);

define('QUIZMAKER_NO_ICON', '-no_icon.png');

define('QUIZMAKER_TPL_IMG1', "<img src='%s/%s' alt='' title='%s' style='height:64px;'>");
define('QUIZMAKER_TPL_IMG2', "<img src='%s/%s' alt='' title='%s' style='height:64px;background:%s'>");
define('QUIZMAKER_TPL_DELETE', "<span style='color:red'>X</span>");

define('QUIZMAKER_SELECTOR_DIFFICUT_MODE', 1); //0= boutons radio - 1 = liste déroulante
define('QUIZMAKER_DIFFICUTY_MODULO', 5); //4+1
define('QUIZMAKER_MAX_ATTEMPTS', 12); //maximium de tentatives par défaut

define('QUIZMAKER_DISPLAY_QUIZ', "quiz_display_db.php"); //fichier php de lancement des quiz
$quizDisplay = QUIZMAKER_DISPLAY_QUIZ;

define('QUIZMAKER_OPTIONS_BREAK_STYLE', "<div class='quiz_linebreak_options'>%s</div>"); 

//code communs pour getFormOptions des plugins
/*
define('QUIZMAKER_OPT_NAME_VARIATION', 'variation');
define('QUIZMAKER_OPT_NAME_HEIGHT1', 'height1');
define('QUIZMAKER_OPT_NAME_HEIGHT2', 'height2');
*/



// Module Information
$localLogo = getQMFolder('u', 'm', 'assets/images/jean-jacques_delalandre_logo.png');
$copyright = "<a href='http://oritheque.fr' title='Origami' target='_blank'><img src='".$localLogo."' alt='Origami' /></a>";


include_once XOOPS_ROOT_PATH . '/class/xoopsrequest.php';
include_once QUIZMAKER_PATH_MODULE . '/include/functions.php';


