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

use Xmf\Request;
use XoopsModules\Quizmaker AS FQUIZMAKER;
use XoopsModules\Quizmaker\Constants;

//  echo "<hr>POST<pre>" . print_r($_POST, true) . "</pre><hr>";exit;
//echoArray("GPF","debut du save",true);
//
//$sql = "ALTER TABLE `x251_quizmaker_questions` ADD `quest_consigneAutoOpen` TINYINT(1) NOT NULL DEFAULT '0' AFTER `quest_previewConsigne`;";
//$xoopsDB->query($sql);

        $quizId = Request::getInt('quest_quiz_id', 0);
		$quest_parent_id = Request::getInt('quest_parent_id', 0);
        
        if($cancel){
        	redirect_header('questions.php?op=list&' . getParams2list($quizId, $quest_plugin, "", $quest_parent_id), 2, _CANCEL);
            exit;
        }
		// Security Check

// 		if (!$GLOBALS['xoopsSecurity']->check()) {
// 			redirect_header('questions.php', 3, implode(',', $GLOBALS['xoopsSecurity']->getErrors()));
// 		}
		if ($questId > 0) {
			$questionsObj = $questionsHandler->get($questId);
            $isNew = false;
		} else {
			$questionsObj = $questionsHandler->create();
    		$questionsObj->setVar('quest_creation', \JANUS\getSqlDate());
		    $questionsObj->setVar('quest_quiz_id', $quizId);
            $isNew = true;
		}
        
        // Set Vars
        $pluginName = Request::getString('quest_plugin', '');
        $clsPlugin = $pluginsHandler->getClassPlugin($pluginName);
        
		$questionsObj->setVar('quest_plugin', $pluginName);
		$questionsObj->setVar('quest_plugin_alias', Request::getString('quest_plugin_alias', ''));
		$questionsObj->setVar('quest_parent_id', Request::getInt('quest_parent_id', 0));
		$questionsObj->setVar('quest_reference_id', Request::getInt('quest_reference_id', 0));
		$questionsObj->setVar('quest_question', FQUIZMAKER\sanityse_inpValue(Request::getString('quest_question', '')));
		$questionsObj->setVar('quest_question_style', Request::getString('quest_question_style', ''));
		$questionsObj->setVar('quest_isQuestion', $clsPlugin->isQuestion);
        $identifiant1 = Request::getString('quest_identifiant1');
        while($questionsHandler->countIdentifiants($quizId, $questId, $identifiant1) > 0 || $identifiant1 == ''){
            $identifiant1 = FQUIZMAKER\getNewIdentifiant();
        }
//exit;        
		$questionsObj->setVar('quest_identifiant1', $identifiant1);
        
        $identifiant2 = Request::getString('quest_identifiant2', '');
		$questionsObj->setVar('quest_identifiant2', $identifiant2);
        
        $options = Request::getArray(QUIZMAKER_PREFIX_OPTIONS_NAME, null);
		//$questionsObj->setVar('quest_options', implode('|', $options));
        //--------------------------------------------------------
        $pathImg = $quizHandler->getFolderJS($quizId, 1, 'images');  
        //********************************************************
        //suppression des images si il y en  de définies dans les options du plugins
        if(isset($options['delete'])){
            foreach($options['delete'] AS $name=>$value){
                $f = "{$pathImg}/{$options[$name]}";
                //echo "{$Name}-{$value}<br>{$f}<br>";
                unlink($f);
                $options[$name] = '';
            }
        }
        
//echoArray($options,'options',true);        
        
        //gesion des images du form "options" spécifique a chaque type de question
        // recherche des imges de prefix quest_options
        $prefix = "quiz-{$questId}-";
        foreach($_FILES as $key=>$img){
            //echo "===>{$key} => {$img['name']} => {$img['tmp_name']}<br>"; 
            if(substr($key,0,strlen(QUIZMAKER_PREFIX_OPTIONS_NAME)) == QUIZMAKER_PREFIX_OPTIONS_NAME){
                //echo "===>{$key} => {$img['name']} => {$img['tmp_name']}<br>"; 
            
                $newImg = $clsPlugin->save_img($ans, $key, $pathImg, $prefix);
                if($newImg == ''){
                    //echo "===> {$key} => pas d'image sauvegardée<br>";        
                }else{
                    //echo "===> {$key} => newImg = {$newImg}<br>";        
                    $keyOptions = substr($key,strlen(QUIZMAKER_PREFIX_OPTIONS_NAME)+1);
                    $options[$keyOptions] = $newImg;
                }
            }
        }
        //--------------------------------------------------------
		$questionsObj->setVar('quest_options', json_encode($options));
        //********************************************************
