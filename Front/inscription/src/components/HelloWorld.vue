<template>
  <!-- Tableau des etudiant   : Justast affichachege-->
  <div>
            <!--Icons etudiant  -->   
            <div style="margin-top: 0%;">
@
            </div>
            <input v-model="num_etudiant" type="text" class=" px-2 flex space-x-2 rounded-lg p-2 bg-white shadow-md sm:hover:!bg-gray-300 " style="border: 2px 2px 1px solid black;  margin-top: 4%; max-width: 20%;width: 27%; z-index: 3; margin-left:75%;" placeholder="Recherecher..." @keyup.prevent="recherche">
             <i class="bi bi-person-fill-add text-5xl  text-gray-800  rounded-lg " style="font-size: 90px;  margin-left: 40%; margin-top: 2%;"></i><br>
              <p class="animation rounded-lg text-2xl text-blue-800" style="margin-left: 35%;"><span>G</span><span>e</span><span>s</span><span>t</span><span>i</span><span>o</span><span>n</span> <span class="anime">d'inscription DEGSS</span></p>          
      <!-- *******************fin de recherche ****************** -->
      <button type="button"  data-bs-toggle="modal" data-bs-target="#ajout"   class="px-2 flex space-x-2 items-center bg-gradient-to-r from-blue-500 via-blue-700 to-blue-600 text-xl text-white rounded-lg p-3 shadow-md sm:hover:!bg-gray-800  " style="margin-left: 90%; margin-top: -147px; max-width: 13em; margin-top: -4%;"><i class="bi bi-plus-circle-fill text-3xl"></i>&nbsp;&nbsp; Ajout</button>

    <div  class=" justify-between items-center h-[850px]" style="margin-top: 2%; margin-left: 4%; max-width: 93%; " >
      <!--Dasboard verticale -->      
      <table class="table table-bordered">
                <thead style="background-color: rgb(31, 45, 45); color: white;font-size: 14px; text-align: center;">
                    <tr style=" color: aliceblue;">
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Numero Etudiant</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Nom</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Prénom de letudiant</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Date de naissance</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Lieu de Naissance</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Distric</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Stiation familialle</th>
                        <th style="background-color: rgb(76, 79, 81); color: aliceblue;">Action</th>
                    </tr>
                </thead>
                <tbody style="text-align: center ;">
                    <tr v-for="(etude, index) in this.etudiants" :key="index">
                        <td>{{ etude.num_etudiant }}</td>
                        <td>{{ etude.nom }}</td>
                        <td>{{ etude.prenom }}</td>     
                        <td>{{ etude.datenaiss }}</td> 
                        <td>{{ etude.lieunaiss }}</td> 
                        <td>{{ etude.niveau }}</td>  
                        <td>{{ etude.situationfamille }}</td>                      
                        <td> <v-btn style="background-color: rgb(205, 114, 114);" data-bs-toggle="modal" data-bs-target="#suppression" @click="getEtudiantsup(etude.reference)"> <i class="bi bi-trash3-fill text-3xl text-white"></i> </v-btn> &nbsp;<v-btn class="hover:!bg-blue-900" style="background-color: rgb(80, 86, 200);">
                       <p  data-bs-toggle="modal" data-bs-target="#modification" @click=" getEtudiantsup(etude.reference)"><i class="bi bi-pencil-square text-3xl text-white"></i></p>
                         </v-btn></td>
                    </tr>
                    
                </tbody>
                
            </table>
            <footer>
              <div>
                
              </div>
            </footer>
      </div>
      <!--Modale ajout des etudiant -->
