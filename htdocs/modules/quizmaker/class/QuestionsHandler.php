<?php

namespace XoopsModules\Quizmaker;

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


/**
 * Class Object Handler Questions
 */
class QuestionsHandler extends \XoopsPersistableObjectHandler
{
	/**
	 * Constructor 
	 *
	 * @param \XoopsDatabase $db
	 */
	public function __construct(\XoopsDatabase $db)
	{
		parent::__construct($db, 'quizmaker_questions', Questions::class, 'quest_id', 'quest_question');
        
	}

	/**
	 * @param bool $isNew
	 *
	 * @return object
	 */
	public function create($isNew = true)
	{
		return parent::create($isNew);
	}

	/**
	 * retrieve a field
	 *
	 * @param int $i field id
	 * @param null fields
	 * @return mixed reference to the {@link Get} object
	 */
	public function get($i = null, $fields = null)
	{
		return parent::get($i, $fields);
	}

	/**
	 * get inserted id
	 *
	 * @param null
	 * @return integer reference to the {@link Get} object
	 */
	public function getInsertId()
	{
		return $this->db->getInsertId();
	}

	/**
	 * Get Count Questions in the database
	 * @param int    $start 
	 * @param int    $limit 
	 * @param string $sort 
	 * @param string $order 
	 * @return int
	 */
	public function getCountQuestions($criteria=null, $start = 0, $limit = 0, $sort = 'quest_id ASC, quest_quiz_id', $order = 'ASC')
	{
		$crCountQuestions = ($criteria) ? $criteria: new \CriteriaCompo();
		$crCountQuestions = $this->getQuestionsCriteria($crCountQuestions, $start, $limit, $sort, $order);
		return parent::getCount($crCountQuestions);
	}

	public function getCountQuestionsOfQuiz($quizId)
	{
		$criteria = new \CriteriaCompo(new \Criteria('quest_quiz_id', $quizId, '='));
		//$criteria = $this->getQuestionsCriteria($crCountQuestions);
// 		$nbQuestion = parent::getCount($criteria);
//         echo "nbQuestion = {$nbQuestion}";exit;
        return parent::getCount($criteria);
	}
	/**
	 * Get All Questions in the database
	 * @param int    $start 
	 * @param int    $limit 
	 * @param string $sort 
	 * @param string $order 
	 * @return array
	 */
	public function getAllQuestions($crAllQuestions=null, $start = 0, $limit = 0, $sort = 'quest_id ASC, quest_quiz_id', $order = 'ASC')
	{
		if(!$crAllQuestions) $crAllQuestions = new \CriteriaCompo();
		$crAllQuestions = $this->getQuestionsCriteria($crAllQuestions, $start, $limit, $sort, $order);
		return parent::getAll($crAllQuestions);
	}

	public function getFirstQuestion($quizId, $fld, $value){
		$crQuestions = new \CriteriaCompo();
        $crQuestions->add(new \Criteria('quest_quiz_id', $quizId, '='));
        $crQuestions->add(new \Criteria($fld, $value, '='));
		$crQuestions->setSort('quest_id' );
		$crQuestions->setOrder('ASC' );

		//$crAllQuestions = $this->getQuestionsCriteria($crQuestions);
		$rst = parent::getAll($crQuestions, null, false);
        if(is_array($rst)){
            $question = array_shift($rst);
            return $question;
        }else{
            return null;
        }
    }

/*
	public function getAllQuestionsArr($crAllQuestions = null, $fields = null)
	{
		if(!$crAllQuestions) $crAllQuestions = new \CriteriaCompo();
        //public function &getAll(CriteriaElement $criteria = null, $fields = null, $asObject = true, $id_as_key = true)
        //$fldArr = explode(',',$fields);
        $allQuestions = parent::getAll($crAllQuestions,$fields,false,true);
        $ret = array();
        foreach($allQuestions AS $key=>$arr){
            $ret[$key] = implode('<span style="color:red;"> | </span>', $arr);
        }
		return $ret;
	}
*/

