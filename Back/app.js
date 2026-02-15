// app.js
const express = require('express');
const multer=require('multer')
const bodyParse = require('body-parser')
const exceljs=require('exceljs')
const database =require('./serveur/database')
const etudeController = require('./controllers/ControllerEtudiant');
// import files excel sur postgresql
const app = express();

const upload= multer({dest:"Uploads/"})
app.use(bodyParse.urlencoded({extended:true}))

app.post("/import/Excel/api",upload.single('file'),async(req,res)=>{
    try{
        const workbook=new exceljs.Workbook();
        await workbook.xlsx.readFile(req.file.path);
        const worksheet = workbook.getWorksheet(1);
        for(let i= 2; i<= worksheet.rowCount; i++ ){
            const values=worksheet.getRow(i).values;
            await database.query('INSERT INTO etudiant(num_etudiant, nom ,prenom ,sexe ,datenaiss, lieunaiss, distric, situationfamille, cin, adresse, professionetudiant, tel, email, num_bac, bac , centre, mention, anneeobtention, districbac, nompere, professionpere, nommere, professionmere, adresseparent, telparent, diplomeuniv, delivre_cin ,code_red ,niveau, parcour ,classe , choix_parc, annee_univ , nation, dateobtention) VALUES ( $1, $2, $3, $4 ,$5 ,$6 ,$7 ,$8 ,$9 ,$10 ,$11 ,$12 ,$13 ,$14 ,$15 ,$16  ,$17 ,$18 ,$19 ,$20, $21 ,$22 ,$23 ,$24 ,$25 ,$26 ,$27 ,$28 ,$29 , $30 ,$31 ,$32 ,$33 ,$34, $35 )',[values[1],values[2],values[3],values[4],values[5],values[6],values[7],values[8],values[9],values[10],values[11],values[12],values[13],values[14],values[15],values[16],values[17],values[18],values[19],values[20],values[21],values[22],values[23],values[24],values[25],values[26],values[27],values[28],values[29],values[30],values[31],values[32],values[33],values[34],values[35]])
        }
        res.send("Data import success");
        console.log('importation bien demarré');
    }catch(e){
        console.log('voici cette erreur',e);
    }
})

// import cors
const cors=require('cors');
app.use(cors());
app.use(express.json());

// import router 
const listeroute= require('./routes/Routes');

app.use(listeroute);

// port .................
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Connection  démarré sur le port ${PORT}`);
});