<div class="modal fade" id="ajout" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content w-max" style="margin-left: -30% ;">
      <div class="modal-header bg-gradient-to-r from-gray-700 via-gray-600 to-blue-500 text-white h-[50px]">
        <h5 class=" text-xl font-bold text-center px-2 container items-center text-white" id="staticBackdropLabel">Ajout Etudiant</h5>
        <button type="button" class="btn-close bg-gray-200" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="modal-body" style="width: 1010px;">
        <div class="inline-flex flex-row-reverse space-x-24 space-x-reverse ">
                  <div class="flex-10">
                      <v-text-field style="width: 250px;" label="Profession de mére :" v-model="professionmere"  variant="outlined"></v-text-field>
                      <v-text-field label="Adresse des Parents :" v-model="adresseparent"  variant="outlined"></v-text-field>
                      <v-text-field label="Telephone des Parents :" v-model="telparent"  variant="outlined"></v-text-field>
                      <v-text-field label="Diplome universitaire :" v-model="diplomeuniv"  variant="outlined"></v-text-field>
                      <v-text-field type="date" label="Date obtention du diplome :" v-model="dateobtention"  variant="outlined"></v-text-field>
                      <v-text-field label="delivre de CIN :" v-model="delivre_cin"  variant="outlined"></v-text-field>
                      <v-text-field label="Code redoublement :" v-model="code_red"  variant="outlined"></v-text-field>
                      <v-text-field label="Niveau :" v-model="niveau"  variant="outlined"></v-text-field>
                      <v-text-field label="Parcours :" v-model="parcour"  variant="outlined"></v-text-field>
                      <v-text-field label="Mode :" v-model="classe"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-10">
                      <v-text-field label="Télephone de l'etudiant :" v-model="tel"  variant="outlined" style="width: 250px;"></v-text-field>
                      <v-text-field label="Email :" v-model="email"  variant="outlined"></v-text-field>
                      <v-text-field label="N° du Bacc :" v-model="num_bac"  variant="outlined"></v-text-field>
                      <v-text-field label="Serie du Bacc :" v-model="bac"  variant="outlined"></v-text-field>
                      <v-text-field label="Centre du bac :" v-model="centre"  variant="outlined"></v-text-field>
                      <v-text-field label="Mention du bac  :" v-model="mention"  variant="outlined"></v-text-field>
                      <v-text-field type="date" label="Annee d'Otention du bacc :" v-model="anneeobtention"  variant="outlined"></v-text-field>
                      <v-text-field label="Distric  :" v-model="districbac"  variant="outlined"></v-text-field>
                      <v-text-field label="Nom du pére" v-model="nompere"  variant="outlined"></v-text-field>
                      <v-text-field label="Profession du pére :" v-model="professionpere"  variant="outlined"></v-text-field>
                      <v-text-field label="Nom  de Mére :" v-model="nommere"  variant="outlined"></v-text-field>
                      <div>
                       
                      </div>
                  </div>
                  <div class="flex-3 w-max">
                      <v-text-field label="Numero des etudiant :" v-model="num_etudiant"  variant="outlined" style="width: 250px;"></v-text-field>
                      <v-text-field label="Nom :" v-model="nom"  variant="outlined"></v-text-field>
                      <v-text-field label="Prenoms :" v-model="prenom"  variant="outlined"></v-text-field>
                      <v-combobox label="Sexe :" v-model="sexe"  variant="outlined" :items="items"></v-combobox>
                      <v-text-field type="date" label="Date de naissance :" v-model="datenaiss"  variant="outlined"></v-text-field>
                      <v-text-field label="Lieu de naissance:" v-model="lieunaiss"  variant="outlined"></v-text-field>
                      <v-text-field label="Distric :" v-model="distric"  variant="outlined"></v-text-field>
                      <v-text-field label="Situation familialle :" v-model="situationfamille"  variant="outlined"></v-text-field>
                      <v-text-field label="CIN ou Passeport:" v-model="cin"  variant="outlined"></v-text-field>
                      <v-text-field label="Adresse de l'etudiant :" v-model="adresse"  variant="outlined"></v-text-field>
                      <v-text-field label="Profession de l'etudiant :" v-model="professionetudiant"  variant="outlined"></v-text-field>
                  </div>
                </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary bg-gray-600 hover:!bg-red-500" data-bs-dismiss="modal"><i class="bi bi-x-lg text-2xl"></i>&nbsp; &nbsp; Close</button>
       <button type="button" class="btn btn-primary bg-blue-800"  @click="envoyer"> <i class="bi bi-floppy-fill text-2xl text-white   w-max"></i></button>
      </div>
    </div>
  </div>
</div>

            <!--Modale modification  des etudiant -->