	/**
	 * Get Criteria Questions
	 * @param        $crQuestions
	 * @param int    $start 
	 * @param int    $limit 
	 * @param string $sort 
	 * @param string $order 
	 * @return int
	 */
	private function getQuestionsCriteria($crQuestions, $start, $limit, $sort, $order)
	{
		$crQuestions->setStart( $start );
		$crQuestions->setLimit( $limit );
		$crQuestions->setSort( $sort );
		$crQuestions->setOrder( $order );
		return $crQuestions;
	}

/* ******************************
 * renvoie une liste "id=>name" pour les formSelect 
 * *********************** */
    public function getListKeyName($quiz_id = 0, $criteria = null, $keyField=null, $nameField = null, $addAll=false, $addNull=false)
    {
        if(!$keyField) $nameField = 'quest_id';
        if(!$nameField) $nameField = 'quest_question';
//         if ($addNull) $inpList->addOption('_NULL_', _AM_CARTOUCHES_NULL);
        if(!$criteria && $quiz_id > 0) {
            $criteria = new \CriteriaCompo();
        }
        if($quiz_id > 0) $criteria->add(new \Criteria('quest_quiz_id', $quiz_id, '='));
        
        $obs = $this->getObjects($criteria, true);
        $ret = array();
        if ($addAll) $ret[0] = "(*)";
        
        foreach (array_keys($obs) as $i) {
            $key = $obs[$i]->getVar($keyField);
            //echo "i = {$i} - key = {$key}<br>";
            $ret[$key] = ((QUIZMAKER_ADD_ID) ? " (#{$key}) - " : "") . $obs[$i]->getVar($nameField) ;
            //$ret[$key] = $obs[$i]->getVar($nameField) . ((QUIZMAKER_ADD_ID) ? " (#{$key})" : "");
        
        }
        //echoArray($ret);exit;
        return $ret;
    }

/* ******************************
 * renvoie une liste "id=>name" pour les formSelect 
 * *********************** */
    public function getListKeyName_old($quiz_id = 0, $keyField='quest_id', $nameField = 'quest_question', $addAll=false, $addNull=false)

    {

        $ret     = array();
        if ($addAll) $ret[0] = "(*)";
//         if ($addNull) $inpList->addOption('_NULL_', _AM_CARTOUCHES_NULL);

        if ($quiz_id > 0){
            $criteria = new \Criteria('quest_quiz_id', $quiz_id, '=');
        }else{
            $criteria = null;
        }
        
        $obs = $this->getObjects($criteria, true);
        foreach (array_keys($obs) as $i) {
            $key = $obs[$i]->getVar($keyField);
            $ret[$key] = ((QUIZMAKER_ADD_ID) ? " (#{$key}) - " : "") . $obs[$i]->getVar($nameField) ;
            //$ret[$key] = $obs[$i]->getVar($nameField) . ((QUIZMAKER_ADD_ID) ? " (#{$key})" : "");
        
        }
        //echo "<hr>{}<hr>";
        //echoArray($ret);exit;
        return $ret;
    }
 /* ******************************
 * renvoie l'id parent pour l'idEnfant
 * *********************** */
    public function getParentId($questId)
    {
        $ob = $this->get($questId, 'quest_quiz_id');
        return ($ob) ? $ob->GetVar('quest_quiz_id') : -1;
    }
    
/* ******************************
 * renvoie le premier id enfant du parent 
 * *********************** */
    public function getFirstIdOfParent($quizId)

    {
        $criteria = new \CriteriaCompo();
        $criteria->add(new \criteria('quest_quiz_id', $quizId, '=' ));
        $obs = $this->getIds($criteria);
        //echo "<hr>getFirstIdOfParent : <pre>" . print_r($obs, true) . "</pre><hr>";
        if ($obs){
            return($obs[0]);
        }else{
            return -1;
        }
    }

/* ******************************
 * renvoie la valeur maxmum d'un champ pour un idParent 
 * ne tient pas compte des begin et end
 * *********************** */
    public function getMax($field = "quest_weight", $quiz_id = 0)

