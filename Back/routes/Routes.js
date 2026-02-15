const express = require('express');
const etudeController = require('../controllers/ControllerEtudiant')
const affichage = require('../controllers/ClassementEtudiant');
const { cleEtranger } = require('../models/ModeleEtudiant');
const router = express.Router();

/* Ajout et affichage des etudiant, CRUD */
router.get('/etudes/L1', affichage.listeEtudeL1);
router.post('/etudes', etudeController.listeEtude);
router.get('/etudes/:reference/edit', etudeController.recuperationId);
router.get('/affichage/:niveau/:parcour/:classe/:choix_parc/edit', etudeController.affichage);
router.get('/etudes/:num_etudiant/:niveau/:parcour/:classe/rech', etudeController.recherche);
router.post('/etudes/api', etudeController.insertion);
router.put('/etudes/:reference/edit', etudeController.Modification);
router.delete('/etudes/:reference', etudeController.deleteEtude);
router.get('/etudes/:niveau/:parcour/:classe/effecif', etudeController.effectif);
router.get('/recuperation/:num_etudiant/:niveau/edit', etudeController.recuperation);
router.get('/verification/:num_etudiant/edit', etudeController.verification);

router.get('/etrange/:num_etudiant/:niveau/edit',etudeController.cleEtranger);

/* Ajout et affichage anneé université*/
router.post('/Ajout/annee/api',etudeController.anne_insertion);
router.get('/affichage/annee/api',etudeController.select_annee);
router.get('/etudes/:niveau/:parcour/:classe/:annee_univ/api', etudeController.recherche_annee);
router.delete('/suppresion/annee/:annee_univ/api',etudeController.supression_annee);
router.get('/recuperation/annee/:annee_univ/api',etudeController.recuperation_annee)

/* Ajout et affichage parcours*/
router.post('/ajout/parcours',affichage.insertion_parcours);
router.get('/parcour/affichage/:ref_parcour/api',affichage.recuperation_parcours);
router.put('/parcour/modif/:ref_parcour/api',affichage.modification_parcours);
router.delete('/pacour/delete/:ref_parcour/api',affichage.delete_parcours);
router.get('/parcour/affichage/api',affichage.affichage_parcours);

/*admin */
router.post('/admin/api', affichage.insertion_admin);
router.put('/admin/:pseudo/api', affichage.Modification_admin);
router.post('/securite/:pseudo/edit', etudeController.authatification);
router.get('/afficage/droit/:reference/:tranche/api',etudeController.affichage_droit);
router.get('/affichage/droit1/:reference/api',etudeController.affichage_droit1);
router.get('/securite/:pseudo/edit', etudeController.authatification1);
/*---------------fin----------------*/

/*sortie en excel etudiant classique */
router.get('/sortie/excel/:niveau/:parcour/:classe/:choix_parc/:annee_univ/api',etudeController.sortie_excel);
/*---------------fin----------------*/
/*sortie en excel etudiant Hybride */
router.get('/sortie1/excel/:niveau/:parcour/:classe/:choix_parc/:annee_univ/:tranche/api',etudeController.sortie_excel1);
/*---------------fin----------------*/

router.get('/export/excel/api',etudeController.listeEtudiant_Excel)

/*Droit d'inscription */
router.post('/droit/api', affichage.insertion);


module.exports=router;