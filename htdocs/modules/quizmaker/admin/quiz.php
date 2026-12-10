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


require_once __DIR__ . '/header.php';

use Xmf\Request;
use XoopsModules\Quizmaker AS FQUIZMAKER;
use XoopsModules\Quizmaker\Constants;
use XoopsModules\Quizmaker\Utility;
//use JANUS;

//\JANUS\loadAllXForms();

// It recovered the value of argument op in URL$
$op = Request::getCmd('op', 'list');
// Request quiz_id
$quizId = Request::getInt('quiz_id');
$quizSubject = Request::getString('quiz_subject', '');
$quizDifficulty = Request::getInt('quiz_difficulty', 0);
$sender = Request::getString('');
$clearExport = true;
//-----------------------------------------------------------
//recherche des categories autorisées
$clPerms->checkAndRedirect('global_ac', QUIZMAKER_PERMIT_CATEGORIES,'QUIZMAKER_PERMIT_CATEGORIES', "index.php", QUIZMAKER_ADMIN_PERM);
$catArr = $categoriesHandler->getList();

if(!$catArr) redirect_header("index.php", 5, _CO_QUIZMAKER_NO_PERM);
$catId  = Request::getInt('cat_id', array_key_first($catArr));

//echoArray($catArr,'',true);
//echoarray($catArr);
//recheche du quiz pour les opération individuelle : edit, save, delete, ...
if($quizId > 0 && $sender != 'cat_id'){
  $quizObj = $quizHandler->get($quizId);
  if(!$quizObj){
        //redirect_header("quiz.php?op=list&cat_id={$catId}", 5, FQUIZMAKER\getMsgStyle(sprintf(_AM_QUIZMAKER_QUIZ_UNKNOW, $quizId), 'bred',$quizId));
        redirect_header("quiz.php?op=list&cat_id={$catId}", 5, FQUIZMAKER\getMsgStyle(_AM_QUIZMAKER_QUIZ_UNKNOW, 'bred',$quizId));
  }
  
  $quizCat_id = $quizObj->getVar('quiz_cat_id');
  $catId  = $quizCat_id;
  if (!isset($catArr[$catId])) $catId = array_key_first($catArr);    
}
//-----------------------------------------------------------
// echoArray("gp");
// echo "sujet = {$quizSubject}<hr>";
$utility = new \XoopsModules\Quizmaker\Utility();  
//   $gp = array_merge($_GET, $_POST);
//   echo "<hr>_GET/_POST<pre>" . print_r($gp, true) . "</pre><hr>";

