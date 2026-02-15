
const database = require('../serveur/database');

function listeEtudeL1() {
    return database.query("SELECT * FROM etudiant where niveau='L1'");
}


function recuperationId(num_etudiant) {
    return database.query('SELECT * FROM etudiant WHERE num_etudiant = $1', [num_etudiant]);
}
function recherche(num_etudiant,niveau,parcour,classe) {
    return database.query('SELECT num_etudiant, nom , prenom, datenaiss,lieunaiss, distric, niveau FROM etudiant WHERE num_etudiant=$1 and niveau=$2 and parcour=$3 and classe=$4', [num_etudiant, niveau ,parcour ,classe]);
}

function insertion( num_bordereau, montant ,payement ,date ,tranche,reference) {
    return database.query('INSERT INTO droit (num_bordereau, montant ,payement ,date ,tranche, reference) VALUES ( $1, $2, $3, $4 ,$5 ,$6  ) RETURNING *', [ num_bordereau, montant ,payement ,date ,tranche,reference]);
}


function insertion_parcours( droit, eco_ge ,sience_sociale) {
    return database.query('INSERT INTO parcour (droit, eco_ge ,sience_sociale) VALUES ( $1, $2, $3  ) RETURNING *', [ droit, eco_ge ,sience_sociale]);
}
function recuperation_parcours(ref_parcour) {
    return database.query('SELECT * FROM parcour WHERE ref_parcour = $1', [ref_parcour]);
}
function modification_parcours( ref_parcour,droit, eco_ge ,sience_sociale) {
    return database.query('UPDATE parcour set droit=$1, eco_ge=$2 ,sience_sociale=$3 where ref_parcour=$4 RETURNING *', [ droit, eco_ge ,sience_sociale,ref_parcour]);
}
function delete_parcours(ref_parour) {
    return database.query('DELETE FROM parcour WHERE ref_parcour = $1 RETURNING *', [ref_parour]);
}

function affichage_parcours() {
    return database.query("SELECT * FROM parcour");
}

function insertion_admin( pseudo, mot_passe ,nom, adresse_mail) {
    return database.query('INSERT INTO admin ( pseudo, mot_passe,nom,adresse_mail) VALUES ( $1, $2, $3, $4  ) RETURNING *', [pseudo, mot_passe,nom,adresse_mail]);
}
function Modification( num_etudiant, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour,classe) {
    return database.query('UPDATE etudiant SET   nom=$1 ,prenom = $2 ,sexe = $3 ,datenaiss = $4 , lieunaiss = $5 , distric = $6, situationfamille = $7, cin = $8 , adresse = $9 , professionetudiant = $10 , tel = $11, email = $12 , num_bac = $13, bac = $14 , centre = $15, mention = $16 , anneeobtention = $17 , districbac = $18 , nompere = $19 , professionpere = $20, nommere = $21, professionmere = $22, adresseparent = $23, telparent = $24, diplomeuniv = $25, dateobtention = $26, delivre_cin = $27 , code_red=$28,niveau=$29, parcour=$30 ,classe=$31 WHERE num_etudiant = $32 RETURNING *', [  nom ,prenom ,sexe , datenaiss , lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour,classe ,num_etudiant]);
}

function Modification_admin(  pseudo, mot_passe) {
    return database.query('UPDATE admin SET   mot_passe=$1  where pseudo=$2 RETURNING *', [ mot_passe ,pseudo   ]);
}

function deleteEtude(num_etudiant) {
    return database.query('DELETE FROM etudiant WHERE num_etudiant = $1 RETURNING *', [num_etudiant]);
}

module.exports = {
    listeEtudeL1,
    recuperationId,
    insertion,
    affichage_parcours,
    recuperation_parcours,
    modification_parcours,
    delete_parcours,
    insertion_parcours,
    insertion_admin,
    Modification_admin,
    Modification,
    deleteEtude,
    recherche
};