    {
        $sql = "SELECT max({$field}) AS valueMax FROM {$this->table}"
        . " WHERE quest_plugin <> 'pageBegin' AND quest_plugin <> 'pageEnd'";
        if($quiz_id > 0) $sql .= " AND quest_quiz_id = {$quiz_id}";
        
        $rst = $this->db->query($sql);
        
        $arr = $this->db->fetchArray($rst);
//        echo print_r($arr,true);
        return $arr['valueMax'];
    }
  
/* ******************************
 * Update weight
 * *********************** */
 public function incrementeWeight($quiz_id, $orderBy = 'ASC', $firstWeight = 10, $step = 10){

//calcul d'un poids provisoire en tenant compte du regroupement par parent
$sql = <<<__SQL__
update {$this->table}  , {$this->table} tp
right join {$this->table} tq ON tq.quest_parent_id = tp.quest_id 
SET tq.quest_flag = if(tp.quest_id is null, tq.quest_weight*1000, (tp.quest_weight*1000)+tq.quest_weight)
WHERE tq.quest_quiz_id = {$quiz_id};
__SQL__;
	
    $result = $this->db->queryf($sql);
    //--------------------------------
    $firstWeight -= $step;
    $sql = "SET @rank={$firstWeight};";
    $result = $this->db->queryf($sql);
    
    //affection du poids à partir du poids provisoir calculé précédemment
    //$sql = "update {$this->table} SET quest_flag = (@rank:=@rank+{$step}) WHERE quest_quiz_id='{$quiz_id}' ORDER BY quest_flag {$orderBy};";
    $sql = "update {$this->table} SET quest_weight = (@rank:=@rank+{$step}) WHERE quest_quiz_id='{$quiz_id}' ORDER BY quest_flag {$orderBy};";    
    $result = $this->db->queryf($sql);
    //return $result;

     $sql = "UPDATE {$this->table}  ta, {$this->table}  tq"  
          . " SET ta.quest_weight = tq.quest_weight+2"
          . " WHERE  ta.quest_identifiant2 = tq.quest_identifiant1"
          . " AND ta.quest_plugin='pageAnswer'"   
          . " AND ta.quest_quiz_id={$quiz_id} "   
          . " AND tq.quest_quiz_id={$quiz_id} ;";   
    $result = $this->db->queryf($sql);
//echo "<hr>{$sql}<hr>";
    $sql = "update {$this->table} SET quest_weight = -99999 WHERE quest_quiz_id='{$quiz_id}'"
         . " AND quest_plugin='pageBegin';";    
    $result = $this->db->queryf($sql);

    $sql = "update {$this->table} SET quest_weight = 99999 WHERE quest_quiz_id='{$quiz_id}'"
         . " AND quest_plugin='pageEnd';";    
    $result = $this->db->queryf($sql);
//exit;

   
}
 
/* ******************************
 * Update weight
 * *********************** */
 public function updateWeight($quest_id, $action){

          $currentEnr = $this->get($quest_id); 
          $quiz_id = $currentEnr->getVar('quest_quiz_id');
          $quest_weight = $currentEnr->getVar('quest_weight');
          $quest_parent_id  = $currentEnr->getVar('quest_parent_id');
          
         switch ($action){
            case 'up'; 
              $sens =  '<';
              $ordre = "DESC";
              break;

            case 'down'; 
              $sens =  '>';
              $ordre = "ASC";
            break;

            case 'first'; 
              $sens =  '<=';
              $ordre = "DESC";
            break;

            case 'last'; 
              $sens =  '>=';
              $ordre = "ASC";
            break;
            
         }
         
        $criteria = new \CriteriaCompo();
        $criteria->add(new \Criteria('quest_quiz_id', $quiz_id));
        $criteria->add(new \Criteria('quest_weight', $quest_weight, $sens));
        $criteria->add(new \Criteria('quest_plugin', 'pageAnswer', '<>'));
        
        // selection du parent ou du groupe des enfants
        $selectParent = ($quest_parent_id == 0) ? '=' : '>';
        $criteria->add(new \Criteria('quest_parent_id', 0, $selectParent));
        
        $criteria->setSort("quest_weight");
		$criteria->setOrder( $ordre );
        $limit = 0;
        $start = 0;
        //$allObjects = $this->getAllQuestions($criteria, $start, $limit, "quest_weight {$ordre}, quest_question {$ordre}, quest_id");
        $allObjects = $this->getObjects($criteria, true);
        if(count($allObjects) == 0  ){
            return true;
        }
        

         switch ($action){
            case 'up'; 
            case 'down'; 
              $key = array_key_first($allObjects);
      //            echo "===> count = " . count($allObjects) . "<br>key={$key}"; 
              $enr2 = $allObjects[$key]->getValuesQuestions();
              $quest_id2 = $enr2['id'];
              $quest_weight2 = $enr2['weight'];
        
              $tbl = $this->table;
              $sql = "UPDATE {$tbl} SET quest_weight={$quest_weight2} WHERE quest_id={$quest_id}";
              $this->db->queryf($sql);
              
              $sql = "UPDATE {$tbl} SET quest_weight={$quest_weight} WHERE quest_id={$quest_id2}";
              $this->db->queryf($sql);
            break;

            case 'first'; 
            case 'last'; 
                $keys = array_keys($allObjects);
              
//echo "<hr>quest_id = {$quest_id}<br>quest_weight = {$quest_weight}<br>quiz_id = {$quiz_id}<br><pre>" . print_r($keys, true) . "</pre><hr>";              
              
              for ($h = 0; $h < count($keys); $h++){
                if($h == 0){
                    $key = array_key_last($allObjects);
                    $newWeight = $allObjects[$key]->getVar('quest_weight');
                    $key2update = $keys[$h];
                }else{
                    $key = $keys[$h-1];
                    $newWeight = $allObjects[$key]->getVar('quest_weight');
                    $key2update = $keys[$h];
                }
                $sql = "UPDATE {$this->table} SET quest_weight = {$newWeight} WHERE quest_id = {$key2update}" ;               
                $this->db->queryf($sql);
              }
              
            break;
            
         }
         
/*
          $this->incrementeWeight($quiz_id);         
         //$currentEnr = $this->get($quest_id); 
         //$quest_weight = $currentEnr->getVar('quest_weight') + 2;
         //$sql = "UPDATE {$this->table} SET quest_weight = {$quest_weight} WHERE quest_parent_id = {$quest_id} AND plugin='pageAnswer'" ;               
         //$sql = "UPDATE {$this->table} SET quest_weight = {$quest_weight} WHERE quest_reference_id = {$quest_id} AND quest_plugin='pageAnswer'" ;               
//          $sql = "UPDATE {$this->table} ta"
//               . " INNER JOIN  {$this->table} tq ON ta.quest_parent_id = tq.quest_id"
//               . " SET ta.quest_weight = tq.quest_weight+2"
//               . " WHERE ta.quest_plugin='pageAnswer'" ;   
              
         $this->db->queryf($sql);
              
          
     $sql = "UPDATE {$this->table}  ta, {$this->table}  tq"  
          . " SET ta.quest_weight = tq.quest_weight+2"
          . " WHERE  ta.quest_reference_id = tq.quest_id"
          . " AND ta.quest_plugin='pageAnswer' ;";   
    echo "<hr>{$sql}<hr>";          
     $sql = "UPDATE {$this->table}  ta, {$this->table}  tq"  
          . " SET ta.quest_weight = tq.quest_weight+2"
          . " WHERE  ta.quest_parent_id = tq.quest_id"
          . " AND ta.quest_plugin='pageAnswer' ;";   
         

UPDATE x2511_quizmaker_questions ta, 
   x2511_quizmaker_questions tq 
   SET ta.quest_weight = tq.quest_weight+2
WHERE  ta.quest_parent_id = tq.quest_id
AND ta.quest_plugin='pageAnswer' ;   




SELECT * FROM x2511_quizmaker_questions ta, 
   x2511_quizmaker_questions tq 
WHERE  ta.quest_parent_id = tq.quest_id
AND ta.quest_plugin='pageAnswer';
*/              
                          
//exit;
         return true;
 }

    
/* ******************************
 * 
 * *********************** */
    public function delete( $object, $force = false)
    {
        global $answersHandler;
        
//         $questId = $object->getVar("quest_id");
//         //-----------------------------------------------------
//         $criteria = new \CriteriaCompo(new \Criteria("answer_quest_id", $questId, '='));
//         $ret = $answersHandler->deleteAll($criteria);
//         
        $ret = parent::delete($object, $force);
        
        return $ret;
    }
/* ******************************
 * supprime la question, ses enfants si c'est un groupe les réponses et les images si besoin
 * *********************** */
    public function deleteCascade( $questId, $force = false)
    {
        global $answersHandler, $quizHandler;
        
        $questObj = $this->get($questId);        
        $questId = $questObj->getVar("quest_id");
        $pluginName =  $questObj->getVar("quest_plugin");   
        $pageReponse = $questObj->getPageReponse(); 
        
        
        
        $criteria = new \CriteriaCompo(new \Criteria("quest_id", $questId, '='));
        //ajout des enfants si c'est une page de groupe
        if($pluginName == 'pageGroup'){
//echo "<hr>Plugin : {$plugins}";
            $criteria->add(new \Criteria("quest_Parent_id", $questId, '='),'OR');
        }    
        $rstQuestions = $this->getAll($criteria,null,true);
        
        $count = count($rstQuestions);
//echo "<hr>nb question = {$count}";

        
        //supression des reponses (answers)
		foreach(array_keys($rstQuestions) as $i) {
            $questId = $rstQuestions[$i]->getVar('quest_id');
//echo "<br>===>questId : {$questId}";
            $answersHandler->deleteAnswersByQuestId($questId);
            $this->delete($rstQuestions[$i]);
        }
        
        if($pageReponse){
            $this->deleteCascade($pageReponse->getVar('quest_id'), $force);
        }
        
        $quizHandler->purgerImages($questObj->getVar("quest_quiz_id"));
        return true;
    }
    
// /* **********************************************************
// *   deleteQuestions
// *   @questId integer : identifiant du quiz
// *   
// *   suppression de toutes les questions du quiz
// * *********************************************************** */
// public function deleteQuestionsByQuizId ($quizId) {
// global $answersHandler;    
//     if ($quizId == 0) return false; //sinon ça efface tout
//     
//      $criteria = new \CriteriaCompo(new \Criteria('quest_quiz_id', $quizId, '='));
// //     echo "===> Criteria delete : " . $criteria->render() . "<br>";
//      return $this->deleteAll($criteria);
//}
    
/* ******************************
 * incremente la valeur d'un champ selon le modulo passé en parametre 
 * *********************** */
    public function changeEtat($questId, $field, $modulo = 2, $doItForGroup = false)
    {
        $increment = 1;
        if($modulo < 0){
            $modulo = abs($modulo);
            $increment = $modulo-1;
        }
        
        $sql = "UPDATE " . $this->table . " SET {$field} = mod({$field}+{$increment},{$modulo}) WHERE quest_id={$questId};";
        $ret = $this->db->queryf($sql);
        
        if($doItForGroup){
            $questObj = $this->get($questId);
            $etat =  $questObj->getVar($field); //$questObj->getVar($field)+1 % $modulo;

            if($questObj->getVar('quest_plugin') == 'pageBegin'){
              // si c'est le slide d'introduction, change l'état de toutes les questions du quiz
              //$etat =  mod($questObj->getVar($field)+1, $modulo);
              $quizId = $questObj->getVar('quest_quiz_id');
              $sql = "UPDATE " . $this->table . " SET {$field} = {$etat} WHERE quest_quiz_id={$quizId};";            
              $ret = $this->db->queryf($sql);
            }elseif($questObj->getVar('quest_plugin') == 'pageGroup'){
              // si c'est un slide "pageGroup" , change l'état de toutes les questions du groupe
              //$etat =  mod($questObj->getVar($field)+1, $modulo);
              $sql = "UPDATE " . $this->table . " SET {$field} = {$etat} WHERE quest_parent_id={$questId};";            
              $ret = $this->db->queryf($sql);
            }
        }
        return $ret;
    }
/* ******************************
 * affecte la valeur d'un champ et du groupe si besoin
 * *********************** */
    public function setValue($questId, $field, $value, $doItForGroup = false)
    {
        $questObj = $this->get($questId);
        if($doItForGroup){
            $idParent = ($questObj->getVar('quest_plugin') == 'pageGroup') ? $questObj->getVar('quest_id') : $questObj->getVar('quest_parent_id');
            $sql = "UPDATE " . $this->table . " SET {$field} = {$value} WHERE quest_parent_id={$questId};";            
            $ret = $this->db->queryf($sql);
        }else{
            $questObj->setVar($field,$value);
            $this->insert($questObj);
        }
        
        return $ret;
    }
/* ******************************
 * affecte la valeur d'un champ et du groupe si besoin
 * *********************** */
 /* ******************************
 * affecte la valeur d'un champ et du groupe si besoin
 * *********************** */
    public function setValue2QuestOfQuiz($quizId, $field, $value, $criteria = false)
    {
        $sql = "UPDATE " . $this->table . " SET {$field} = {$value}"
             . " WHERE quest_quiz_id={$quizId}"
             . " AND quest_plugin<>'pageBegin' AND quest_plugin<>'pageEnd'";
        if($criteria) $sql .= ' AND ' . $criteria . ';';
        $ret = $this->db->queryf($sql);
        return $ret;
    }


/* ********************************
*
* ******************************* */
public function getParents($quizId, $plugin = 'pageGroup', $addNone = true){
    $criteria = new \CriteriaCompo(new \Criteria('quest_quiz_id', $quizId, '='));
    //$criteria->add(new \Criteria('quest_parent_id', 0, '='));
    $criteria->add(new \Criteria('quest_plugin', $plugin, '='));    
    $criteria->setOrder('ASC');
    $criteria->setSort('quest_weight,quest_question');
    $rst = $this->getAll($criteria);
    
    $tParent = array();
    if ($addNone) $tParent[0] = _AM_QUIZMAKER_NONE;
    foreach($rst AS $i=>$question){
        $tParent[$question->getVar('quest_id')] = $question->getVar('quest_question') .  " [" . $question->getVar('quest_id') . "]";
    }
    return $tParent;
}

/* ********************************
*
* ******************************* */
public function getStatistics($quizId = 0){
global $xoopsDB;
//     $sql = "SELECT quest_quiz_id AS quizId, count(quest_quiz_id) as countQuestions"
//          . " FROM ". $this->table . " WHERE quest_isQuestion = 1 GROUP BY quest_quiz_id";
   
    $tblQuestion = $this->table; 
    $tblQuiz = $xoopsDB->prefix('quizmaker_quiz');     
    //il faut filtrer quiz_publishResults == 0 pour ne pas afficher les résultat des ces quiz
    $sql = "SELECT quest_quiz_id AS quizId, count(quest_quiz_id) as countQuestions"
         . " FROM {$tblQuestion}, {$tblQuiz}"
         . " WHERE quest_isQuestion = 1"
         . " AND {$tblQuestion}.quest_quiz_id = {$tblQuiz}.quiz_id"
         . " AND {$tblQuiz}.quiz_publishResults <> 0";
         
    if ($quizId > 0) $sql .= " WHERE quest_quiz_id = {$quizId}";
    $sql .= " GROUP BY quest_quiz_id";       
        
    $rst = $this->db->query($sql);
    $stat = array ();
    while (false !== ($row = $this->db->fetchArray($rst))) {
        $stat[$row['quizId']] = $row;
    }
//    echoArray($stat);
    return $stat;
}
/* ********************************
*
public function getPluginOf($quizId){
    $sql = "SELECT DISTINCT quest_plugin"
         . " FROM ". $this->table 
         . " WHERE quest_quiz_id = {$quizId}"
         . " AND quest_plugin<>'pageBegin'"
         . " AND quest_plugin<>'pageEnd'"
         . " ORDER BY quest_plugin ASC";
         
    $pluginName = array ();
    $rst = $this->db->query($sql);
    while (false !== ($row = $this->db->fetchArray($rst))) {
        $pluginName[$row['quest_plugin']] =  $row['quest_plugin'];
    }
    return $pluginName;
}
* ******************************* */

/* ********************************
*
* ******************************* */
function countIdentifiants($quizId, $questId, $identifiant){
    $criteria = new \CriteriaCompo();
    $criteria->add(new \Criteria('quest_quiz_id', $quizId, '='));
    $criteria->add(new \Criteria('quest_identifiant1', "{$identifiant}", 'LIKE'));
    $criteria->add(new \Criteria('quest_id', $questId, '<>'));
    return $this->getCountQuestions($criteria);
}
 
} // Fin de la class