//echo "quizId = {$quizId}<br>sender = {$sender}";
function checkRightEditQuiz($permName, $catId){
global $clPerms;
  if (!$clPerms->getPermissions($permName, $catId))  
      redirect_header("quiz.php?op=list&cat_id={$catId}", 5, _CO_QUIZMAKER_NO_PERM);
}
//--------------------------------------------------------
switch($op) {
	default:
	case 'list':
	case 'new':
	case 'save':
	case 'edit':
	case 'delete':
        include_once("quiz-{$op}.php");
	   break;
    
	case 'build_quiz':
        //modules/quizmaker/admin/quiz.php?op=build_quiz&quiz_id=3&cat_id=2
        checkRightEditQuiz('edit_quiz',$catId);
        $buildArr = $quizUtility::buildQuiz($quizId);        

        //$utility::export_questions2Jason($quizId);
        $msg = sprintf(_AM_QUIZMAKER_QUIZ_BUILD_OK,$buildArr['name'],$buildArr['id'],$buildArr['build']);
        redirect_header("quiz.php?op=list&cat_id={$catId}", 5, $msg);
	   break;    

	case 'build_all_quiz_cat':
        $quizHandler->updateAll('quiz_flag', 0,null,true);
        $criteria = new CriteriaCompo();
        $criteria->add(new Criteria("quiz_cat_id",$catId,"="));
        //exit($quizSubject);
        if($quizSubject && $quizSubject != QUIZMAKER_ALL_ITEMS_KEY) $criteria->add(new Criteria("quiz_subject",$quizSubject,"="));
        $allQuiz = $quizHandler->getAllQuiz($criteria);
        
        $msgArr = [];
		foreach(array_keys($allQuiz) as $j) {
            $quizId = $allQuiz[$j]->getVar('quiz_id');
            $buildArr = $quizUtility::buildQuiz($quizId);
            $quizHandler->setValue($quizId,'quiz_flag', 3);
            $msgArr[] = sprintf(_AM_QUIZMAKER_QUIZ_BUILD_OK2,$buildArr['name'],$buildArr['id'],$buildArr['build']);;
        }            
        $msg = sprintf(_AM_QUIZMAKER_QUIZ_BUILD_ALL_OK, count($allQuiz)) . '<br>-------------<br>' . implode("<br>", $msgArr);
        redirect_header("quiz.php?op=list&cat_id={$catId}&quiz_subject={$quizSubject}", 12, $msg);
	   break;    
       
	case 'build_all_quiz_cat_old':
        include_once("build_quiz_cat.php");
	   break;  
       
	case 'export_all_quiz_cat':
        $quizUtility::quiz_export_all($catId, $quizSubject, 0, 1, 1);
        redirect_header("quiz.php?op=list&cat_id={$catId}&quiz_subject={$quizSubject}", 12, $msg);

	   break;  
       
         
	case 'export_quiz':
        checkRightEditQuiz('export_quiz',$catId);
        $uploadArr = $quizUtility::quiz_export($quizId);
        if($uploadArr['err'] > 0){
            redirect_header("question.php?cat_id={$catId}&quiz_id={$quizId}", 5, $uploadArr['errlib']);
        }
        $clearExport = false;
        include_once("quiz-list.php");
        break;
/*
	case 'export_quiz-old2':
        $uploadArr = $quizUtility::quiz_export($quizId);
        if($uploadArr['err'] > 0){
            redirect_header("quiz.php?cat_id={$catId}&quiz_id={$quizId}", 5, $uploadArr['errlib']);
        }
        $quizUtility::quiz_download_zip($uploadArr['href'], $uploadArr['name'], 2000);
        $op = 'list';
        include_once("quiz-{$op}.php");

	case 'export_quiz-old1':
        checkRightEditQuiz('export_quiz',$catId);
        $uploadArr = $quizUtility::quiz_export($quizId);
        if($uploadArr['err'] > 0){
            redirect_header("quiz.php?cat_id={$catId}&quiz_id={$quizId}", 5, $uploadArr['errlib']);
        }
        $quizUtility::quiz_download_zip($uploadArr['href'], $uploadArr['name'], 2000);
        $op = 'list';
        include_once("quiz-{$op}.php");
        
        //include_once("quiz-{$op}.php");
        //redirect_header("quiz.php?op=list&cat_id={$catId}", 5, "Export effectue");
	break;
*/        
        
	case 'change_etat':
        checkRightEditQuiz('edit_quiz',$catId);
        $field = Request::getString('field');
        $modulo = Request::getInt('modulo', 2);
        $quizHandler->changeEtat($quizId, $field, $modulo);
        $url = "quiz.php?op=list&cat_id={$catId}&quiz_subject={$quizSubject}&quiz_difficulty={$quizDifficulty}";
        redirect_header($url, 5, "Etat de {$field} Changé");
        
	break;

	case 'set_bit':
        checkRightEditQuiz('edit_quiz',$catId);
        $field = Request::getString('field');
        $bitIndex = Request::getInt('bitIndex');
        $newValue = Request::getInt('newValue', -1);
        $quizHandler->setBitOn($quizId, $field, $bitIndex, $newValue);
        redirect_header("quiz.php?op=list&cat_id={$catId}", 5, "Etat de {$field} Changé");
        
// 	case 'set_config':
//         checkRightEditQuiz('edit_quiz',$catId);
//         $newOptionIHM = Request::getInt('newOptionIHM');
//         $newOptionsDev = Request::getInt('newOptionsDev');
//         $quizHandler->setConfigOptions($quizId, $newOptionIHM, $newOptionsDev);
//         redirect_header("quiz.php?op=list&cat_id={$catId}", 5, "Etat de {$field} Changé");
// 	break;
    
	case 'set_binoptions':
        checkRightEditQuiz('edit_quiz',$catId);
        $optId = Request::getInt('opt_id');
        $quizHandler->setBinOptions($quizId, $optId);
        $build = $quizUtility::buildQuiz($quizId);
        $msg = sprintf(_AM_QUIZMAKER_QUIZ_BINOPTIONS_OK, $buildArr['name'],$buildArr['id'],$buildArr['build']);
        redirect_header("quiz.php?op=list&cat_id={$catId}&quiz_subject={$quizSubject}", 5, $msg);

	break;
    
// 	case 'config_options':
//         $config = Request::getInt('config', 0);
//         $quizHandler->config_options($quizId, $config);
//         redirect_header("quiz.php?op=list&cat_id={$catId}", 5, "Options mise à jour");
// 	break;

    case 'init_weight':
        $quizHandler->incrementeWeight($catId);
        $url = "quiz.php?op=list&cat_id={$catId}";
        //$url = "questions.php?op=list&" . getParams2list($quizId, $quest_plugin)."#question-{$questId}";
        \redirect_header($url, 0, "");
	break;

    case 'weight':
        $action = Request::getString('sens', "down") ;
        $quizHandler->updateWeight($quizId, $action);
        //$quizHandler->incrementeWeight($quizId);
        $url = "quiz.php?op=list&quiz_id={$quizId}";            // ."#question-{$catId}";
        \redirect_header($url, 0, "");
        break;

 	case 'update_list':
        //echo "===>quizId = {$quizId} - catId  = {$catId}<br>";

        $list = Request::getArray('quiz_list');
        //echoArray("gp"); exit;
        foreach($list AS $id => $arr){
            $criteria = new CriteriaCompo();
            $criteria->add(new Criteria('quiz_id', $id, "="));            
            
            $quizHandler->updateAll('quiz_max_attempts', $arr['quiz_max_attempts'], $criteria, $force = false);

        }
        //redirect_header("quiz.php?op=list&sender=&cat_id={$catId}", 5, "Mise à jour ok");
        //redirect_header("quiz.php?op=list&sender=&cat_id={$catId}&quiz_subject={$quizSubject}&quiz_difficulty={$quizDifficulty}", 5, "Mise à jour ok");
        \redirect_header($url, 5, "Mise à jour ok");        
	   break;
   
}
require __DIR__ . '/footer.php';