/*
echoArray($options,'options',true);   
echoArray('gpf','options',true);       
echoArray($_POST,'_POST',true);     
*/        
//echoArray($_FILES,'_FILES',true);     
   
        
		//$questionsObj->setVar('quest_options', Request::getString('quest_options', ''));
		$questionsObj->setVar('quest_comment1', Request::getText('quest_comment1', ''));
		$questionsObj->setVar('quest_posComment1', Request::getText('quest_posComment1', ''));
		$questionsObj->setVar('quest_explanation', Request::getText('quest_explanation', ''));
		$questionsObj->setVar('quest_consigne', Request::getText('quest_consigne', ''));
		$questionsObj->setVar('quest_showConsigne', Request::getInt('quest_showConsigne', 0));
		$questionsObj->setVar('quest_previewConsigne', Request::getInt('quest_previewConsigne', 0));
		$questionsObj->setVar('quest_consigneAutoOpen', Request::getInt('quest_consigneAutoOpen', 0));
		$questionsObj->setVar('quest_learn_more', Request::getString('quest_learn_more', ''));
		$questionsObj->setVar('quest_see_also', Request::getString('quest_see_also', ''));
		$questionsObj->setVar('quest_points', Request::getInt('quest_points', 0));
		$questionsObj->setVar('quest_zoom', Request::getInt('quest_zoom', 0));
		$questionsObj->setVar('quest_height', Request::getInt('quest_height', ''));
		$questionsObj->setVar('quest_shadow', Request::getString('quest_shadow', ''));
		$questionsObj->setVar('quest_image_style', Request::getString('quest_image_style', ''));
		$questionsObj->setVar('quest_numbering', Request::getInt('quest_numbering', 2));
		$questionsObj->setVar('quest_shuffleAnswers', Request::getInt('quest_shuffleAnswers', 0));
		$questionsObj->setVar('quest_weight', Request::getInt('quest_weight', 0));
		$questionsObj->setVar('quest_timer', Request::getInt('quest_timer', 0));
		$questionsObj->setVar('quest_start_timer', Request::getInt('quest_start_timer', 0));
		$questionsObj->setVar('quest_visible', Request::getInt('quest_visible', 1));
		$questionsObj->setVar('quest_actif', Request::getInt('quest_actif', 1));
		$questionsObj->setVar('quest_update', \JANUS\getSqlDate());
//         echoGPF('p');
//         exit('=====>quest_palette1 : ' . Request::getString('quest_palette1', ''));
//         exit(Request::getString('quest_image_style', ''));

	   $questImage	= $questionsObj->getVar('quest_image');

        //suppression de l'image existant si besoin si la case a ete coche 
        //ou si le nom de la nouvelle image est différent de l'ancienne
        $delImage = Request::getInt('del_quest_image', 0);
        if($delImage == 1){ //    || $questImage
            $fullName = $pathImg . '/' . $questImage;
            //pas de suppression du fichier au cas ou il est utilisé dans un autre slide (voirpageAnswer)
            //utiliser plutot purgerImage
            //unlink($fullName); 
            $questImage = '';
        }

        // --- gestion de limage de la question
        //recupe de la nouvelle image si elle a ete selectionnée
        $newQuestImage = $clsPlugin->save_img($ans, 'quest_image', $pathImg, 'question', $nameOrg);
        //echo "<hr> newQuestImage = {$questImage}<hr>"; exit;
        if($newQuestImage != '')  {
            //au cas ou le fichier n'existerait plus
            $fullName = $pathImg . '/' . $newQuestImage;
            if(file_exists($fullName)) {
                $questImage = $newQuestImage;
            }
        }      

        
        if ($questImage == '' && $pluginName == 'pageAnswer') {
//echo "questImage = {$questImage} - pluginName = {$pluginName} - identifiant2 = {$identifiant2}<br>";
            $questionMain = $questionsHandler->getFirstQuestion($quizId, 'quest_identifiant1', $identifiant2);
 		    $questImage = $questionMain['quest_image'];
//echo "questImage = {$questImage} - pluginName = {$pluginName} - identifiant2 = {$identifiant2}";
//exit;
        }

        
        //enregistrement de l'image
        //if ($questImage != '') $questionsObj->setVar('quest_image', $questImage);
        $questionsObj->setVar('quest_image', $questImage);
        
        
        //------------------------------------------------------------
        $delBackground = Request::getInt('del_quest_background', 0);
        if($delBackground == 1){ //   
            $fullName = $pathImg . '/' . $questionsObj->getVar('quest_background');
            unlink($fullName);
            $questionsObj->setVar('quest_background', '');
        }

        //recupe du background
        $questBackground = $clsPlugin->save_img($ans, 'quest_background', $pathImg, 'question', $nameOrg);
        //enregistrement de background
        if ($questBackground) $questionsObj->setVar('quest_background', $questBackground);
        //------------------------------------------------------------
        
		// Insert Data
		if ($questionsHandler->insert($questionsObj)) {
            $questId = $questionsObj->getVar('quest_id');

		    // *************** Insert propositions / answers ********************* 
            $clsPlugin->saveAnswers(Request::getArray('answers', []), $questId, $quizId);
        
       
//echo "<hr>" .  getParams2list($quizId, $quest_plugin); exit;
         $questionsHandler->incrementeWeight($quizId);
//=============================================================================
          if ($addNew)
			redirect_header('questions.php?op=new&' . getParams2list($quizId, $quest_plugin, "", $quest_parent_id), 2, _AM_QUIZMAKER_FORM_OK);
          else if ($reload)
			redirect_header('questions.php?op=edit&' . getParams2list($quizId, $quest_plugin, "", $quest_parent_id, $questId), 2, _AM_QUIZMAKER_FORM_OK);
          else if ($sender == 'plugin_list')
			redirect_header('plugins.php?op=list&' . getParams2list($quizId, $quest_plugin, $sender, $quest_parent_id), 2, _AM_QUIZMAKER_FORM_OK);
          else
			redirect_header('questions.php?op=list&' . getParams2list($quizId, $quest_plugin, "", $quest_parent_id), 2, _AM_QUIZMAKER_FORM_OK);

            
		}
        
        //exit('error');
		// Get Form
		$GLOBALS['xoopsTpl']->assign('error', $questionsObj->getHtmlErrors());
		$form = $questionsObj->getFormQuestions();
		$GLOBALS['xoopsTpl']->assign('form', $form->render());