<!-- Modal -->
<div class="modal fade"  id="modification" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content w-max" style="margin-left: -30% ;">
      <div class="modal-header bg-gradient-to-r from-gray-700 via-gray-600 to-blue-500 text-white h-[50px]">
        <h5 class="text-xl font-bold text-center px-2 container items-center text-white" id="staticBackdropLabel">Modification des Etudiants</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body" style="width: 1020px;">
        <div class="inline-flex flex-row-reverse space-x-24 space-x-reverse ">
                  <div class="flex-10">
                      <v-text-field style="width: 250px;" label="Profession de mére :" v-model="etude.professionmere"  variant="outlined"></v-text-field>
                      <v-text-field label="Adresse des Parents :" v-model="etude.adresseparent"  variant="outlined"></v-text-field>
                      <v-text-field label="Telephone des Parents :" v-model="etude.telparent"  variant="outlined"></v-text-field>
                      <v-text-field label="Diplome universitaire :" v-model="etude.diplomeuniv"  variant="outlined"></v-text-field>
                      <v-text-field label="Date obtention du diplome :" v-model="etude.dateobtention"  variant="outlined"></v-text-field>
                      <v-text-field label="delivre de CIN :" v-model="etude.delivre_cin"  variant="outlined"></v-text-field>
                      <v-text-field label="Code redoublement :" v-model="etude.code_red"  variant="outlined"></v-text-field>
                      <v-text-field label="Niveau :" v-model="etude.niveau"  variant="outlined"></v-text-field>
                      <v-text-field label="Parcours :" v-model="etude.parcour"  variant="outlined"></v-text-field>
                      <v-text-field label="Mode :" v-model="etude.classe"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-10">
                      <v-text-field style="width: 250px;"  label="Télephone de l'etudiant :" v-model="etude.tel"  variant="outlined"></v-text-field>
                      <v-text-field label="Email :" v-model="etude.email"  variant="outlined"></v-text-field>
                      <v-text-field label="N° du Bacc :" v-model="etude.num_bac"  variant="outlined"></v-text-field>
                      <v-text-field label="Serie du Bacc :" v-model="etude.bac"  variant="outlined"></v-text-field>
                      <v-text-field label="Centre du bac :" v-model="etude.centre"  variant="outlined"></v-text-field>
                      <v-text-field label="Mention du bac  :" v-model="etude.mention"  variant="underlined"></v-text-field>
                      <v-text-field label="Annee d'Otention du bacc :" v-model="etude.anneeobtention"  variant="outlined"></v-text-field>
                      <v-text-field label="Distric  :" v-model="etude.districbac"  variant="outlined"></v-text-field>
                      <v-text-field label="Nom du pére" v-model="etude.nompere"  variant="outlined"></v-text-field>
                      <v-text-field label="Profession du pére :" v-model="etude.professionpere"  variant="outlined"></v-text-field>
                      <v-text-field style="width: 250px;" label="Nom  de Mére :" v-model="etude.nommere"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-3 w-max">
                      <v-text-field style="width: 250px;"  label="Numero des etudiant :" v-model="etude.num_etudiant"  variant="outlined"></v-text-field>
                      <v-text-field label="Nom :" v-model="etude.nom"  variant="outlined"></v-text-field>
                      <v-text-field label="Prenoms :" v-model="etude.prenom"  variant="outlined"></v-text-field>
                      <v-text-field label="Sexe :" v-model="etude.sexe"  variant="outlined"></v-text-field>
                      <v-text-field label="Date de naissance :" v-model="etude.datenaiss"  variant="outlined"></v-text-field>
                      <v-text-field label="Lieu de naissance:" v-model="etude.lieunaiss"  variant="outlined"></v-text-field>
                      <v-text-field label="Distric :" v-model="etude.distric"  variant="outlined"></v-text-field>
                      <v-text-field label="Situation familialle :" v-model="etude.situationfamille"  variant="outlined"></v-text-field>
                      <v-text-field label="CIN ou Passeport:" v-model="etude.cin"  variant="outlined"></v-text-field>
                      <v-text-field label="Adresse de l'etudiant :" v-model="etude.adresse"  variant="outlined"></v-text-field>
                      <v-text-field label="Profession de l'etudiant :" v-model="etude.professionetudiant"  variant="outlined"></v-text-field>
                  </div>
                </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary bg-gray-500 hover:!bg-red-600" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-secondary bg-blue-400 hover:!bg-blue-600" style="color: white;" @click="modificationEtudiant()">Modifie</button>
      </div>
    </div>
  </div>
</div>
            <!--Modal supresion etudiant-->
<div class="modal fade" id="suppression" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header bg-green-500 text-white font-blod text-1xl ">
        <h5 class="modal-title container " id="exampleModalLabel">Suppression d'etudiant </h5>
        <button type="button" class="btn-close bg-gray-600 hover:!bg-red-500 text-white" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg text-white "></i></button>
      </div>
      <div class="modal-body">
        <h5>Voullez-vous supprimer ?</h5>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary bg-gray-600 text-white" data-bs-dismiss="modal">Femer</button>
        <button type="button" class="btn btn-danger bg-red-500 text-white" @click="deleteEtudiant(etude.reference)">Supprimer</button>
      </div>
    </div>
  </div>
