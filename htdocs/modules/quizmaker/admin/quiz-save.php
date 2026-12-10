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
use XoopsModules\Quizmaker\Utility;
//use JANUS;

// $sql = "ALTER TABLE `x251_quizmaker_quiz` ADD `quiz_consigneBackground` VARCHAR(30) NOT NULL DEFAULT '#FFCCFF' AFTER `quiz_consigneVisible`;";
// $xoopsDB->query($sql);

		// Security Check
		if (!$GLOBALS['xoopsSecurity']->check()) {
			redirect_header('quiz.php', 3, implode(',', $GLOBALS['xoopsSecurity']->getErrors()));
		}
		if ($quizId > 0) {
            $clPerms->checkAndRedirect('edit_quiz', $catId,'$catId', "quiz.php?op=list&cat_id={$catId}", QUIZMAKER_ADMIN_PERM);
			$quizObj = $quizHandler->get($quizId);
            $newQuiz = false;
		} else {
            $clPerms->checkAndRedirect('create_quiz', $catId,'$catId', "quiz.php?op=list&cat_id={$catId}", QUIZMAKER_ADMIN_PERM);
			$quizObj = $quizHandler->create();
    		$quizObj->setVar('quiz_creation', \JANUS\getSqlDate());
            $newQuiz = true;
		}

		$quizObj->setVar('quiz_update', \JANUS\getSqlDate());
		// Set Vars
        $quizName = Request::getString('quiz_name', '');
		$quizObj->setVar('quiz_cat_id', Request::getInt('quiz_cat_id', 0));
		$quizObj->setVar('quiz_name', $quizName);
		$quizObj->setVar('quiz_subject', Request::getString('quiz_subject', ''));
		$quizObj->setVar('quiz_author', Request::getString('quiz_author', ''));
		$quizObj->setVar('quiz_difficulty', Request::getString('quiz_difficulty', ''));
        
        
        $oldFolder = $quizObj->getVar('quiz_folderJS');
        $newFolder = Request::getString('quiz_folderJS', '');
        
        //echo "<hr>===>{$oldFolder}<br>===>{$newFolder}<hr>"; exit;
        if($newFolder != $oldFolder || !$newFolder){
            if(!$newFolder) $newFolder = $quizName;
            $newFolder = \JANUS\sanityseNameForFile($newFolder);  
            $newFolder = $quizHandler->getFolderJSValid($newFolder);
		    $quizObj->setVar('quiz_folderJS',  $newFolder);
        }else{
            $newFolder = $oldFolder;
        }
        
		$quizObj->setVar('quiz_description', Request::getText('quiz_description', ''));
		$quizObj->setVar('quiz_weight', Request::getInt('quiz_weight', 0));
        
		$QuizDateBeginArr = Request::getArray('quiz_dateBegin');
		//$QuizDateBegin = strtotime($QuizDateBeginArr['date']) + (int)$QuizDateBeginArr['time'];
	    //$quizObj->setVar('quiz_dateBegin', $QuizDateBegin);
		//$quizObj->setVar('quiz_dateBegin', \JANUS\getSqlDate($QuizDateBegin));
		$quizObj->setVar('quiz_dateBegin', \JANUS\getSqlDate($QuizDateBeginArr));
        
		$QuizDateEndArr = Request::getArray('quiz_dateEnd');
		//$QuizDateEnd = strtotime($QuizDateEndArr['date']) + (int)$QuizDateEndArr['time'];
		//$quizObj->setVar('quiz_dateEnd', $QuizDateEnd);
		//$quizObj->setVar('quiz_dateEnd', \JANUS\getSqlDate($QuizDateEnd));
		$quizObj->setVar('quiz_dateEnd', \JANUS\getSqlDate($QuizDateEndArr));
                
		$quizObj->setVar('quiz_publishQuiz',       Request::getInt('quiz_publishQuiz', 0));
		$quizObj->setVar('quiz_publishResults',    Request::getInt('quiz_publishResults', 0));
		$quizObj->setVar('quiz_publishAnswers',    Request::getInt('quiz_publishAnswers', 0));
		$quizObj->setVar('quiz_theme',             Request::getString('quiz_theme', 'defaut'));
		$quizObj->setVar('quiz_questPosComment1',  Request::getInt('quiz_questPosComment1', 1));
		$quizObj->setVar('quiz_legend',            Request::getText('quiz_legend', ''));
		$quizObj->setVar('quiz_dateBeginOk',       Request::getInt('quiz_dateBeginOk', 0));
		$quizObj->setVar('quiz_dateEndOk',         Request::getInt('quiz_dateEndOk', 0));
		$quizObj->setVar('quiz_build',             Request::getInt('quiz_build', 0));
		$quizObj->setVar('quiz_optionsIhm',        Request::getInt('quiz_optionsIhm', 0));
		$quizObj->setVar('quiz_optionsDev',        Request::getInt('quiz_optionsDev', 0));
		$quizObj->setVar('quiz_actif',             Request::getInt('quiz_actif', 1));
		$quizObj->setVar('quiz_consigneMode',      Request::getInt('quiz_consigneMode', 0)) ;
		$quizObj->setVar('quiz_consignePosition',  Request::getInt('quiz_consignePosition', 0)) ; 
		$quizObj->setVar('quiz_consigneBackground',Request::getString('quiz_consigneBackground', '#FFFF66'));
		//$quizObj->setVar('quiz_consigneVisible',   Request::getInt('quiz_consigneVisible', 0)) ;
		$quizObj->setVar('quiz_showTimer',         Request::getInt('quiz_showTimer', 0)) ;
		$quizObj->setVar('quiz_timerSize',         Request::getInt('quiz_timerSize', 48)) ;
		$quizObj->setVar('quiz_libBegin',          Request::getString('quiz_libBegin', _CO_QUIZMAKER_LIB_BEGIN_DEFAULT));
		$quizObj->setVar('quiz_libEnd',            Request::getString('quiz_libEnd', _CO_QUIZMAKER_LIB_END_DEFAULT));

		$quizObj->setVar('quiz_delai_cookie',      Request::getInt('quiz_delai_cookie', 0));
		$quizObj->setVar('quiz_max_attempts',        Request::getInt('quiz_max_attempts', 0));
