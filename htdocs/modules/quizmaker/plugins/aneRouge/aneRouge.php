<?php
//namespace XoopsModules\Quizmaker;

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

use XoopsModules\Quizmaker AS FQUIZMAKER;
include_once QUIZMAKER_PATH_MODULE . "/class/Plugins.php";

defined('XOOPS_ROOT_PATH') || die('Restricted access');

        include_once("aneRouge-html.php");
/**
 * Class Object Answers
 */
class Plugin_aneRouge extends XoopsModules\Quizmaker\Plugins
{
    use AneRougeAdmin;
    
var $_noTangram = '_no_tangram';
var $_noDefi = '_no_defi';
     
	/**
	 * Constructor 
	 *
	 */
	public function __construct()
	{
        parent::__construct("aneRouge", 0, "games");
        $this->setVersion('1.2', '2026-10-04', 'JJDai (jjd@orange.fr)');

        $this->hasImageMain = true;
        $this->multiPoints = false;
        $this->hasShuffleAnswers = false;
        $this->hasZoom = true;
        $this->maxPropositions = 5;
        $this->isQuestion = true;

        $this->optionsDefaults = ['maxAttempts'     => 0,
                                  'disposition'     => 'disposition-00'];
        
        $this->addMessages();        
    }

	/**
	 * @static function &getInstance
	 *
	 * @param null
	 */
	public static function getInstance()
	{
		static $instance = false;
		if (!$instance) {
			$instance = new self();
		}
	}

/* **********************************************************
*
* *********************************************************** */
	public function loadJS()
	{
        $jsArr =  array('AneRouge-pieces');
        $jsPath = QUIZMAKER_PATH_PLUGINS_PHP . "/{$this->pluginName}/js/";
        $jsUrl = QUIZMAKER_URL_PLUGINS_PHP   . "/{$this->pluginName}/js/";  
        
        //chargement des autres JS utilisé uniquement dans l'admin du module
        foreach($jsArr as $k=>$js){
            $f = $jsPath . $js . ".js";  
             //echo "javascript du plugin : {$f}<hr>";
            if (file_exists($f)){
              $url = $jsUrl . $js . ".js";  
              //echo "javascript du plugin <br>{$jsPath}<br>{$url}<hr>";
              $GLOBALS['xoTheme']->addScript($url);
            }
        }
//echoArray($jsArr);
    }


/* **********************************************************
* \modules\quizmaker\assets\js\quiz-org\plugins\tangram\images\vignettes
* /modules/quizmaker/plugins/tangram/images/vignettes
* *********************************************************** */
 	public function getFormOptions($caption, $optionName, $jsonValues = null, $folderJS = null)
 	{
    global $quizHandler;
      $tValues = $this->getOptions($jsonValues, $this->optionsDefaults);
      $trayOptions = $this->getNewXFTableOptions($caption);  
      
      //--------------------------------------------------------------------  
      $name = 'maxAttempts';
      $inpMaxAttemps = new \XoopsFormNumber(_AP_QUIZMAKER__MAXTRY,  "{$optionName}[{$name}]", $this->lgPoints, $this->lgPoints, $tValues[$name], 'style="background:#FFCC66;"');
      $inpMaxAttemps->setMinMax(0, 12, _AM_QUIZMAKER_UNIT_ATTEMPTS);
      //$inpMaxAttemps->setDescription(_AM_QUIZMAKER_UNIT_ATTEMPTS_DESC);
      $trayOptions ->addElementOption($inpMaxAttemps);  
      
      //-----------------------------------------------------
      // disposition 
      include (QUIZMAKER_PATH_PLUGINS_INCLUDE . "/options_disposition.php");

      //--------------------------------------------------------------------   
      //insertion des messages de transition
      include (QUIZMAKER_PATH_PLUGINS_INCLUDE . "/options_messages.php");

      //--------------------------------------------------------------------           
      
      return $trayOptions;
    }
    
/* *************************************************
*
* ************************************************** */
 	public function getForm($questId, $quizId)
 	{
        global $utility, $answersHandler;
        $indev = true;

        $options = $this->getOptionsByQuestId($questId);
        
        $answers = $answersHandler->getListByParent($questId);
        $this->initFormForQuestion();
        //-------------------------------------------------
        $trayAllAns = new XoopsFormElementTray  ('', $delimeter = '<br>');  
        
        $k = 0;
        $ans = (isset($answers[$k])) ? $answers[$k] : null;
        

        //chargement préliminaire des éléments nécéssaires et initialistion du tableau $tbl
        include(QUIZMAKER_PATH_PLUGINS_INCLUDE . "/getFormGroup.php");
        
        
        $idsArr = [];        
        $idsArr['propositionId'] = $this->getName($k, 'proposition');
        $idsArr['bufferId'] = $this->getName($k, 'buffer');
        $idsArr['bufferHiddenId'] = $this->getName($k, 'bufferHiddenId');
        
        
        if($indev == true){
            $inpBuffer = new \XoopsFormTextArea('code', $idsArr['bufferHiddenId'], $buffer, 5, $cols = 80);
        }else{
            $inpBuffer = new \XoopsFormHidden($idsArr['bufferHiddenId'], $buffer);
        }
        $this->trayGlobal->addElement($inpBuffer);

        //echo "<hr>z===>propositionId = {$idsArr['propositionId']}<hr>";

        $this->trayGlobal->addElement($this->getFormPlateau($options, $idsArr, $indev));
        
        
        if($indev == true){
            $inpProposition = new \XoopsFormText("titre", $idsArr['propositionId'], $this->lgMot4, $this->lgMot5, $proposition);
            $inpBuffer = new \XoopsFormTextArea('code', $idsArr['bufferId'], $buffer, 5, $cols = 80);
        }else{
            $inpProposition = new \XoopsFormHidden($idsArr['propositionId'], $proposition);
            $inpBuffer = new \XoopsFormHidden($idsArr['bufferId'], $buffer);
        }
        $this->trayGlobal->addElement($inpProposition);
        $this->trayGlobal->addElement($inpBuffer);
        
        
        
        //----------------------------------------------------------
        //$this->trayGlobal->addElement($trayAllAns);
		return $this->trayGlobal;
	}
/*
public function getFormGroupzzz(&$trayAllAns, $group, $answers, $titleGroup, $firstItem, $options, $path='')
{ 
        
  reset($answers);
        $tbl = $this->getNewXoopsTableXtray();
        $tbl->addTdStyle(0, "width:5%;");
        $tbl->addTdStyle(1, "width:10%;");
        $tbl->addTdStyle(2, "width:80px;text-align:center;");
        //$tbl->addTdStyle(3, "width:50px;text-align:center;");
        $tbl->addTitle('', _LG_PLUGIN_TANGRAM_DEFIS, _AM_QUIZMAKER_PLUGIN_POINTS);        
        $weight = 0;        
      $fldPLuginOrg = $this->pluginName . '/defis/' . $options['tangram'] . '/defis';      
      $path =  FQUIZMAKER\getFolder('p', "pj" , $fldPLuginOrg);
      //echo "path = {$fldPLuginOrg} === {$path}<br>";
      
      $fld = $this->pluginName . "/images/{$this->_noDefi}.png";
      $pathImgNull =  FQUIZMAKER\getFolder('u', "pj" , $fld); 
//echo "===>pathImgNull : <br>{$pathImgNull}<br>" ;           

//D:/_JJD-WorkSpace-D/Wamp-Serveur/Sites/xoops-2511c-fr/htdocs/modules/quizmaker/assets/js/quiz-org/plugins/tangram/defis
//D:\_JJD-WorkSpace-D\Wamp-Serveur\Sites\xoops-2511c-fr\htdocs\modules\quizmaker\assets\js\quiz-org\plugins\tangram\defis\classic\defis


        
        for($k = 0; $k < $this->maxPropositions; $k++){
            $ans = (isset($answers[$k])) ? $answers[$k] : null;
            //chargement préliminaire des éléments nécéssaires et initialistion du tableau $tbl
            include(QUIZMAKER_PATH_PLUGINS_INCLUDE . "/getFormGroup.php");
            //-------------------------------------------------
            $inpPropos = new \XoopsFormText('', $this->getName($k,'proposition'), $this->lgMot2, $this->lgMot2, $proposition);
            
            if(!$image1) $image1 = $this->_noDefi; //"{$this->_noDefi}.png";

            $name = $this->getName($k,'image1'); 
            $inpDefi = new \XoopsFormIconSelect('', $name, $image1, $path, 'solution');
            //$inpDefi->setImgToExclude($this->_noDefi); //_noTangram
            //if()
            $inpDefi->addImages($pathImgNull);

            $inpDefi->setExtension(false); //seule la racine du nom est utilisée dans le JS, pas besoin de l'extension
            $inpDefi->setSelectedIconSize(64, 64);
            $inpDefi->setIconSize(64, 64);
            $inpDefi->setGridIconNumber(6, 5);
            $inpDefi->setDescription(_LG_PLUGIN_TANGRAM_DESC);
  
                  
            //$inpPoints = new \XoopsFormNumber('',  $this->getName($i,'points'), $this->lgPoints, $this->lgPoints, $points);
            //$inpPoints->setMinMax(-30, 30);
            //$inpWeight = new \XoopsFormNumber('',  $this->getName($i,'weight'), $this->lgWeight, $this->lgWeight, $weight += 10);
            //$inpWeight->setMinMax(0, 999);
            $inpGroup = new \XoopsFormHidden($this->getName($k,'group'), $group);

        //----------------------------------------------------------
            //$tbl->addElement($inpChrono, $col, $k, '');
            $tbl->addElement($inpPropos, ++$col, $k);
            $tbl->addElement($inpDefi, ++$col, $k);
            //$tbl->addElement($inpPoints, ++$col, $k);
            //$tbl->addElement($inpGroup, $col, $k, '');
        }

        $trayAllAns->addElement($tbl);
        return $i+1;  // return le dernier index pour le groupe suivant

}
*/

/* *************************************************
*
* ************************************************** */
 	public function saveAnswers($answers, $questId, $quizId)
 	{
        global $utility, $answersHandler, $pluginsHandler;
        //$this->echoAns ($answers, $questId, $bExit = true);    
        //$answersHandler->deleteAnswersByQuestId($questId); 
    //echoArray($answers);exit;
        //--------------------------------------------------------    
        $k = 0;
            $ans = $answers[$k];
            include(QUIZMAKER_PATH_PLUGINS_INCLUDE . "/saveAnswers.php");
    		$ansObj->setVar('answer_id', $ans['id']);
    		$ansObj->setVar('answer_proposition', $ans['proposition']);
    		$ansObj->setVar('answer_buffer', $ans['buffer']);
    		$ansObj->setVar('answer_points', 0);
    		$ansObj->setVar('answer_weight', 0);
    		$ansObj->setVar('answer_image1', '');
    		$ansObj->setVar('answer_caption', '');
    		$ansObj->setVar('answer_inputs', 1);
        
		      $ret = $answersHandler->insert($ansObj);
        
            
    }
    

/* ********************************************
*
*********************************************** */
  public function getSolutions($questId, $boolAllSolutions = true){
  global $answersHandler;
  /*
		$ret = $this->getValues($keys, $format, $maxDepth);
		$ret['id']          = $this->getVar('answer_id');
		$ret['quest_id']    = $this->getVar('answer_quest_id');
		$ret['caption']      = $this->getVar('answer_caption');
		$ret['proposition'] = $this->getVar('answer_proposition');
		$ret['points']      = $this->getVar('answer_points');
		$ret['weight']      = $this->getVar('answer_weight');
		$ret['inputs']      = $this->getVar('answer_inputs');
  
  */
    // = "<tr style='color:%5\$s;'><td>%1\$s</td><td>%2\$s</td><td>%3\$s</td><td>%4\$s</td></tr>";
    $tpl = "<tr><td><span style='color:%5\$s;'>%1\$s</span></td>" 
             . "<td><span style='color:%5\$s;'>%2\$s</span></td>" 
             . "<td style='text-align:right;padding-right:5px;'><span style='color:%5\$s;'>%3\$s</span></td>"
             . "<td><span style='color:%5\$s;'>%4\$s</span></td></tr>";

    $answersAll = $answersHandler->getListByParent($questId, 'answer_points DESC,answer_weight,answer_id');
//    echoArray($answersAll);
    $ret = array();
    $scoreMax = 0;
    $scoreMin = 0;
    $html = array();

    $html[] = "<table class='quizTbl'>";
    
	foreach(array_keys($answersAll) as $i) {
		$ans = $answersAll[$i]->getValuesAnswers();
        $points = intval($ans['points']);
        if ($points > 0) {
            $scoreMax += $points;
            $color = QUIZMAKER_POINTS_POSITIF;
            $html[] = sprintf($tpl, $ans['proposition'], '&nbsp;===>&nbsp;', $points, _CO_QUIZMAKER_POINTS, $color);
        }elseif ($points < 0) {
            $scoreMin += $points;
            $color = QUIZMAKER_POINTS_NEGATIF;
            $html[] = sprintf($tpl, $ans['proposition'], '&nbsp;===>&nbsp;', $points, _CO_QUIZMAKER_POINTS, $color);
        }elseif($boolAllSolutions){
            $color = QUIZMAKER_POINTS_NULL;
            $html[] = sprintf($tpl, $ans['proposition'], '&nbsp;===>&nbsp;', $points, _CO_QUIZMAKER_POINTS, $color);
        }
	}
    $html[] = "</table>";
 
    $ret['answers'] = implode("\n", $html);
    $ret['scoreMin'] = $scoreMin;
    $ret['scoreMax'] = $scoreMax;
    //echoArray($ret);
    return $ret;
     }

} // fin de la class
//////////////////////////////////////////////////////
function startsWith(string $haystack, string $needle): bool
{
    if ($needle === '') {
        return true;
    }

    return strncmp($haystack, $needle, strlen($needle)) === 0;
}

