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



//recheche des categories autorisées
//echoArray($catArr,'',true);
//echoarray($catArr);
        if($quizId > 0 && $sender != 'cat_id'){
            $quiz = $quizHandler->get($quizId);
            $catId = $quiz->getVar('quiz_cat_id');
            if (!isset($catArr[$catId])) $catId = array_key_first($catArr);    
        }else{
            $quizId = array_key_first($catArr);    
        }
        $clPerms->checkAndRedirect('view_cats',$catId,'$catId',"categories.php?op=list&cat_id={$catId}", QUIZMAKER_ADMIN_PERM);
        
		// Define Stylesheet
		$GLOBALS['xoTheme']->addStylesheet( $style, null );
		$start = Request::getInt('start', 0);
		$limit = Request::getInt('limit', $quizmakerHelper->getConfig('adminpager'));
		$templateMain = 'quizmaker_admin_quiz.tpl';
		$GLOBALS['xoopsTpl']->assign('navigation', $adminObject->displayNavigation('quiz.php'));
		$adminObject->addItemButton(_AM_QUIZMAKER_ADD_QUIZ, "quiz.php?op=new&cat_id={$catId}", 'add');
        
		$adminObject->addItemButton(_AM_QUIZMAKER_COMPUTE_WEIGHT, "quiz.php?op=init_weight&cat_id={$catId}", 'update');
		$adminObject->addItemButton(_AM_QUIZMAKER_BUILD_ALL_QUIZ, "quiz.php?op=build_all_quiz_cat&cat_id={$catId}&quiz_subject={$quizSubject}&in_use=0&nbdone=0", "synchronized");
		//$adminObject->addItemButton(_AM_QUIZMAKER_EXPORT_ALL_QUIZ, "quiz.php?op=export_all_quiz_cat&cat_id={$catId}&quiz_subject={$quizSubject}&in_use=0&nbdone=0", "export");
		$adminObject->addItemButton(_AM_QUIZMAKER_EXPORT_ALL_QUIZ, "export.php?op=export_all&mode_name=0&suffix=1&cat_id={$catId}&quiz_subject={$quizSubject}&in_use=0&nbdone=0", "export");

		$GLOBALS['xoopsTpl']->assign('isAdmin', $isAdmin);
        
        //update weight 
//         $initWeight = $quizUtility->getNewBtn(_AM_QUIZMAKER_COMPUTE_WEIGHT, 'init_weight', "{$modUrlIcon16}/generer-1.png",  _AM_QUIZMAKER_COMPUTE_WEIGHT);
// 		$GLOBALS['xoopsTpl']->assign('initWeight', $initWeight);
    
//     $criteriaSet = new CriteriaCompo(new Criteria('quiz_subject', $quizSubject));
//     $criteriaSet->add(new Criteria('quiz_cat_id', $catId));
        
    //$subjectArr =  $quizHandler->getAll($criteriaSet, 'quiz_subject,quiz_name', false);
    $subjectArr =  $quizHandler->getFieldList('quiz_subject', $catId);
    //echoArray($subjectArr, "catId = {$catId} - quiz_subject = {$quizSubject}");
           
        
		$GLOBALS['xoopsTpl']->assign('buttons', $adminObject->displayButton('left'));
		$quizCount = $quizHandler->getCountQuiz();
        
        $criteria = new CriteriaCompo();
        if ($catId > 0)
            $criteria->add(new Criteria('quiz_cat_id',$catId));
        if ($quizSubject != '' && array_key_exists($quizSubject, $subjectArr))
            $criteria->add(new Criteria('quiz_subject',$quizSubject));
        if ($quizDifficulty != 0 )
            $criteria->add(new Criteria('quiz_difficulty', $quizDifficulty));
            
		//$criteria->setSort('quiz_weight');        
        //$criteria->setOrder('ASC');
        //echo"<hr>limit = {$limit}<hr>";
		$allQuiz = $quizHandler->getAllQuiz($criteria, $start, $limit, 'quiz_weight ASC, quiz_cat_id ASC,quiz_id');
		$GLOBALS['xoopsTpl']->assign('quiz_count', $quizCount);
		$GLOBALS['xoopsTpl']->assign('quizmaker_url', QUIZMAKER_URL_MODULE);
		$GLOBALS['xoopsTpl']->assign('quizmaker_upload_url', QUIZMAKER_URL_UPLOAD);
