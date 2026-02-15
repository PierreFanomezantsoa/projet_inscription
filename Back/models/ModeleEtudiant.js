// models/etudeModel.js
const database = require('../serveur/database');

function listeEtude() {
    return database.query('SELECT * FROM etudiant');
}
function listeEtudiant_Excel(){
    return database.query('SELECT * FROM etudiant');
}
class ListeEtudeExcel{
    static getEtudiant(callback){
        const query='SELECT * FROM etudiant';
        database.query(query, (err, result) => {
            if(err){
                return callback(err, null);

            }
                return callback(null, result);
        })
    }
    
}


function recuperationId(reference) {
    return database.query('SELECT  reference, num_etudiant, nom ,prenom ,sexe ,to_char(datenaiss, \'DD/MM/YYYY\') as datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention,to_char(anneeobtention ,\'DD/MM/YYYY\') as anneeobtention , districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red,niveau, parcour ,classe, annee_univ ,choix_parc ,nation FROM etudiant WHERE reference = $1', [reference]);
}
function effectif(niveau,parcour,classe) {
    return database.query('SELECT count(niveau) as effectif FROM etudiant WHERE niveau = $1 and parcour=$2 and classe=$3', [niveau,parcour,classe]);
}

function affichage_droit(reference, tranche) {
    return database.query('select  (droit.reference) as reference, (droit.num_bordereau) as bordereau,(droit.payement) as payement, (droit.montant) as Montant ,  (droit.tranche) as Tranche ,to_char((droit.date), \'DD/MM/YYYY\') as date_payement  from etudiant join droit on (droit.reference=etudiant.reference) where droit.reference=$1 and droit.tranche=$2 ', [reference, tranche]);
}
function affichage_droit1(reference) {
    return database.query('select  (droit.reference) as reference, (droit.num_bordereau) as bordereau,(droit.payement) as payement, (droit.montant) as Montant ,  (droit.tranche) as Tranche ,to_char((droit.date), \'DD/MM/YYYY\') as date_payement  from etudiant join droit on (droit.reference=etudiant.reference) where droit.reference=$1 ', [reference]);
}
/*verification etudiant par niveau est annee-universiaire */
function verification(num_etudiant) {
    return database.query('SELECT * FROM etudiant WHERE  num_etudiant=$1  ', [ num_etudiant]);
}

function affichage(niveau, parcour, classe , choix_parc) {
    return database.query('SELECT reference, num_etudiant, nom ,prenom ,sexe ,to_char(datenaiss, \'DD/MM/YYYY\') as datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention,to_char(anneeobtention ,\'DD/MM/YYYY\') as anneeobtention , districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red,niveau, parcour ,classe, annee_univ ,choix_parc , nation FROM etudiant WHERE niveau=$1  and  parcour=$2 and classe=$3 and choix_parc=$4', [niveau, parcour, classe, choix_parc]);
}
function recuperation(num_etudiant, niveau) {
    return database.query('SELECT * FROM etudiant WHERE num_etudiant=$1  and  niveau=$2', [num_etudiant, niveau]);
}
function  cleEtranger(num_etudiant, niveau) {
    return database.query('SELECT * FROM etudiant WHERE num_etudiant=$1  and  niveau=$2', [num_etudiant, niveau]);
}
function recherche(num_etudiant,niveau,parcour,classe) {
    return database.query("SELECT reference, num_etudiant, nom ,prenom ,sexe ,to_char(datenaiss, \'DD/MM/YYYY\') as datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention,to_char(anneeobtention ,\'DD/MM/YYYY\') as anneeobtention , districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red,niveau, parcour ,classe, annee_univ ,choix_parc , nation FROM etudiant WHERE num_etudiant like $1 and niveau like $2 and parcour like $3 and classe like $4", [`%${num_etudiant}%`,`%${niveau}%`,`%${parcour}%`,`%${classe}%`]);
}
/*sortie en excel pour etudiant classique */
function sortie_excel(niveau, parcour, classe,  choix_parc, annee_univ) {
    return database.query("select droit.montant, to_char(droit.date ,\'DD/MM/YYYY\') as date, droit.payement,droit.num_bordereau, etudiant.reference, etudiant.num_etudiant, etudiant.nom ,etudiant.prenom ,etudiant.sexe ,to_char(etudiant.datenaiss, \'DD/MM/YYYY\')as datenaiss, etudiant.lieunaiss, etudiant.distric, etudiant.situationfamille, etudiant.cin, etudiant.adresse, etudiant.professionetudiant, etudiant.tel, etudiant.email, etudiant.num_bac, etudiant.bac , etudiant.centre, etudiant.mention, to_char(etudiant.anneeobtention , \'DD/MM/YYYY\')as anneobtention , etudiant.districbac, etudiant.nompere, etudiant.professionpere, etudiant.nommere, etudiant.professionmere, etudiant.adresseparent, etudiant.telparent, etudiant.diplomeuniv, (etudiant.dateobtention) as dateobtention, etudiant.delivre_cin ,etudiant.code_red,etudiant.niveau, etudiant.parcour ,etudiant.classe, etudiant.annee_univ ,etudiant.choix_parc , etudiant.nation from etudiant join droit on(etudiant.reference=droit.reference)where etudiant.niveau like $1 and etudiant.parcour like $2 and etudiant.classe like $3 and etudiant.choix_parc like $4 and etudiant.annee_univ like $5", [`%${niveau}%`,`%${parcour}%`,`%${classe}%`,`%${choix_parc}%`,`%${annee_univ}%`]);
}
/*----------------------------fin---------------------------------*/