/* ****************************
* ex : jsArr = constPhpToJS('_LG_PLUGIN_ANEROUGE_', 'JS_CLS'){
* */
function constPhpArray($prefixPHP, $prefixJS = ''){

    $prefix = $prefixPHP . $prefixJS;
    $stripPrefix = $prefixPHP;

    // 'user' évite de parcourir des milliers de constantes internes à PHP
    $userConstants = get_defined_constants(true)['user'] ?? [];

    $lgData = [];

    foreach ($userConstants as $name => $value) {
        //if (str_starts_with($name, $prefix)) {
        if (startsWith($name, $prefix)) {
            // _LG_PLUGIN_ANEROUGE_JS_CLS_TOTO -> JS_CLS_TOTO
            if($stripPrefix){
                $jsKey = substr($name, strlen($stripPrefix));
            }else{
                $jsKey = substr($name, strlen($prefix));
            }
            $lgData[$jsKey] = is_string($value) ? mb_strtolower($value, 'UTF-8') : $value;
        }
    }
    return $lgData;
}

/* ****************************
* ex : jsArr = constPhpToJS('_LG_PLUGIN_ANEROUGE_', 'JS_CLS'){
* */
function constPhpToJS($phpArr){

    // Sérialisation sécurisée pour injection dans une balise <script>
    $jsonLg = json_encode($phpArr,
        JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
        
    return $jsonLg;
}

?>
