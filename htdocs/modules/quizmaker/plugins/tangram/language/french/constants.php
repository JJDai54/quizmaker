<?php
   /**
 * Name: modinfo.php
 * Description:
 *
 * You may not change or alter any portion of this comment or credits
 * of supporting developers from this source code or any supporting source code
 * which is considered copyrighted (c) material of the original comment or credit authors.
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 *
 * @copyright The XOOPS Project http://sourceforge.net/projects/xoops/
 * @license http://www.fsf.org/copyleft/gpl.html GNU public license
 * @package : XOOPS
 * @Module : 
 * @subpackage : Menu Language
 * @since 2.5.7
 * @author Jean-Jacques DELALANDRE (jjdelalandre@orange.fr)
 * @version {version}
 * Traduction:  
 */
 
defined( 'XOOPS_ROOT_PATH' ) or die( 'Accès restreint' );

//------------------------------------------------------------------
define('_LG_PLUGIN_TANGRAM', "Tangram");
define('_LG_PLUGIN_TANGRAM_DESC', "Ce jeu consiste à reproduire des figures stylisées à partir de pieces de formes diférentes.");

define('_LG_PLUGIN_TANGRAM_CONSIGNE', <<<__exp__
<center><b><u>TANGRAM</u></b></center>
Ce jeu d'origine chinoise consiste à reproduire des figures stylisées à partir de pièces de formes diférentes.
A l'origine les pièces formaient un carré qui a été cassé en 7 morceaux, mais aujourd'hui il en existe de différentes forme, coeur, oeuf, rectangle, cercles, ...
Déplacez et tourner les pièces pour reproduire la silhouette proposée.
<br><center><span style='color:red;font-weight:bold;'>Actions de base</span></center>
<span style='0.9em;magin-top:0px;magin-bottom:0px;'>
<b>Clique gauche</b> : Rotation horaire
<br><b>Clique gauche + ctrl</b> : Rotation anti-horaire
<br><b>Clique droit</b> : Retourner la pièce ou rotation horaire de 90°
</span>
<br><center><span style='color:red;font-weight:bold;'>Pour les experts</span></center>
<span style='0.9em;magin-top:0px;magin-bottom:0px;'>
<b>Maj + Clique gauche</b> : Rotation à main levée
<br><b>Flèches [+ ctrl]</b> : Déplacer la dernière pièce de 1 ou 10 pixels
<br><b>Flèches [+ Maj]</b> : Tourner la dernière pièce de 1° ou 5°
<br><b>Ctrl+Z</b> : Annuler la dernière action
<br><span style='color:red;font-weight:bold;'>Certaines pièces ne peuvent être déplacées, elles sont représntées hachurées.</span>
</span>
__exp__);

define('_LG_PLUGIN_TANGRAM_CONSIGNE_MODE', "Afficher la consigne");
define('_LG_PLUGIN_TANGRAM_CONSIGNE_MODE_DESC', "Durée d'affichage la consigne. Démarre le chrono après a fermeture de la consigne.");

//---------------------------------------------------------------

define('_LG_PLUGIN_TANGRAM_DIFFICULTE', "Difficulte");
define('_LG_PLUGIN_TANGRAM_DIFFICULTE_DESC', "Plus la difficulté est grande plus le précision du placement des pièces devra être précis.");
define('_LG_PLUGIN_TANGRAM_DIFFICULTE_0', "Facile");
define('_LG_PLUGIN_TANGRAM_DIFFICULTE_1', "Moyen");
define('_LG_PLUGIN_TANGRAM_DIFFICULTE_2', "Difficile");
define('_LG_PLUGIN_TANGRAM_DIFFICULTE_3', "Expert");

define('_LG_PLUGIN_TANGRAM_AVERTISSEMENT_0', "Selectionnez un tangram puis enregistrez et recharger le slide pour parametrez les options spécifiques");
define('_LG_PLUGIN_TANGRAM_AVERTISSEMENT_1', "Vous pouvez toujours changer de tangram, mais il faudra redéfinir les défis à relever");

define('_LG_PLUGIN_TANGRAM_DEFIS', "Défis");
define('_LG_PLUGIN_TANGRAM_SHOW_SILHOUETTE', "Afficher la silhouette");
define('_LG_PLUGIN_TANGRAM_SHOW_SILHOUETTE_DESC', "Affiche la silhouette en fond sur la zone du tangram pour aider au placement des pieces.");

define('_LG_PLUGIN_TANGRAM_OPACITY_SILHOUETTE', "Opacité des silhouettes");
define('_LG_PLUGIN_TANGRAM_OPACITY_SILHOUETTE_DESC', "A utiliser conjointement avec \"Afficher la silhouette\".");
define('_LG_PLUGIN_TANGRAM_SILHOUETTE_COLOR', "Couleur de la silhouette");

define('_LG_PLUGIN_TANGRAM_PROFILE', "Profile");
define('_LG_PLUGIN_TANGRAM_PROFILE_DESC', "Affiche ou masque des boutons qui aident à la mise au point.");
define('_LG_PLUGIN_TANGRAM_PROFILE_DEV', "Concepteur");
define('_LG_PLUGIN_TANGRAM_PROFILE_TEST', "Testeur");
define('_LG_PLUGIN_TANGRAM_PROFILE_USER', "Joueur");

define('_LG_PLUGIN_TANGRAM_MAGNETISME', "Magnétisme");
define('_LG_PLUGIN_TANGRAM_MAGNETISME_DESC', "Seuil d'accrochage des pièces lors de leur déplacement");

define('_LG_PLUGIN_TANGRAM_RANDOM_POSITION', "Position aléatoire");
define('_LG_PLUGIN_TANGRAM_RANDOM_POSITION_DESC', "Defini le placement des pièces au début du jeu :<br><b>Vrai</b> = les pièces sont placées partout sur le plateau.<br><b>faux</b> = les pièces sont placéees en haut à gauche sur le plateau.");

define('_LG_PLUGIN_TANGRAM_FLIPPED_ALLOWED', "Retournement des pièces");
define('_LG_PLUGIN_TANGRAM_FLIPPED_ALLOWED_DESC', "Défini la retournement des pièces en début de jeu.<br><b>vrai</b> : les pièces sont retournées ou non de manière aléatoire.<br><b>faux</b>Les pièce sont placées tel que défini dans le modèle, le joueur n'aura pas besoin  de les retourner.");

define('_LG_PLUGIN_TANGRAM_FILL_COLOR', "Couleur des pièces");
define('_LG_PLUGIN_TANGRAM_FILL_CCOLOR_DESC', "Spécifie la couleur des pièces.<br>Les pièces fixes ne changent pas de couleur et son hachirées.");
define('_LG_PLUGIN_TANGRAM_FILL_CCOLOR_ORIGINAL', "Couleurs originales (multicolors)");
define('_LG_PLUGIN_TANGRAM_FILL_CCOLOR_SAME_COLOR', "Même couleur pour les pièces retournées ou non");
define('_LG_PLUGIN_TANGRAM_FILL_CCOLOR_DIFFERENT', "Couleur différente des pièces retournées");


      
      
?>