//sortie en excel pour etudiant Hybride /
function sortie_excel1(niveau, parcour, classe,  choix_parc, annee_univ,tranche) {
    return database.query("select droit.montant, to_char(droit.date ,\'DD/MM/YYYY\') as date, droit.payement,droit.num_bordereau,droit.tranche, etudiant.reference, etudiant.num_etudiant, etudiant.nom ,etudiant.prenom ,etudiant.sexe ,to_char(etudiant.datenaiss, \'DD/MM/YYYY\')as datenaiss, etudiant.lieunaiss, etudiant.distric, etudiant.situationfamille, etudiant.cin, etudiant.adresse, etudiant.professionetudiant, etudiant.tel, etudiant.email, etudiant.num_bac, etudiant.bac , etudiant.centre, etudiant.mention, to_char(etudiant.anneeobtention , \'DD/MM/YYYY\')as anneobtention , etudiant.districbac, etudiant.nompere, etudiant.professionpere, etudiant.nommere, etudiant.professionmere, etudiant.adresseparent, etudiant.telparent, etudiant.diplomeuniv, (etudiant.dateobtention) as dateobtention, etudiant.delivre_cin ,etudiant.code_red,etudiant.niveau, etudiant.parcour ,etudiant.classe, etudiant.annee_univ ,etudiant.choix_parc, etudiant.nation from etudiant join droit on(etudiant.reference=droit.reference)where etudiant.niveau like $1 and etudiant.parcour like $2 and etudiant.classe like $3 and etudiant.choix_parc like $4 and etudiant.annee_univ like $5 and droit.tranche like $6", [`%${niveau}%`,`%${parcour}%`,`%${classe}%`,`%${choix_parc}%`,`%${annee_univ}%`,`%${tranche}%`]);
}
//----------------------fin------------------------------------/
function recherche_annee(niveau, parcour, classe, annee_univ) {
    return database.query("SELECT reference, num_etudiant, nom ,prenom ,sexe ,to_char(datenaiss, \'DD/MM/YYYY\') as datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention,to_char(anneeobtention ,\'DD/MM/YYYY\') as anneeobtention , districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv,dateobtention, delivre_cin ,code_red,niveau, parcour ,classe, annee_univ ,choix_parc ,nation FROM etudiant WHERE  niveau like $1 and parcour like $2 and classe like $3 and annee_univ like $4", [`%${niveau}%`,`%${parcour}%`,`%${classe}%`,`%${annee_univ}%`]);
}
function insertion( num_etudiant, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red,niveau, parcour ,classe, annee_univ ,choix_parc,nation) {
    return database.query('INSERT INTO etudiant (num_etudiant, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour ,classe, annee_univ, choix_parc, nation) VALUES ( $1, $2, $3, $4 ,$5 ,$6 ,$7 ,$8 ,$9 ,$10 ,$11 ,$12 ,$13 ,$14 ,$15 ,$16  ,$17 ,$18 ,$19 ,$20, $21 ,$22 ,$23 ,$24 ,$25 ,$26 ,$27 ,$28 ,$29 , $30 ,$31 ,$32 ,$33 ,$34, $35 ) RETURNING *', [ num_etudiant, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin, code_red,niveau, parcour, classe, annee_univ,choix_parc ,nation]);
}


function Modification( reference, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour,classe,annee_univ, choix_parc, nation) {
    return database.query('UPDATE etudiant SET   nom=$1 ,prenom = $2 ,sexe = $3 ,datenaiss = $4 , lieunaiss = $5 , distric = $6, situationfamille = $7, cin = $8 , adresse = $9 , professionetudiant = $10 , tel = $11, email = $12 , num_bac = $13, bac = $14 , centre = $15, mention = $16 , anneeobtention = $17 , districbac = $18 , nompere = $19 , professionpere = $20, nommere = $21, professionmere = $22, adresseparent = $23, telparent = $24, diplomeuniv = $25, dateobtention = $26, delivre_cin = $27 , code_red=$28,niveau=$29, parcour=$30 ,classe=$31 ,annee_univ=$32 , choix_parc=$33 ,nation=$34 WHERE reference = $35 RETURNING *', [  nom ,prenom ,sexe , datenaiss , lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour,classe ,annee_univ, choix_parc, nation, reference]);
}
function deleteEtude(reference) {
    return database.query('DELETE FROM etudiant WHERE reference = $1 RETURNING *', [reference]);
}

/*Insertion année université */
function anne_insertion(annee_univ){
    return database.query('INSERT INTO annee_universite(annee_univ) VALUES($1) RETURNING *',[annee_univ]);
}

function select_annee(){
    return database.query('SELECT * From annee_universite');
}
function recuperation_annee(annee_univ) {
    return database.query('SELECT * FROM annee_universite WHERE annee_univ = $1', [annee_univ]);
}
function supression_annee(annee_univ) {
    return database.query('DELETE FROM annee_universite WHERE annee_univ = $1 RETURNING *', [annee_univ]);
}

/* adimin */
function authatification(pseudo) {
    return database.query('SELECT * FROM admin WHERE pseudo=$1', [pseudo]);
}
function authatification1(pseudo) {
    return database.query('SELECT * FROM admin WHERE pseudo=$1', [pseudo]);
}

module.exports = {
    listeEtude,
    recuperationId,
    supression_annee,
    recuperation_annee,
    insertion,
    Modification,
    recherche_annee,
    anne_insertion,
    select_annee,
    /*sortie en excel pour etudiant classique */
    sortie_excel,
    /*------------------fin----------------------------- */
      /*sortie en excel pour etudiant Hybride */
      sortie_excel1,
      /*------------------fin----------------------------- */
    affichage_droit,
    affichage_droit1,
    ListeEtudeExcel,
    listeEtudiant_Excel,
    deleteEtude,
    authatification1,
    recherche,
    affichage,
    recuperation,
    effectif,
    verification,

    cleEtranger,
/* adimin */
    authatification
};