// 		$GLOBALS['xoopsTpl']->assign('quiz_subject', $quizSubject);
// 		$GLOBALS['xoopsTpl']->assign('quiz_difficulty', $quizDifficulty);

      // ----- Listes de selection pour filtrage -----  
      $selectors = FQUIZMAKER\getQuizSelectorBO($catId, $quizSubject, $quizDifficulty);      
      
      $GLOBALS['xoopsTpl']->assign('selectors', $selectors);
     // ----- /Listes de selection pour filtrage -----        

     // ----- /Listes de selection pour filtrage -----        
	  //pour affichage de la categorie dans la liste
      $GLOBALS['xoopsTpl']->assign('cat', $catArr);

      $GLOBALS['xoopsTpl']->assign('allCategories', $catId == 0);
       
       $binOptionsArr = $optionsHandler->getAllOptionsArr($binMerged);
//echoArray($binOptionsArr);     exit;           
	   $GLOBALS['xoopsTpl']->assign('binOptions', $binOptionsArr);

        /* ===== ajout du fichier exporter le cas échéan =========== */
        // ajout de la liste des quiz esporté si il en a eu
        if ($clearExport) $quizUtility->quiz_export_clear_flags();

        $tbl = $quizUtility->getQuizExportArr(3, false);
        if($tbl){
          $GLOBALS['xoopsTpl']->assign('exportCount', $tbl->countElements());
          $GLOBALS['xoopsTpl']->assign('exportList', $tbl->render());
        }
        /* ********************************************************* */
       
        // Table view quiz
		if ($quizCount > 0) {
            if(!$playerId ) $playerId  = 0;
			foreach(array_keys($allQuiz) as $i) {
				$quizValues = $allQuiz[$i]->getValuesQuiz();
                
                //recherche du modele d'options
                $bin = $quizValues['optionsIhm'] | $quizValues['optionsDev'];
                $id = array_search($bin, $binMerged);
                if ($id === false) $id = 0;
                $quizValues['currentBinOptions'] = $id ;

                //lancement dans le backOffice
                $quizValues['testInBackOffice']  = $quizValues["quiz_html"].'?'.FQUIZMAKER\getParamsForQuiz(1)
                                                 . "&op=run&quiz_id={$quizValues['id']}&cat_id={$quizValues['cat_id']}&player_id=";
                
                //lancement dans le frontOffice
                $quizValues['testInFrontOffice'] = XOOPS_URL . "/modules/quizmaker/" . QUIZMAKER_DISPLAY_QUIZ 
                                                 . '?' . FQUIZMAKER\getParamsForQuiz(1)
                                                 . "&op=run&quiz_id={$quizValues['id']}&cat_id={$quizValues['cat_id']}&player_id={$playerId}";
                
                $inpAttempts = new \XoopsFormNumber('', "quiz_list[{$quizValues['quiz_id']}][quiz_max_attempts]", 4, 4, $quizValues['quiz_max_attempts']);
                $inpAttempts->setMinMax(0, 20);
                $quizValues['attempts'] = $inpAttempts->render();

                
   //echoArray($quizValues);
				$GLOBALS['xoopsTpl']->append('quiz_list', $quizValues);
                
				unset($quizValues);
			}
			// Display Navigation
			if ($quizCount > $limit) {
				include_once XOOPS_ROOT_PATH . '/class/pagenav.php';
				$pagenav = new \XoopsPageNav($quizCount, $limit, $start, 'start', 'op=list&limit=' . $limit);
				$GLOBALS['xoopsTpl']->assign('pagenav', $pagenav->renderNav(4));
			}
            $GLOBALS['xoopsTpl']->assign('topButton', $topButton);
		} else {
			$GLOBALS['xoopsTpl']->assign('error', _AM_QUIZMAKER_THEREARENT_QUIZ);
		}
        
