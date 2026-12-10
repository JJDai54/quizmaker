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
use XoopsModules\Quizmaker AS FQUIZMAKER;
//include_once("../class/Helper.php");
$dirname       = basename(dirname(__DIR__));
$moduleHandler = xoops_getHandler('module');
$xoopsModule   = XoopsModule::getByDirname($dirname);
$moduleInfo    = $moduleHandler->get($xoopsModule->getVar('mid'));
$sysUrlIcon32 = $moduleInfo->getInfo('sysicons32');
//$quizmakerHelper = \XoopsModules\Quizmaker\Helper::getInstance();

include_once(XOOPS_ROOT_PATH . '/Frameworks/janus/class/Permissions.php');
include_once(XOOPS_ROOT_PATH . '/modules/quizmaker/include/common.php');

if(!is_dir(XOOPS_ROOT_PATH . "/Frameworks/janus")){
    $adminmenu=[];
    return true;
}
$clPerms = new JanusPermissions('quizmaker');

$adminmenu[] = [
	'title' => _MI_QUIZMAKER_INDEX,
	'link' => 'admin/index.php',
	'icon' => $sysUrlIcon32.'/dashboard.png',
];

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_CATEGORIES)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_CATEGORIES,
	'link' => 'admin/categories.php',
	'icon' => 'assets/icons/32/block.png',
];
}

$adminmenu[] = [
	'title' => _MI_QUIZMAKER_QUIZ,
	'link' => 'admin/quiz.php',
	'icon' => 'assets/icons/32/album.png',
];
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_QUESTIONS,
	'link' => 'admin/questions.php',
	'icon' => 'assets/icons/32/faq.png',
];
/*
*/

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_PROPOSITIONS)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_PROPOSITIONS,
	'link' => 'admin/answers.php',
	'icon' => 'assets/icons/32/index.png',
];
}

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_PARTICIPATIONS)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_PARTICIPATION,
	'link' => 'admin/participation.php',
	'icon' => 'assets/icons/32/calculator.png',
];
}

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_PLAYERS)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_PLAYERS,
	'link' => 'admin/players.php',
	'icon' => 'assets/icons/32/player.png',
];
}

$adminmenu[] = [
	'title' => _MI_QUIZMAKER_RESSOURCES,
	'link' => 'admin/ressources.php',
	'icon' => 'assets/icons/32/ressources.png',
];
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_PLUGINS,
	'link' => 'admin/plugins.php',
	'icon' => 'assets/icons/32/wizard.png',
];

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_EXPORT)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_EXPORT,
	'link' => 'admin/export.php',
	'icon' => $sysUrlIcon32 . '/upload.png',
];
}

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_IMPORTS)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_IMPORT,
	'link' => 'admin/import.php?op=getform',
	'icon' => $sysUrlIcon32 . '/download.png',
];
}

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_MINIFY)){
$adminmenu[] = [
  	'title' => _MI_QUIZMAKER_MINIFY,
  	'link' => 'admin/minify.php',
  	'icon' => $sysUrlIcon32.'/discount.png',
  ];
}

/* provisoirement mis dans un champ de categorie
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_README,
	'link' => 'admin/readme.php',
	'icon' => 'assets/icons/32/readme.png',
];
*/

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_PERMISSIONS, true)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_PERMISSIONS,
	'link' => 'admin/permissions.php',
	'icon' => $sysUrlIcon32.'/permissions.png',
];
}


if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_MESSAGES_JS)){
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_MESSAGES_JS,
	'link' => 'admin/messages.php',
	'icon' => $sysUrlIcon32.'/translations.png',
];
}

if($clPerms->getPermissions('global_ac', QUIZMAKER_PERMIT_CLONE)){
$adminmenu[] = [
    'title' => _MI_QUIZMAKER_ADMENU_CLONE,
    'link' => 'admin/clone.php',
    'icon' => $sysUrlIcon32.'/page_copy.png',
];
}

$adminmenu[] = [
	'title' => _MI_QUIZMAKER_MODELES_OPTIONS,
	'link' => 'admin/options.php',
	'icon' => 'assets/icons/32/index.png',
];

$adminmenu[] = [
	'title' => _MI_QUIZMAKER_FEEDBACK,
	'link' => 'admin/feedback.php',
	'icon' => $sysUrlIcon32.'/mail_foward.png',
];
$adminmenu[] = [
	'title' => _MI_QUIZMAKER_ABOUT,
	'link' => 'admin/about.php',
	'icon' => $sysUrlIcon32.'/about.png',
];