</div>

  </div>
</template> 
<style>
    article{
      background-color: #efefef;
      position: absolute;
      top: 12px;
      top: 36px;
      border-radius: 1rem;
      padding: 1rem 2rem;
      box-shadow: 0px 3px rgba(0, 0, 0, 0.16);
  }
  #rechercher{
    max-width: 14em;
    width: 354px;
    margin-top: 223px;

  }
  .animation{
    font-size: 2em;
    animation: appear 2.5s forwards;
    opacity: 0;
  }
  @keyframes appear{
    to{
      opacity: 1;
      animation-duration: inherit;
      transition: 5s;
    }
  }
  .animation span{
    display: inline-block;
    transform-origin: bottom;
    animation: pop 3.3s alternate;
    transform: matrix(20%);
    transform: translateX(09%);
  }
  @keyframes pop {
    to{
      transform: translateY(04%);
      transition-delay: calc(06hv-14px);
      animation-timing-function: 10s;
    }
  }
  .anime{
    display: inline-block;
    transform: translateX(03%);
    animation: slider 2.5s forwards;
  }
  @keyframes slider{
    to{
      transform: translateX(24%);
      direction: rtl;
      transition-delay: calc(07hv-25px);
      transition: 5s;
    }
  }

</style>
<script >
import axios from 'axios'
  export default{
    props:{
            dataOpenSideBar:Boolean,
            clickHambuger:Function
        },
      data(){
          return{
             message:'',
              num_etudiant:'',
              num12:[],
              items:['homme','femme'],
              etudiants:[],
              donnee:{
                niveau:'L1',
              },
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
                me:'',
                etude:{
                    reference:'',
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
                    classe:''
              }
          }
      },
      mounted(){
          this.message='';
          console.log('i am ee');
          this.selecetudiant();
      },
      methods:{
        /*Methodes ajout etudiant */
        openModal(){
          
        },
       
        envoyer(){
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

                };
            axios.post('http://localhost:3000/etudes', donnees).
            then(response =>{
                console.log('Donnee bien insert ',response);
                this.selecetudiant();
                this.num_etudiant='' , this.nom='', this.prenom ='',this.datenaiss='' ,this.anneeobtention ='',this.dateobtention='',
                this.message="Etudiant Bien inset";
                window.alert('Etudiant bien ajouter');
               
            }).
            catch(error =>{
                console.error('Erreur d\'insertion',error);
            });
          },
          /*Methodes  modification des etudiant */
          async getEtudiant(me) {
        await axios.get(`http://127.0.0.1:3000/etudes/${me}/edit`).then(res=>{
        console.log(res.data);
       
        this.etude = res.data;
        this.num12 = this.etude.num_etudiant;
         }).catch(function(error){
         console.error('error',error);
        })
     },
     async getEtudiantsup(me1) {
        await axios.get(`http://127.0.0.1:3000/etudes/${me1}/edit`).then(res=>{
        console.log(res.data);
       
        this.etude = res.data;
        this.num12 = this.etude.reference;
         }).catch(function(error){
         console.error('error',error);
        })
     },
      async modificationEtudiant(){
                  await axios.put(`http://127.0.0.1:3000/etudes/${this.num12}/edit`,this.etude)
                    .then(res=>{
                        console.log(res.data);
                        window.alert('Mis à jours succéss !!');
                        this.selecetudiant();
                    })
                    .catch(function(error){
                      console.error('Erruer de modification',error);
                      window.alert('Erreur de modification !!');
                    })
                },
        /*Methodes affichage de donnees Sur table */
         async selecetudiant(){
             const response=await axios.get('http://localhost:3000/etudes');
             this.etudiants =response.data;
          },
          async recherche() {
            if(this.num_etudiant.length > 0){
          await axios.get(`http://127.0.0.1:3000/etudes/${this.num_etudiant}/rech`).then(res=>{
            console.log(res.data);
            this.etudiants =res.data;
          }).catch(function(error){
           console.error('error',error);
        })
      }
       else{
        this.selecetudiant();
      }  
    },
    deleteEtudiant(num){
            console.log(num);
            try{
              axios.delete(`http://localhost:3000/etudes/${num}`);
              this.selecetudiant();
            }catch(error){
              console.error('Erreur des suppression , voici cette erreur :',error);
              window.alert('Erreur des suppression d\'etudiant');
            }
          }
      }
  }
  
</script>