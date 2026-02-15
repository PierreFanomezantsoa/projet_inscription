// controllers/etudeController.js
const etudeModel = require('../models/ClassementModel');

async function listeEtudeL1(req, res) {
    try {
        const etudes = await etudeModel.listeEtudeL1();
        res.json(etudes.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des études :', error);
        res.status(500).send('Erreur serveur');
    }
}

async function recuperationId(req, res) {
    const num_etudiant = req.params.num_etudiant;
    try {
        const etude = await etudeModel.recuperationId(num_etudiant);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${num_etudiant} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function recherche(req, res) {
    const num_etudiant = req.params.num_etudiant;
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const classe = req.params.classe;
    try {
        const etude = await etudeModel.recherche(num_etudiant,niveau,parcour,classe);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${num_etudiant} :`, error);
        res.status(500).send('Erreur serveur');
    }
}


async function insertion_admin(req, res) {
    const {pseudo, mot_passe,nom, adresse_mail} = req.body;
    try {
        const droit = await etudeModel.insertion_admin(pseudo, mot_passe, nom, adresse_mail);
        res.json(droit.rows[0]);
    } catch (error) {
        console.error("Erruer d' :", error);
        res.status(500).send('Erreur serveur');
    }
}

async function insertion(req, res) {
    const { num_bordereau, montant ,payement ,date ,tranche,reference} = req.body;
    try {
        const droit = await etudeModel.insertion( num_bordereau, montant ,payement ,date ,tranche,reference);
        res.json(droit.rows[0]);
    } catch (error) {
        console.error("Erruer d' :", error);
        res.status(500).send('Erreur serveur');
    }
}

async function insertion_parcours(req, res) {
    const {droit, eco_ge ,sience_sociale} = req.body;
    try {
        const parcours = await etudeModel.insertion_parcours( droit, eco_ge ,sience_sociale);
        res.json(parcours.rows[0]);
    } catch (error) {
        console.error("Erruer d' :", error);
        res.status(500).send('Erreur serveur');
    }
}
async function affichage_parcours(req, res) {
    try {
        const etudes = await etudeModel.affichage_parcours();
        res.json(etudes.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des études :', error);
        res.status(500).send('Erreur serveur');
    }
}
async function recuperation_parcours(req, res) {
    const ref_parcour = req.params.ref_parcour;
    try {
        const etude = await etudeModel.recuperation_parcours(ref_parcour);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de parcours avec l'ID ${ref_parcour} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function Modification_admin(req, res) {
    const pseudo = req.params.pseudo;
    const { mot_passe} = req.body;
    try {
        const updatedEtude = await etudeModel.Modification_admin(pseudo, mot_passe);
        res.json(updatedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la mise à jour de l'étude avec numero etudiant: ${pseudo} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function modification_parcours(req, res) {
    const ref_parcour = req.params.ref_parcour;
    const { droit,eco_ge,sience_sociale} = req.body;
    try {
        const updatedEtude = await etudeModel.modification_parcours( ref_parcour,droit,eco_ge,sience_sociale);
        res.json(updatedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la mise à jour de parcours avec numero parcours: ${ref_parcour} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function delete_parcours(req, res) {
    const ref_parcour = req.params.ref_parcour;
    try {
        const deletedEtude = await etudeModel.delete_parcours(ref_parcour);
        res.json(deletedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la suppression de parcours avec l'ID ${ref_parcour} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function deleteEtude(req, res) {
    const num_etudiant = req.params.num_etudiant;
    try {
        const deletedEtude = await etudeModel.deleteEtude(num_etudiant);
        res.json(deletedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la suppression de l'étude avec l'ID ${num_etudiant} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

module.exports = {
    listeEtudeL1,
    recuperationId,
    modification_parcours,
    recuperation_parcours,
    delete_parcours,
    insertion,
    insertion_parcours,
    affichage_parcours,
    insertion_admin,
    Modification_admin,
    deleteEtude,
    recherche
};
