<template>
    <div style="height: 800px;">
      <div  style="margin-left: 55%; margin-top: -2%;">
        <h1 class="text-2xl text-teal-900">Inscription  </h1>
      </div><br>
        <div class="suivant-prev inline-flex flex-row-reverse space-x-24 space-x-reverse text-gray-900 " style="margin-left: 35%;" >
                    <div class="flex-10">
                        <v-text-field density="compact" style="width: 250px;" label="Profession de mére :" v-model="professionmere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Adresse des Parents :" v-model="adresseparent"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Telephone des Parents :" v-model="telparent"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Diplome universitaire :" v-model="diplomeuniv"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" type="date" label="Date obtention du diplome :" v-model="dateobtention"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="delivre de CIN :" v-model="delivre_cin"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Code redoublement :" v-model="code_red"  variant="outlined"></v-text-field>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" :items="items2"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Parcours :" v-model="parcour" :items="itemes4" variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="choix parcours :" v-model="choix_parc" :items="items1"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Mode :" v-model="classe" :items="items3"  variant="outlined"></v-combobox>
                    </div>
                    <div class="flex-10">
                        <v-text-field density="compact" label="Télephone de l'etudiant :" v-model="tel"  variant="outlined" style="width: 250px;"></v-text-field>
                        <v-text-field density="compact" label="Email :" v-model="email"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="N° du Bacc :" v-model="num_bac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Serie du Bacc :" v-model="bac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Centre du bac :" v-model="centre"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Mention du bac  :" v-model="mention"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" type="date" label="Annee d'Otention du bacc :" v-model="anneeobtention"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Distric  :" v-model="districbac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Nom du pére" v-model="nompere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Profession du pére :" v-model="professionpere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Nom  de Mére :" v-model="nommere"  variant="outlined"></v-text-field>
                        <label for="annee">Année universitaire :</label>
                        <select style="position: absolute;z-index: 0;" v-model="annee_univ" class="form-select w-[250px]" aria-label="Default select example">
                          <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
                        </select>
                        <div>
                         
                        </div>
                    </div>
                    <div class="flex-3 w-max">
                        <v-text-field density="compact" label="Numero des etudiant :" v-model="num_etudiant"  variant="outlined" style="width: 250px;"></v-text-field>
                        <v-text-field density="compact" label="Nom :" v-model="nom"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Prenoms :" v-model="prenom"  variant="outlined"></v-text-field>
                        <v-combobox density="compact" label="Sexe :" v-model="sexe"  variant="outlined" :items="items"></v-combobox>
                        <v-text-field density="compact" type="date" label="Date de naissance :" v-model="datenaiss"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Lieu de naissance:" v-model="lieunaiss"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Distric :" v-model="distric"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Situation familialle :" v-model="situationfamille"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="CIN ou Passeport:" v-model="cin"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Adresse de l'etudiant :" v-model="adresse"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Profession de l'etudiant :" v-model="professionetudiant"  variant="outlined"></v-text-field>
                    </div>
                  </div>
                  <div style="margin-left: 76%; ">
                         <button style="width: 250px;" type="button" class="btn btn-primary bg-teal-700 text-2xl" @click="envoyer()">Ajouter</button>
                  </div>
                  <div style="background-color: #4a4a5a6e; height: 24%; margin-top: 2%;">
                    <div style="margin-left: 45%; width: 28%;">
                      <label for="formFileLg" class="form-label">Import Excel :</label>
                      <input class="form-control form-control-lg" id="formFileLg" ref="fileInput" type="file" @change="handleFileChange">
                    </div>
                    <button style="width: 150px; margin-left: 73.4%;margin-top: -4.5%;" type="button" class="btn btn-primary bg-teal-700 text-2xl" @click="importExcel()">Importer</button>
                  </div>
            <v-dialog
        v-model="ajout_droit"
        width="100%"
      >
        <v-card width="65%" height="150%" style="margin-left:18%;margin-top: 0%;">
          <v-card-title class="bg-teal-700 text-white" >
           <span style="margin-left:32%;">Ajouts droit des etudiants {{ a }} {{ b }} {{ d }}</span> 
          </v-card-title>
          <v-card-text>
          </v-card-text>
          <v-card-text style="margin-top: 0%;">
              <v-text-field density="compact" label="Numero Bordereau:" v-model="droit.num_bordereau"  variant="outlined"></v-text-field>
              <v-text-field density="compact" label="Montant :"  v-model="droit.montant" variant="outlined"></v-text-field>
              <v-text-field density="compact" label="Reference Etudiant :" v-model="droit.reference"   variant="outlined" style="display: none;"></v-text-field>
              <v-text-field density="compact" label="Payement :" v-model="droit.payement"  variant="outlined"></v-text-field>
              <v-text-field density="compact" label="Tranche:" v-model="droit.tranche"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Dates de payement:" type="date" v-model="droit.date"  variant="outlined"></v-text-field>
          </v-card-text>
          <v-card-actions style="margin-left: 85%; width: 24%;">
            <v-btn 
                class="bg-indigo-600 text-white"
                variant="text"
                @click=" ajoutDroit()"
              >
                Enregistrer
              </v-btn>
          </v-card-actions>
          <v-card-actions>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
