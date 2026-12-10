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
define('_LG_PLUGIN_ANEROUGE', "Jeu de l'âne rouge");
define('_LG_PLUGIN_ANEROUGE_DESC', "Ce jeu consiste à reproduire des figures stylisées à partir de pieces de formes diférentes.");

define('_LG_PLUGIN_ANEROUGE_CONSIGNE', <<<__exp__
<center><b><u>LE JEU DE L'ÂNE ROUGE</u></b></center>
Ce jeu est un jeu de stratégie. Il faut amener l'âne rouege dans son pré représenté par des cellules à grosses rayures souvent vertes.
<br>Le principe, déplacer les pièces pour amener l'âne rouge au pré. Attention il peut y avoir des embûches.
Certaines pièces sont mobiles d'autres non, il peut y avoir des gouffres ou des monstres.
Si il y a des clés le chasseur de clés devra toutes les rammasser pour gagner.
<center><b><u>Descriptions des pièces :</u></b></center>
'😎' : <b></b>Pièces mobiles. Ces pièces peuvent être déplacées dans tous les sens pour dégager le passage et laisser passer l'âne rouge.

'🕳' : <b>Gouffre</b>. Il fait disparaître les pièces mobiles mais attention à l'âne rouge.

'👾' : <b>Monstre</b>. Il ampute les cases touchées. Permet de diminuer la taille d'une pièce qui ne passerait pas quelque part.

'🪨' : <b>Rocher</b>. Il peut être poussé, et même combler un gouffre.

'🔒' : <b>Mur</b>. C'est une pièce fixe, elle ne peut ni être déplacée ni détruite.

'👁' : <b>Cyclope</b>. Il peut manger les monstres ou combler les gouffres.

'🔘' : <b>Bouton à bascule</b>. Il permet de débloquer un passage en ouvrant une porte. On peu y placer un rocher pour que la porte reste ouverte.

'🧊' : <b>Glace</b>. Un piece qui passe sur cette case glisse jusqu'au prochain obstacle. Attention aux gouffres et aux monstres qui l'attendent au tournant.

'🔑' : <b>Clés</b>. Le ramasseur de clés devra toutes les prendre pour gagner, en plus d'amener l'âne rouge au pré.

'🐖' : <b>Chasseur de clés</b>. Il se déplace comme les pièces mobilles et a pour objectif de ramasser toutes les clés.

__exp__);

//---------------------------------------------------------------

define('_LG_PLUGIN_ANEROUGE_CONSIGNE_MODE', "Afficher la consigne");
define('_LG_PLUGIN_ANEROUGE_CONSIGNE_MODE_DESC', "Durée d'affichage la consigne. Démarre le chrono après a fermeture de la consigne.");


define('_LG_PLUGIN_ANEROUGE_JS_LOAD_DEFI', "1. Charger un défi existant");
define('_LG_PLUGIN_ANEROUGE_JS_CONFIG', "2. Configuration & Dimensions");
define('_LG_PLUGIN_ANEROUGE_JS_TOOLS', "3. Outils & Palette");
define('_LG_PLUGIN_ANEROUGE_JS_EDIT_GRID', "4. Grille d'Édition");
define('_LG_PLUGIN_ANEROUGE_JS_RESULT', "5. Résultat (À copier dans le fichier de défi)");

//---------------------------------------------------------------
define('_LG_PLUGIN_ANEROUGE_JS_LEVEL_TITLE', "Titre du niveau :");
define('_LG_PLUGIN_ANEROUGE_JS_ROWS', "Lignes (3-16) : ");
define('_LG_PLUGIN_ANEROUGE_JS_COLUMNS', "Colonnes (3-12) :");
define('_LG_PLUGIN_ANEROUGE_JS_NP_PIECES', "Nb pièces (max 31) :");
define('_LG_PLUGIN_ANEROUGE_JS_GRID', "Grille :");
define('_LG_PLUGIN_ANEROUGE_JS_GRID_DESC', "Affiche ou non la grille du plateau");
define('_LG_PLUGIN_ANEROUGE_JS_BOARD_WIDTH', "Largeur du plateau (px) :");
define('_LG_PLUGIN_ANEROUGE_JS_BOARD_HEIGHT', "Largeur Plateau (px) :");
define('_LG_PLUGIN_ANEROUGE_JS_TARGET_CELL_COLOR', "Couleur des cases objectifs (vide) :");
define('_LG_PLUGIN_ANEROUGE_JS_UPDATE_BUTTONS', "Double-cliquez sur un bouton pour modifier son nom, sa couleur, son type, ... :");
define('_LG_PLUGIN_ANEROUGE_JS_SUBMIT_SIZE', "Appliquer les dimensions / pièces :");