// 		$quizObj->setVar('quiz_image',             Request::getInt('quiz_image', ''));
// 		$quizObj->setVar('quiz_background',        Request::getInt('quiz_background', ''));


        //echo "<hr>path : {$path} === " .QUIZMAKER_PATH_UPLOAD_QUIZ. " === {$newFolder}<hr>";exit;
        if($newQuiz){
             // creation du dossier des JS, images, ...
             $quizPath = QUIZMAKER_PATH_UPLOAD_QUIZ . "/{$newFolder}";
             $quizUtility::create_quiz_arborescense($quizPath);
//              echo "===>quizPath = {$quizPath}";
//              exit;
        }
        $path =  QUIZMAKER_PATH_UPLOAD_QUIZ . "/{$newFolder}/images"; 

        //-----------------------------------------------------
        //recupe de l'image
        $delImage = Request::getInt('del_quiz_image', 0);
        if($delImage == 1){ //    || $questImage
            $fullName = $path . '/' . $quizObj->getVar('quiz_image');
            unlink($fullName);
            $quizObj->setVar('quiz_image', '');
//            echoArray('gp');exit; 
//echo "===>file do del :{$fullName}";             

        }
        //-----------------------------------------------------
//echoArray('gpf'); exit;
//echoGPF();

        $optionsArr = array('mimetypes_image'=>$quizmakerHelper->getConfig('mimetypes_image'),
                            'maxsize_image'=>$quizmakerHelper->getConfig('maxsize_image'),
                            'prefix'=>'quiz'); 
        $clSaveImage = new \XoopsFormSaveImage();
        $imgName = $clSaveImage->save('quiz_image', $path, $optionsArr, $nameOrg);
		if($imgName) $quizObj->setVar('quiz_image', $imgName);
        //-----------------------------------------------------
        
        //------------------------------------------------------------
//$quizObj->setVar('quiz_background',        Request::getString('quiz_background', ''));
         
        $delBackground = Request::getInt('del_quiz_background', 0);
        if($delBackground == 1){ //    || $questImage
            $fullName = $path . '/' . $quizObj->getVar('quiz_background');
            unlink($fullName);
            $quizObj->setVar('quiz_background', '');
        }
        

        //recupe du background
        $quizBackground = $pluginsHandler->save_img($ans, 'quiz_background', $path, 'quiz-', $nameOrg);
        //enregistrement de background
        if ($quizBackground != '') $quizObj->setVar('quiz_background', $quizBackground);
        //------------------------------------------------------------
