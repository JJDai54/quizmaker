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
//use JANUS;

require __DIR__ . '/header.php';
// It recovered the value of argument op in URL$
$op = Request::getCmd('op', 'list');
// Request type_id
$typeId = Request::getInt('type_id');



$sender  = Request::getString('sender', '');
$catPlugins   = Request::getString('catPlugins', QUIZMAKER_ALL);


switch($op) {
	case 'list':
	default:
        $GLOBALS['xoopsTpl']->assign('buttons', '');
        // Define Stylesheet
		//$GLOBALS['xoTheme']->addStylesheet( $style, null );
		$start = Request::getInt('start', 0);
		$limit = Request::getInt('limit', $quizmakerHelper->getConfig('adminpager'));
		$templateMain = 'quizmaker_admin_plugins.tpl';
		$GLOBALS['xoopsTpl']->assign('navigation', $adminObject->displayNavigation('plugins.php'));    
        
		$pluginAll = $pluginsHandler->getAll($catPlugins);
		$pluginCount = count($pluginAll);
//echo "<hr>plugins<pre>" . print_r($pluginAll, true) . "</pre><hr>";        
		$GLOBALS['xoopsTpl']->assign('plugin_count', $pluginCount);
		$GLOBALS['xoopsTpl']->assign('quizmaker_url', QUIZMAKER_URL_MODULE);
		$GLOBALS['xoopsTpl']->assign('quizmaker_upload_url', QUIZMAKER_URL_UPLOAD);
		$GLOBALS['xoopsTpl']->assign('catPlugins', $catPlugins);
        
        // ----- Listes de selection pour filtrage des type de questions par categorie-----  
        //if ($catId == 0) $catId = $quiz->getVar('quiz_cat_id');
        //$cat = $categoriesHandler->getListKeyName(null, false, false);
        $inpCatTQ = new \XoopsFormSelect(_AM_QUIZMAKER_CATEGORIES_NAME, 'catPlugins', $catPlugins);
        $inpCatTQ->addOptionArray($pluginsHandler->getCategories(true));
        $inpCatTQ->setExtra('onchange="document.quizmaker_select_filter.sender.value=this.name;document.quizmaker_select_filter.submit();"' . FQUIZMAKER\getStyle(QUIZMAKER_BG_LIST_TYPEQUEST));
  	    $GLOBALS['xoopsTpl']->assign('inpCatTQ', $inpCatTQ->render());

        $catId = $categoriesHandler->getId(QUIZMAKER_CAT_NAME_FOR_EXEMPLE, true, false);
        $allQuiz = array_change_key_case($quizHandler->getKeysByCat($catId, 'quiz_name'), CASE_LOWER);
        //echoArray($allQuiz,"=========================================");
        
        //recuperation du quiz si il existe
        foreach($pluginAll AS $key=>$tQuestions){
             $plugin = strtolower("plugin_" . $pluginAll[$key]['type']);
             //if (isset($allQuiz[$plugin])){
             if (array_key_exists($plugin, $allQuiz)){
                 $pluginAll[$key]['quiz_id'] =  $allQuiz[$plugin];    
             }else{$pluginAll[$key]['quiz_id'] = 0;}
        }        
		$GLOBALS['xoopsTpl']->assign('plugin_list', $pluginAll);
        $GLOBALS['xoopsTpl']->assign('topButton', $topButton);
        
        //echoArray($pluginAll);
                        
\JANUS\include_highslide();
	break;

	case 'view':
    
/*
<a href='' onclick="javascript:openWithSelfMain('<{$smarty.const._MED_URL}>/diapo.php?idMedia=<{$media.idMedia}>','',900,600);return false;"
http://127.0.0.16/modules/quizmaker/plugins/alphaSimple/language/french/help.html
 
<a href='' onclick="javascript:openWithSelfMain('<{$smarty.const.XOOPS_URL}>//modules/quizmaker/plugins/alphaSimple/language/french/help.html>','',900,600);return false;"
http://127.0.0.16/modules/quizmaker/plugins/alphaSimple/language/french/help.html
    public function 
		$pluginAll = $pluginsHandler->getAll($catPlugins);    
*/    
      $templateMain = 'quizmaker_admin_plugins_help.tpl';
      $plugin = Request::getString('plugin', '');
      //echo "<hr>plugin : {$plugin}<hr>";
      $clsPlugin = $pluginsHandler->getPlugin($plugin);
      $GLOBALS['xoopsTpl']->assign('viewHelpPlugin', $clsPlugin->getViewPlugin());

        break;

	case 'play':
      $plugin = Request::getString('plugin', '');
      //$ok = Request::getString('ok', 0);
      $clsPlugin = $pluginsHandler->getPlugin($plugin);
        $clsPlugin->playQuizExemple($plugin);
      break;
      
	case 'install':
      $plugin = Request::getString('plugin', '');
      $ok = Request::getString('ok', 0);
      //$clsPlugin = $pluginsHandler->getPlugin($plugin);
      //$clsPlugin->installQuizExemple($plugin, $ok);
      
      $url = "plugins.php?catPlugins={$catPlugins}#signet-{$plugin}";
      $clsPlugin = $pluginsHandler->getPlugin($plugin);
      
      switch($clsPlugin->installQuizExemple($plugin, $ok)){
        case 1: // demande de confirmqtion
            $msg = sprintf(_AM_QUIZMAKER_PLUGIN_EXAMPLE_EXIST, $plugin);
            xoops_confirm(['ok' => 1, 'plugin' => $plugin, 'op' => 'install'], $url, $msg);//$_SERVER['REQUEST_URI']
            break;
        case 2: // l'archive n'existe pas
            redirect_header($url, 5, _AM_QUIZMAKER_PLUGIN_ARCHIVE_EXEMPLE_NOT);
            break;
        
        case 0:
        default: //tout va bien
            redirect_header($url, 5, _AM_QUIZMAKER_PLUGIN_INSTALL_OK);
        
        break;
      }
      
      
      
      
      break;

	case 'edit_file':
        $htmlFile = Request::getCmd('html_file', 'consigne');    
 		$GLOBALS['xoopsTpl']->assign('categories_list', '');
		$templateMain = 'quizmaker_admin_plugins.tpl';
        
		$GLOBALS['xoopsTpl']->assign('navigation', $adminObject->displayNavigation('plugins.php'));
        $folderToSave = $quizmakerHelper->getConfig('folder_to_save_html');
          
        $plugin = Request::getString('plugin', '');        
        $clsPlugin = $pluginsHandler->getPlugin($plugin);   
        $form = $clsPlugin->getFormHtmlFile($htmlFile, true);   
        $GLOBALS['xoopsTpl']->assign('form', $form->render());
        break;
    
	case 'save_file':
        $folderToSave = $quizmakerHelper->getConfig('folder_to_save_html');
        $htmlFile = Request::getCmd('html_file', 'consigne');    
        $plugin = Request::getString('plugin', '');   
        $content = Request::getText('html_content', '');        
        $clsPlugin = $pluginsHandler->getPlugin($plugin);   
        $sFile = $clsPlugin->saveHtmlLanguage($htmlFile, $content, $folderToSave);
        //-----------------------------------------
        $url = "plugins.php?op=list&catPlugins={$catPlugins}";
        $msg = sprintf(_AM_QUIZMAKER_FILE_SAVED, $htmlFile, $sFile);
        redirect_header($url, 5, $msg);
        break;
   
}
require __DIR__ . '/footer.php';