define('_LG_PLUGIN_ANEROUGE_JS_TITLE', "Titre :");
define('_LG_PLUGIN_ANEROUGE_JS_COLOR', "Couleur :");
define('_LG_PLUGIN_ANEROUGE_JS_TYPE', "Type de pièce :");
define('_LG_PLUGIN_ANEROUGE_JS_FIXED', "Pièce fixe (isFixed)");
define('_LG_PLUGIN_ANEROUGE_JS_HUNTER', "Chasseur de clés (keyHunter)");
define('_LG_PLUGIN_ANEROUGE_JS_DOOR_ID', "ID de la porte associée :");
define('_LG_PLUGIN_ANEROUGE_JS_CANCEL', "Annuler");
define('_LG_PLUGIN_ANEROUGE_JS_SUBMIT', "Enregistrer");


define('_LG_PLUGIN_ANEROUGE_JS_PUT_PIECE', "Cliquez sur les cases pour y placer les pièces de départ.");
define('_LG_PLUGIN_ANEROUGE_JS_EDIT_GAME', "Éditer : Matrice Initiale");
define('_LG_PLUGIN_ANEROUGE_JS_EDIT_TARGET', "Éditer : Matrice Objectif");
define('_LG_PLUGIN_ANEROUGE_JS_EMPTY_GRID', "Vider entièrement la grille active");
define('_LG_PLUGIN_ANEROUGE_JS_RELOAD_GRID', "Recharger la matrice originale");
define('_LG_PLUGIN_ANEROUGE_JS_GENERATE_CODE', "Générer le code du défi");
define('_LG_PLUGIN_ANEROUGE_JS_COPY_CODE', "Copier le code");

define('_LG_PLUGIN_ANEROUGE_JS_PARSE_OK', "Objet JSON parsé avec succès :");
define('_LG_PLUGIN_ANEROUGE_JS_ERR_JSON', "Erreur : Le format JSON dans le textarea est invalide !");
define('_LG_PLUGIN_ANEROUGE_JS_ERR_TARGET_LOADED', "Erreur lors du chargement du fichier de défi :");

 
define('_LG_PLUGIN_ANEROUGE_JS_TARGET_LOADED', "Défi chargé");
define('_LG_PLUGIN_ANEROUGE_JS_CLICK_TO_DEFINE_TARGET', "Cliquez sur les cases pour définir les objectifs.");
define('_LG_PLUGIN_ANEROUGE_JS_INVALID_SIZE', "Dimensions invalides.");
define('_LG_PLUGIN_ANEROUGE_JS_LEVEL', "Niveau");
define('_LG_PLUGIN_ANEROUGE_JS_COPY', "Copié !");
define('_LG_PLUGIN_ANEROUGE_JS_RED_DONKEY', "Âne rouge");
define('_LG_PLUGIN_ANEROUGE_JS_DBL_CLICK_TO_CONFIG', "Double-cliquez pour configurer");
define('_LG_PLUGIN_ANEROUGE_JS_SEE_TARGET', "Voir l'objectif");       
define('_LG_PLUGIN_ANEROUGE_JS_START_OVER', "Recommencer");       
define('_LG_PLUGIN_ANEROUGE_JS_PIECE', "Pièce");       
define('_LG_PLUGIN_ANEROUGE_JS_HOVER_PIECE', "Survolez une pièce");       
define('_LG_PLUGIN_ANEROUGE_JS_LOSE_MONSTER', "Perdu ! Une pièce de l'objectif a été touchée par un monstre.");       
define('_LG_PLUGIN_ANEROUGE_JS_MAX_ATTEMPTS', "Le nombre de tentatives est atteint.");       
    

//---------------------------------------------------------------
/*
${this.language.PIECE}
${this.language.HOVER_PIECE}
*/

      
?>