//exit($quizBackground);
//echo "path : {$path}<br>";        
//echo "===>erreur : " .  $clSaveImage->uploaderErrors != '';        
//exit;
		// Insert Data
		if ($quizHandler->insert($quizObj)) {
    		if ($quizId == 0) {
             $newQuiz = true;
            }else{$newQuiz = false;}
            
    		// Set Vars
            if($newQuiz){
    			 $quizId = $quizObj->getNewInsertedIdQuiz();
                 
                 //------------------------------------------------------------------
                 //ajout automatique des pages d'info et de résultat
                 //------------------------------------------------------------------
                 // page de présentation
                 $questionsObj = $questionsHandler->create();
                 $questionsObj->setVar('quest_quiz_id', $quizId);
                 $questionsObj->setVar('quest_plugin', 'pageBegin');
                 //$questionsObj->setVar('quest_weight', $questionsHandler->getMax("quest_weight", $quizId) + 10);
                 $questionsObj->setVar('quest_weight', -99999);
                 $questionsObj->setVar('quest_timer', 0);
                 $questionsObj->setVar('quest_start_timer', 0);
                 $questionsObj->setVar('quest_visible', 1);
                 $questionsObj->setVar('quest_actif', 1);
                 $questionsObj->setVar('quest_parent_id', 0);
                 $questionsObj->setVar('quest_question', _AM_QUIZMAKER_QUIZ_PRESENTATION);
                 $questionsObj->setVar('quest_identifiant1', 'slide_' . rand(10000,100000));
    		     $questionsHandler->insert($questionsObj);      
    			 $questId = $questionsObj->getNewInsertedIdQuestions();
                 
                 $answerObj = $answersHandler->create();
                 $answerObj->setVar('answer_quest_id',$questId);
                 $answerObj->setVar('answer_proposition', _AM_QUIZMAKER_PAGEBEGIN_DEFAULT1);
                 $answerObj->setVar('answer_weight',0);
    		     $answersHandler->insert($answerObj);             

                 //------------------------------------------------------------------
                 // page de résultats
                 //--------------------------             
                 $questionsObj = $questionsHandler->create();
                 $questionsObj->setVar('quest_quiz_id', $quizId);
                 $questionsObj->setVar('quest_plugin', 'pageEnd');
                 //$questionsObj->setVar('quest_weight', $questionsHandler->getMax("quest_weight", $quizId) + 10);
                 $questionsObj->setVar('quest_weight', 9999);
                 $questionsObj->setVar('quest_timer', 0);
                 $questionsObj->setVar('quest_start_timer', 0);
                 $questionsObj->setVar('quest_visible', 1);
                 $questionsObj->setVar('quest_actif', 1);
                 $questionsObj->setVar('quest_parent_id', 0);
                 $questionsObj->setVar('quest_question', _AM_QUIZMAKER_QUIZ_RESULTATS);
                 $questionsObj->setVar('quest_identifiant1', 'slide_' . rand(10000,100000));
                 $questionsObj->setVar('quest_identifiant2', '');
    		     $questionsHandler->insert($questionsObj);      
    			 $questId = $questionsObj->getNewInsertedIdQuestions();
                
                 $answerObj = $answersHandler->create();
                 $answerObj->setVar('answer_quest_id',$questId);
                 $answerObj->setVar('answer_proposition', _AM_QUIZMAKER_QUIZ_RESULTATS_DESC);
                 $answerObj->setVar('answer_weight',0);
    		     $answersHandler->insert($answerObj);  
                            
            }else if ($oldFolder !== $newFolder){
                //Le quiz a changé de dossier qu'il faut renomer
                rename(QUIZMAKER_PATH_UPLOAD_QUIZ . '/' . $oldFolder, QUIZMAKER_PATH_UPLOAD_QUIZ . '/' . $newFolder);
            }
           
            $url = "quiz.php?op=list&quiz_id={$quizId}&sender=";
            $msg = sprintf(_AM_QUIZMAKER_QUIZ_SAVED_OK, $quizName, $quizId);
			redirect_header("quiz.php?op=list&quiz_id={$quizId}&sender=", 3, $msg);
		}
//exit('ici');         
		// Get Form
		$GLOBALS['xoopsTpl']->assign('error', $quizObj->getHtmlErrors());
		$form = $quizObj->getFormQuiz();
		$GLOBALS['xoopsTpl']->assign('form', $form->render());
        