</template>
<script>
import axios from 'axios';
import { toast } from 'vue3-toastify';
export default{
    data(){
        return{
          ajout_droit:false,
          /*Retour sur ajout etudiant */
          num_etudiant:'',
                eff:{
                  effectif:'',
                },
                totalEffectif:[],
                totalEffectif2:[],
                totalEffectif3:[],
                num3:[],
                num12:[],
                items:['homme','femme'],
                items1:['Tronc-commun'],
                items2:['L1'],
                items3:["Classique","Hybride"],
                itemes4:["Droit","Eco-ge","Sience-sociale"],
                niveauL2:[],
                niveauL3:[],
                niveauM1:[],
                niveauM2:[],
                
                selectedFile: null,
                /*Ajout apatir de modale */
  
                  reference:'',
                  nom:'',
                  prenom:'',
                  sexe:'',
                  datenaiss:'',
                  lieunaiss:'',
                  distric:'',
                  situationfamille:'',
                  cin:'',
                  adresse:'',
                  professionetudiant:'',
                  tel:'',
                  email:'',
                  num_bac:'',
                  bac:'',
                  centre:'',
                  mention:'',
                  anneeobtention:'',
                  districbac:'',
                  nompere:'',
                  professionpere:'',
                  nommere:'',
                  professionmere:'',
                  adresseparent:'',
                  telparent:'',
                  diplomeuniv:'',
                  dateobtention:'',
                  delivre_cin:'',
                  code_red:'',
                  niveau :'',
                  parcour:'',
                  classe:'',
                  annee_univ:'',
                  choix_parc:'',
                  me:'',
                  etude:{
                      num_etudiant:'',
                      nom: '', 
                      prenom: '', 
                      sexe:'',
                      datenaiss:'',
                      lieunaiss:'',
                      distric:'',
                      situationfamille:'',
                      cin:'',
                      adresse:'',
                      professionetudiant:'',
                      tel:'',
                      email:'',
                      num_bac:'',
                      bac:'',
                      centre:'',
                      mention:'',
                      anneeobtention:'',
                      districbac:'',
                      nompere:'',
                      professionpere:'',
                      nommere:'',
                      professionmere:'',
                      adresseparent:'',
                      telparent:'',
                      diplomeuniv:'',
                      dateobtention:'',
                      delivre_cin:'',
                      code_red:'',
                      niveau :'',
                      parcour:'',
                      classe:'',
                      annee_univ:'',
                },
                affiche12:[],
                annee12:{
                  annee_univ:'',
                },
          /*fin */
            etudiants:[],
            verif:'',
            droit:{
                reference:'',
                num_etudiant:'',
                num_bordereau:'', 
                montant:'' ,
                payement:'' ,
                date:'' ,
                tranche:'',
            }
        }
    },
    mounted(){
      this.affichage_annee()
    },
    methods:{
      handleFileChange(){
        this.selectedFile= this.$refs.fileInput.files[0];
      },
      importExcel(){
        const formData=new FormData();
        formData.append('file',this.selectedFile);
        axios.post('http://127.0.0.1:3000/import/Excel/api',formData).then(result=>{
          console.log(result.data);
          this.selectedFile='';
        }).catch(error=>{
          console.error('Voici cette erreur de l\'importation',error)
        })
      },
      async affichage_annee(){
              await axios.get(`http://127.0.0.1:3000/affichage/annee/api`).then(res=>{
                      console.log(res.data);
                      this.affiche12=res.data;
                    }).catch(function(error){
                      console.error('erreur betsaka !!!!',error)
                    })
            },
       envoyer(){
        if(this.nom !='' && this.prenom !='' && this.datenaiss !='' && this.dateobtention !='' && this.anneeobtention !='' && this.annee_univ !='' && this.niveau !='' && this.parcour !='' && this.choix_parc !='' && this.classe !='' && this.tel !=''){
          const donnees={
          reference: this.reference,
          num_etudiant: this.num_etudiant,
          nom: this.nom,
          prenom: this.prenom,
          sexe: this.sexe,
          datenaiss: this.datenaiss,
          lieunaiss: this.lieunaiss,
          distric: this.distric,
          situationfamille: this.situationfamille,
          cin: this.cin,
          adresse: this.adresse,
          professionetudiant: this.professionetudiant,
          tel: this.tel,
          email: this.email,
          num_bac :this.num_bac,
          bac: this.bac,
          centre:this.centre,
          mention: this.mention,
          anneeobtention: this.anneeobtention,
          districbac: this.districbac,
          nompere: this.nompere,
          professionpere: this.professionpere,
          nommere: this.nommere,
          professionmere: this.professionmere,
          adresseparent : this.adresseparent,
          telparent : this.telparent,
          diplomeuniv: this.diplomeuniv,
          dateobtention: this.dateobtention,
          delivre_cin: this.delivre_cin,
          code_red:this.code_red,
          niveau :this.niveau,
          parcour:this.parcour,
          classe:this.classe,
          annee_univ: this.annee_univ,
          choix_parc: this.choix_parc,

          };
          const vide={
            reference: this.reference='',
          num_etudiant: this.num_etudiant='',
          nom: this.nom='',
          prenom: this.prenom='',
          sexe: this.sexe='',
          datenaiss: this.datenaiss='',
          lieunaiss: this.lieunaiss='',
          distric: this.distric='',
          situationfamille: this.situationfamille='',
          cin: this.cin='',
          adresse: this.adresse='',
          professionetudiant: this.professionetudiant='',
          tel: this.tel='',
          email: this.email='',
          num_bac :this.num_bac='',
          bac: this.bac='',
          centre:this.centre='',
          mention: this.mention='',
          anneeobtention: this.anneeobtention='',
          districbac: this.districbac='',
          nompere: this.nompere='',
          professionpere: this.professionpere='',
          nommere: this.nommere='',
          professionmere: this.professionmere='',
          adresseparent : this.adresseparent='',
          telparent : this.telparent='',
          diplomeuniv: this.diplomeuniv='',
          dateobtention: this.dateobtention='',
          delivre_cin: this.delivre_cin='',
          code_red:this.code_red='',
          niveau :this.niveau='',
          parcour:this.parcour='',
          classe:this.classe='',
          annee_univ: this.annee_univ='',
          choix_parc: this.choix_parc='',

          }
      axios.post('http://localhost:3000/etudes/api', donnees).
      then(response =>{
          console.log('Donnee bien insert ',response);
          console.log(response.data);
          this.etude=response.data;
          console.log(response.data.reference);
          this.droit.reference= this.etude.reference;
          toast.info('Etudiant bien insert !!',{
                        theme: 'colored',
                        autoClose:3000,
                        position: toast.POSITION.TOP_CENTER,
                      })
                      this.ajout_droit=true;
      }).
      catch(error =>{
          console.error('Erreur d\'insertion',error);
          toast.warning('Erreur d\' ajout etudiant !!',{
                        theme: 'colored',
                        autoClose:3000,
                        position: toast.POSITION.TOP_CENTER,
                      })
      });
      this.cleEtrang();
      vide;

        }else{
          toast.warning('S\'il vous plaits , vueillez completez vide  !!',{
                        theme: 'colored',
                        autoClose:6000,
                        position: toast.POSITION.TOP_CENTER,
                      })
        }
            },
            async cleEtrang(){
              await axios.get(`http://localhost:3000/etrange/${this.num_etudiant}/${this.niveau}/edit`).then(res=>{
                      console.log(res.data);
                      this.etude=res.data;
                      console.log(this.num3);
                    }).catch(function(error){
                      console.error('erreur betsaka !!!!',error)
                    })
            },
            async verification(){
              await axios.get(`http://localhost:3000/verification/${this.droit.num_etudiant}/edit`).then(res=>{
                      console.log(res.data);
                      this.num3=res.data;
                    }).catch(function(error){
                      console.error('erreur de connection !',error)
                    })
                    if(this.num3 !=''){
                      toast.info('Ok numero Etudiant dans les base !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              }) 
                    }else{
                      toast.warning('Nume Etudiant  n\' existe pas!!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              }) 
                    }
            },
    async ajoutDroit(){
        const donne={
          reference: this.droit.reference,
            num_bordereau:this.droit.num_bordereau, 
            montant:this.droit.montant,
            payement:this.droit.payement ,
            date:this.droit.date ,
            tranche:this.droit.tranche,
        }
            const vide={
            reference: this.droit.reference='',
            num_bordereau:this.droit.num_bordereau='', 
            montant:this.droit.montant='',
            payement:this.droit.payement='' ,
            date:this.droit.date='' ,
            tranche:this.droit.tranche='',
            }
            await axios.post(`http://localhost:3000/droit/api`,donne)
                          .then(res=>{
                              console.log(res.data);
                              toast.info('Droit bien insert !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
                              this.ajout_droit=false;
                          })
                          .catch(function(error){
                            console.error('Erreur d\'ajout droit :',error);
                               toast.warning('Erreur d\'ajout!!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
                          })
                          vide
        }
    }
    }
</script>
<style>
</style>