// controllers/etudeController.js
const etudeModel = require('../models/ModeleEtudiant');
const XLSX=require('xlsx');

async function listeEtude(req, res) {
    try {
        const etudes = await etudeModel.listeEtude();
        res.json(etudes.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des études :', error);
        res.status(500).send('Erreur serveur');
    }
}

async function listeEtudiant_Excel(req, res) {
    try {
        const data = await etudeModel.listeEtudiant_Excel();
        const workbook= XLSX.utils.book_new();
        const worksheet=XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(workbook,worksheet, 'Données')
        res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheethml.sheet');
        res.setHeader('Content-Disposition','attachment ; filename=export.xlsx');
        await workbook.xlsx.write(res)
        res.end();
    } catch (error) {
        console.error('Erreur lors de la récupération des études :', error);
        res.status(500).send('Erreur serveur');
    }
}

class ExcelControler {
    static export_Execl(req,res){
           etudeModel.getEtudiant((err ,data)=>{
                if(err){
                    res.status(500).send('Erreur de serveur ou recuperation de donnée !');
                    return;
                }
                const workbook =XLSX.book_new();
                const worksheet =XLSX.json_to_sheet(data);
                XLSX.book_append_sheet(workbook, worksheet ,'Données');
                const excelBuffer =XLSX.write(workbook, {type: 'buffer', bookType: 'xlsx'});
                res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheethml.sheet');
                res.setHeader('Content-Disposition','attachement;filename=export.xlsx');
                res.send(excelBuffer);
            });
    }

}

async function recuperationId(req, res) {
    const reference = req.params.reference;
    try {
        const etude = await etudeModel.recuperationId(reference);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${reference} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function effectif(req, res) {
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const classe = req.params.classe;
    try {
        const etude = await etudeModel.effectif(niveau,parcour,classe);
        res.json(etude.rows);
    } catch (error) {
        console.error(` ${niveau}  ne pas visible dans cette table etudiant:`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function affichage_droit(req, res) {
    const reference = req.params.reference;
    const tranche = req.params.tranche;
    try {
        const etude = await etudeModel.affichage_droit(reference,tranche);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(` ${reference}  ne pas visible dans cette table etudiant:`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function affichage_droit1(req, res) {
    const reference = req.params.reference;
    try {
        const etude = await etudeModel.affichage_droit1(reference);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(` ${reference}  ne pas visible dans cette table etudiant:`, error);
        res.status(500).send('Erreur serveur');
    }
}
/*affichage par niveau */

async function affichage(req, res) {
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const classe = req.params.classe;
    const choix_parc=req.params.choix_parc;
    try {
        const etude = await etudeModel.affichage(niveau, parcour, classe , choix_parc);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${niveau} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function recuperation(req, res) {
    const num_etudiant = req.params.num_etudiant;
    const niveau = req.params.niveau;
    try {
        const etude = await etudeModel.recuperation(num_etudiant, niveau);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${niveau} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function cleEtranger(req, res) {
    const num_etudiant = req.params.num_etudiant;
    const niveau = req.params.niveau;
    try {
        const etude = await etudeModel.cleEtranger(num_etudiant, niveau);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${niveau} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
/* adimin */
async function authatification(req, res) {
    const pseudo = req.params.pseudo;
    try {
        const etude = await etudeModel.authatification(pseudo);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${pseudo} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function authatification1(req, res) {
    const pseudo = req.params.pseudo;
    try {
        const etude = await etudeModel.authatification1(pseudo);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${pseudo} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function verification(req, res) {
    const num_etudiant = req.params.num_etudiant;
    try {
        const etude = await etudeModel.verification(num_etudiant);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${num_etudiant} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

/*sortie en excel pour etudiant classique */
async function sortie_excel(req, res) {
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const choix_parc=req.params.choix_parc;
    const classe = req.params.classe;
    const annee_univ = req.params.annee_univ;
    try {
        const etude = await etudeModel.sortie_excel(niveau,parcour,classe,choix_parc,annee_univ);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de sortie en excel avec le niveau ${niveau} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
/* ---------------------fin-------------------- */

/*sortie en excel pour etudiant Hybride */
async function sortie_excel1(req, res) {
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const choix_parc=req.params.choix_parc;
    const classe = req.params.classe;
    const annee_univ = req.params.annee_univ;
    const tranche=req.params.tranche;
    try {
        const etude = await etudeModel.sortie_excel1(niveau,parcour,classe,choix_parc,annee_univ,tranche);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de sortie en excel avec le niveau ${niveau} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
/* ---------------------fin-------------------- */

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

async function recherche_annee(req, res) {
    const niveau = req.params.niveau;
    const parcour = req.params.parcour;
    const classe = req.params.classe;
    const annee_univ = req.params.annee_univ;
    try {
        const etude = await etudeModel.recherche_annee(niveau,parcour,classe ,annee_univ);
        res.json(etude.rows);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'année ${annee_univ} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function insertion(req, res) {
    const { num_etudiant, nom  ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour, classe,annee_univ ,choix_parc,nation } = req.body;
    try {
        const newEtude = await etudeModel.insertion( num_etudiant, nom  ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour ,classe ,annee_univ ,choix_parc,nation);
        res.json(newEtude.rows[0]);
    } catch (error) {
        console.error('Erreur lors de la création de l\'étude :', error);
        res.status(500).send('Erreur serveur');
    }
}

async function anne_insertion(req,res){
    const {annee_univ} =req.body;
    try{
        const nouve_annee=await etudeModel.anne_insertion(annee_univ);
        res.json(nouve_annee.rows[0]);
    }
    catch (error){
        console.error('Erreur lors de la création de l\'année :', error);
        res.status(500).send('Erreur serveur sur l\'année univeristé');
    }
}

 async function select_annee(req, res){
    try{
        const nouve_annee=await etudeModel.select_annee();
        res.json(nouve_annee.rows);
    }
    catch(error){
        console.error('Erreur d\'affichage année universitarire',error);
        res.status(500).send('Erreur serveur sur l\'année univeristé');
    }
 }

 async function supression_annee(req, res) {
    const annee_univ = req.params.annee_univ;
    try {
        const deletedEtude = await etudeModel.supression_annee(annee_univ);
        res.json(deletedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la suppression de l'annee avec l'ID ${annee_univ} :`, error);
        res.status(500).send('Erreur serveur');
    }
}
async function recuperation_annee(req, res) {
    const annee_univ = req.params.annee_univ;
    try {
        const etude = await etudeModel.recuperation_annee(annee_univ);
        res.json(etude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la récupération de l'étude avec l'ID ${annee_univ} :`, error);
        res.status(500).send('Erreur serveur');
    }
}


async function Modification(req, res) {
    const reference = req.params.reference;
    const { nom  ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour ,classe,annee_univ,choix_parc ,nation} = req.body;
    try {
        const updatedEtude = await etudeModel.Modification(reference , nom  ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, dateobtention, delivre_cin ,code_red ,niveau, parcour,classe,annee_univ ,choix_parc, nation);
        res.json(updatedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la mise à jour de l'étude avec numero etudiant: ${reference} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

async function deleteEtude(req, res) {
    const reference = req.params.reference;
    try {
        const deletedEtude = await etudeModel.deleteEtude(reference);
        res.json(deletedEtude.rows[0]);
    } catch (error) {
        console.error(`Erreur lors de la suppression de l'étude avec l'ID ${reference} :`, error);
        res.status(500).send('Erreur serveur');
    }
}

module.exports = {
    listeEtude,
    recuperationId,
    insertion,
    Modification,
    deleteEtude,
    recuperation,
    recherche_annee,
    supression_annee,
    recuperation_annee,
    /*sortie en excel etudiant classique*/
    sortie_excel,
    /*--------------fin--------------------*/

    /*sortie en excel etudiant Hybride*/
    sortie_excel1,
    /*--------------fin--------------------*/
    recherche,
    affichage,
    effectif,
    anne_insertion,
    select_annee,
    verification,
    affichage_droit,
    affichage_droit1,

    ExcelControler,
    listeEtudiant_Excel,
    cleEtranger,

    /*admin */
    authatification,
    authatification1
};
