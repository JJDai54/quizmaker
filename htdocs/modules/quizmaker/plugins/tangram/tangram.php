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


/**
 * Class Object Answers
 */
class Plugin_tangram extends XoopsModules\Quizmaker\Plugins
{
var $_noTangram = '_no_tangram';
var $_noDefi = '_no_defi';
     
	/**
	 * Constructor 
	 *
	 */
	public function __construct()
	{
        parent::__construct("tangram", 0, "games");
        $this->setVersion('1.2', '2025-04-20', 'JJDai (jjd@orange.fr)');

        $this->hasImageMain = false;
        $this->multiPoints = true;
        $this->hasShuffleAnswers = false;
        $this->hasZoom = true;
        $this->maxPropositions = 5;
        $this->isQuestion = true;

        $this->optionsDefaults = ['tangram'           => $this->_noTangram, 
                                  'difficulte'        => 1, 
                                  'showSilhouette'    => 0, 
                                  'silhouetteOpacity' => 0.5,
                                  'silhouetteColor'   => 'silver',
                                  'snapThreshold'      => 12, //pixels
                                  'consigneMode'      => 0, //secondes
                                  'profile'           => 'user',
                                  'fillColor'         => 1,
                                  'randomPosition'    => true,
                                  'flippedAllowed'    => false,
                                  'disposition'       => 'disposition-00'];
        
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
* \modules\quizmaker\assets\js\quiz-org\plugins\tangram\images\vignettes
* /modules/quizmaker/plugins/tangram/images/vignettes
* *********************************************************** */
 	public function getFormOptions($caption, $optionName, $jsonValues = null, $folderJS = null)
 	{
    global $quizHandler;
      $tValues = $this->getOptions($jsonValues, $this->optionsDefaults);
      $trayOptions = $this->getNewXFTableOptions($caption);  
      
      //--------------------------------------------------------------------  
      $fldPLuginOrg = $this->pluginName . '/images/vignettes';      
      $path =  FQUIZMAKER\getFolder('p', "pj" , $fldPLuginOrg);
      //echo "path = {$fldPLuginOrg} === {$path}<br>";

      $fld = $this->pluginName . "/images/{$this->_noTangram}.png";
      $pathImgNull =  FQUIZMAKER\getFolder('u', "pj" , $fld); 
      
      $name = 'tangram'; 
      $inpTangram = new \XoopsFormIconSelect("<br>" . _LG_PLUGIN_TANGRAM, "{$optionName}[{$name}]", $tValues[$name], $path);
      if($tValues[$name] == $this->_noTangram)  $inpTangram->addImages($pathImgNull);      
      $inpTangram->setExtension(false); //seule la racine du nom est utilisée dans le JS, pas besoin de l'extension
      //$inpTangram->setImgToExclude($this->_noTangram);
      $inpTangram->setSelectedIconSize(64, 64);
      $inpTangram->setIconSize(64, 64);
      $inpTangram->setDescription(_LG_PLUGIN_TANGRAM_DESC);
      $trayOptions->addElementOption($inpTangram);     
      
      if($tValues[$name] == $this->_noTangram)  {
        $avertissement = new XoopsFormLabel(_AP_QUIZMAKER_AVERTISSEMENT, FQUIZMAKER\getMsgStyle(_LG_PLUGIN_TANGRAM_AVERTISSEMENT_0 . "<br>" . _LG_PLUGIN_TANGRAM_AVERTISSEMENT_1,'red'));
        $trayOptions->addElementOption($avertissement);     
        return $trayOptions;
      }else{
        $avertissement = new XoopsFormLabel(_AP_QUIZMAKER_AVERTISSEMENT, FQUIZMAKER\getMsgStyle(_LG_PLUGIN_TANGRAM_AVERTISSEMENT_1,'red'));
        $trayOptions->addElementOption($avertissement);     
      }
        
      $name = 'showSilhouette'; 
      $inpShowSilhouette = new \XoopsFormRadioYN(_LG_PLUGIN_TANGRAM_SHOW_SILHOUETTE, "{$optionName}[{$name}]", $tValues[$name]);
      $inpShowSilhouette->setDescription(_LG_PLUGIN_TANGRAM_SHOW_SILHOUETTE_DESC);
      $trayOptions->addElementOption($inpShowSilhouette);     

      $name = 'randomPosition'; 
      $inpRandomPosition = new \XoopsFormRadioYN(_LG_PLUGIN_TANGRAM_RANDOM_POSITION, "{$optionName}[{$name}]", $tValues[$name]);
      $inpRandomPosition->setDescription(_LG_PLUGIN_TANGRAM_RANDOM_POSITION_DESC);
      $trayOptions->addElementOption($inpRandomPosition);     
      
      $name = 'flippedAllowed'; 
      $inpFlippedAllowed = new \XoopsFormRadioYN(_LG_PLUGIN_TANGRAM_FLIPPED_ALLOWED, "{$optionName}[{$name}]", $tValues[$name]);
      $inpFlippedAllowed->setDescription(_LG_PLUGIN_TANGRAM_FLIPPED_ALLOWED_DESC);
      $trayOptions->addElementOption($inpFlippedAllowed);     
      
      $name = 'silhouetteOpacity'; 
      $inpSilhouetteOpacity = new \XoopsFormNumber(_LG_PLUGIN_TANGRAM_OPACITY_SILHOUETTE,  "{$optionName}[{$name}]", $this->lgPoints, $this->lgPoints, $tValues[$name]);
      $inpSilhouetteOpacity->setDescription(_LG_PLUGIN_TANGRAM_OPACITY_SILHOUETTE_DESC);
      $inpSilhouetteOpacity->setMinMax(0.1, 1, '', "0.1");
      $trayOptions->addElementOption($inpSilhouetteOpacity);    

      $name = 'silhouetteColor';
      $inpSilhouetteColor= new \XoopsFormColorPicker(_LG_PLUGIN_TANGRAM_SILHOUETTE_COLOR, "{$optionName}[{$name}]", $tValues[$name]);
      $trayOptions->addElementOption($inpSilhouetteColor);

      
      $name = 'fillColor'; 
      //$inpFillColor = new \XoopsFormRadio(_LG_PLUGIN_TANGRAM_FILL_COLOR, "{$optionName}[{$name}]", $tValues[$name]);
      $inpFillColor = new \XoopsFormSelect(_LG_PLUGIN_TANGRAM_FILL_COLOR, "{$optionName}[{$name}]", $tValues[$name]);
      $inpFillColor->addOption(0, _LG_PLUGIN_TANGRAM_FILL_CCOLOR_ORIGINAL);
      $inpFillColor->addOption(1, _LG_PLUGIN_TANGRAM_FILL_CCOLOR_SAME_COLOR);
      $inpFillColor->addOption(2, _LG_PLUGIN_TANGRAM_FILL_CCOLOR_DIFFERENT);
      $inpFillColor->setDescription(_LG_PLUGIN_TANGRAM_FILL_CCOLOR_DESC);
      $trayOptions->addElementOption($inpFillColor);   
        
      $name = 'snapThreshold'; 
      $inpSnapThreshold = new \XoopsFormNumber(_LG_PLUGIN_TANGRAM_MAGNETISME,  "{$optionName}[{$name}]", $this->lgPoints, $this->lgPoints, $tValues[$name]);
      $inpSnapThreshold->setDescription(_LG_PLUGIN_TANGRAM_MAGNETISME_DESC);
      $inpSnapThreshold->setMinMax(0, 32, _AM_QUIZMAKER_UNIT_PIXELS, "1");
      $trayOptions->addElementOption($inpSnapThreshold);    
        
        
      $name = 'consigneMode'; 
      $inpShowConsigne = new \XoopsFormNumber(_LG_PLUGIN_TANGRAM_CONSIGNE_MODE,  "{$optionName}[{$name}]", $this->lgPoints, $this->lgPoints, $tValues[$name]);
      $inpShowConsigne->setDescription(_LG_PLUGIN_TANGRAM_CONSIGNE_MODE_DESC);
      $inpShowConsigne->setMinMax(0, 30, _AM_QUIZMAKER_UNIT_SECONDS, "1");
      $trayOptions->addElementOption($inpShowConsigne);    

      //--------------------------------------------------
      
      $name = 'difficulte';
      $inpDifficulte = new \XoopsFormSelect(_LG_PLUGIN_TANGRAM_DIFFICULTE, "{$optionName}[{$name}]", $tValues[$name]);   
      $inpDifficulte->setDescription(_LG_PLUGIN_TANGRAM_DIFFICULTE_DESC);
      $inpDifficulte->addOption(0, _LG_PLUGIN_TANGRAM_DIFFICULTE_0);
      $inpDifficulte->addOption(1, _LG_PLUGIN_TANGRAM_DIFFICULTE_1);
      $inpDifficulte->addOption(2, _LG_PLUGIN_TANGRAM_DIFFICULTE_2);
      $inpDifficulte->addOption(3, _LG_PLUGIN_TANGRAM_DIFFICULTE_3);
      $trayOptions->addElementOption($inpDifficulte);     
      
      $name = 'profile';
      $inpProfile = new \XoopsFormSelect(_LG_PLUGIN_TANGRAM_PROFILE, "{$optionName}[{$name}]", $tValues[$name]);   
      $inpProfile->setDescription(_LG_PLUGIN_TANGRAM_PROFILE_DESC);
      $inpProfile->addOption('dev',  _LG_PLUGIN_TANGRAM_PROFILE_DEV);
      $inpProfile->addOption('test', _LG_PLUGIN_TANGRAM_PROFILE_TEST);
      $inpProfile->addOption('user', _LG_PLUGIN_TANGRAM_PROFILE_USER);
      $trayOptions->addElementOption($inpProfile);     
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

        $answers = $answersHandler->getListByParent($questId);
        $this->initFormForQuestion();
        //-------------------------------------------------
        $trayAllAns = new XoopsFormElementTray  ('', $delimeter = '<br>');  


        //-------------------------------------------------------------
//        echo "===>{$questId}<hr>";
//         $quest =  $questionsHandler->get($questId, 'quest_options');
//         if(quest){
//         }
        //$options = json_decode(html_entity_decode($quest->getVar('quest_options')),true);
        $options = $this->getOptionsByQuestId($questId);
                
        //if (!$options['variant'] && $options['classe']) $options['variant'] = $options['classe'];
        if ($options['tangram'] == $this->_noTangram) return null;
   
        $i = $this->getFormGroup($trayAllAns, 0, $answers, '', 0, $options);        


                    
        //----------------------------------------------------------
        $this->trayGlobal->addElement($trayAllAns);
		return $this->trayGlobal;
	}

public function getFormGroup(&$trayAllAns, $group, $answers, $titleGroup, $firstItem, $options, $path='')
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

/* *************************************************
*
* ************************************************** */
 	public function saveAnswers($answers, $questId, $quizId)
 	{
    //echoArray($answers);exit;
        global $utility, $answersHandler, $pluginsHandler;
        //$this->echoAns ($answers, $questId, $bExit = true);    
        //$answersHandler->deleteAnswersByQuestId($questId); 
        //--------------------------------------------------------        
       foreach ($answers as $key=>$ans){
            //chargement des operations communes à tous les plugins
            include(QUIZMAKER_PATH_PLUGINS_INCLUDE . "/saveAnswers.php");
            if (is_null($ansObj)) continue;
            if($ans['image1'] == $this->_noDefi) continue;
            //echo"===>image1 = {$ans['image1']}<br>";
            //---------------------------------------------------           
            if(!$ans['proposition']) $ans['proposition'] = $ans['image1'];      
       
            if($ans['proposition'] != ''){
//            echo "===>proposition = {$ans['proposition']} - points = {$ans['points']}<br>";

            
    		$ansObj->setVar('answer_proposition', $ans['proposition']);
    		$ansObj->setVar('answer_points', $ans['points']);
    		$ansObj->setVar('answer_weight', $ans['weight']);
    		$ansObj->setVar('answer_image1', $ans['image1']);

            
    		$ansObj->setVar('answer_caption', '');
    		$ansObj->setVar('answer_inputs', 1);

		      $ret = $answersHandler->insert($ansObj);
            }
        
     }
     //exit;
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
