<template>
  <!-- Tableau des etudiant   : Justast affichachege-->
  <div>
      <!--Icons etudiant  -->
    <div class="h-[100px] "> 
      <v-text-field class="bg-white h-[44px] rounded" density="compact" placeholder="Rechercher par numéro étudiant(e)" v-model="num_etudiant" @keyup="recherche()" style="position: fixed;z-index: 4; width: 25%; margin-left: 68%; margin-top: -07%; " variant="outlined" append-inner-icon="mdi-magnify"></v-text-field>
      <p class=" rounded-lg text-2xl text-blue-800 titre" style="margin-left: 50%; margin-top: -2%; font-family:Cambria, Cochin, Georgia, Times, 'Times New Roman', serif; text-shadow: -1px 0 black , 0 1px teal, 0 -1px #42455a;">Etudiant &nbsp; <span class="text-green-400"> {{ a }} </span>&nbsp; {{ b }} &nbsp; {{ d }}&nbsp; {{c}} <br></p>  
      <div class="bg-gray-200 text-green-900" style="margin-left: 25%; margin-top: -3%; width: 10%; height: 100px ; text-align: center; border: 0px solid hsl(148, 11%, 77%); border-radius: 8%; box-shadow: 4px 5px 8px gray;">
        <span style="margin-top: 25%;" v-for="(eff, index) in this.totalEffectif" :key="index"> Effectif des etudiant <br><span style="font-size: 28px; text-shadow: 3px 1px 2px rgb(215, 224, 241);">
          <small class="text-indigo-600"> {{ eff.effectif }}</small> &nbsp;&nbsp;<v-icon class="text-green-400 text-1xl" icon="mdi-account-multiple"></v-icon>
        </span> </span>
      </div>
    </div>
      <div class=" bg-gray-300 p-2   h-[560px] border-solid border-2 border-gray-300 rounded  " style="margin-left:25%; width:75%;margin-top:1%;">
        <select style="position: absolute;z-index: 0;" v-model="annee_univ" class="form-select w-[250px]" aria-label="Default select example">
                        <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
                      </select>
      <div style=" height: 19%;margin-top: 8%;">
      </div>
                 
      
      <!-- *******************fin de recherche ****************** -->
      <button type="button" class="btn bg-indigo-500 hover:!bg-green-600 text-3xl " @click="trie_parannee()" style="margin-left:22%;width:8%; font-size:18px; margin-top: -30.5%;" >Lister 
</button>  
    <button type="button" class="btn bg-gray-100 hover:!bg-green-400 text-3xl  " style="margin-left: 83%;width:7%; font-size:15px; margin-top: -34%;" @click="modal_excel=true" ><v-icon icon="mdi-microsoft-excel" class="text-green-500 text-4xl hover:!text-white"></v-icon> 
    </button>
    <button type="button" class="btn bg-gray-100 hover:!bg-indigo-300 text-3xl  " style="margin-left: 73.6%;width:7%; font-size:15px; margin-top: -37.9%; display:none;" @click="modal_pdf=true" ><v-icon icon="mdi-file-pdf" class="text-red-500 text-4xl hover:!text-red-700"></v-icon> 
      </button>
    <v-row>
      <v-btn class=" bg-indigo-600 text-white hover:!bg-teal-700" @click="inscrit=true" height="10%" style="margin-left: 91%; margin-top:-018.4%;" >
        <v-icon icon="mdi-account-plus" class="text-5xl">

        </v-icon>
        
      </v-btn>
      <v-dialog
        v-model="inscrit"
        width="100%"
      >
        <v-card width="85%" height="150%" style="margin-left:8%;margin-top: 0%;">
          <v-card-title class="bg-teal-700 text-white" >
           <span style="margin-left:32%;">Inscrition des etudiants {{ a }} {{ b }} {{ d }}</span> 
          </v-card-title>
          <v-icon style="margin-left:96.5%; margin-top: -3%; width: 3%; height: 5.5%;" @click="inscrit = false" class="text-white  hover:!bg-red-500 text-2xl text-teal-200" icon=" mdi-window-close"></v-icon>
          <v-card-text>
          </v-card-text>
          <v-card-text style="margin-top: 1%;">
            <div class="suivant-prev inline-flex flex-row space-x-24 space-x text-gray-900 " style="width: 100%; margin-left: 2%;margin-top: -2%;">
                    <div class="flex-10">
                        <v-text-field density="compact" label="Numero des etudiant :" v-model="num_etudiant"  variant="outlined" style="width: 250px;"></v-text-field>
                        <v-text-field density="compact" label="Nom :" v-model="nom"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Prenoms :" v-model="prenom"  variant="outlined"></v-text-field>
                        <v-combobox density="compact" label="Sexe :" v-model="sexe"  variant="outlined" :items="items"></v-combobox>
                        <v-text-field density="compact" type="date" label="Date de naissance :" v-model="datenaiss"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Lieu de naissance:" v-model="lieunaiss"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Distric :"  v-model="distric"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Situation familialle :" v-model="situationfamille"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Nationalité :" v-model="nation"  variant="outlined"></v-text-field>
                    </div>
                    <div class="flex-10 ">
                        <v-text-field density="compact" label="CIN ou Passeport:"  v-model="cin"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Adresse de l'etudiant :" v-model="adresse"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Profession de l'etudiant :" v-model="professionetudiant"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Télephone de l'etudiant :" v-model="tel" :rules="[rules.required, rules.counter]" counter maxlength="13" variant="outlined" style="width: 250px;"></v-text-field>
                        <v-text-field density="compact" type="email" label="Email :" :rules="[rules.required, rules.email]" v-model="email"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="N° du Bacc :" v-model="num_bac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Serie du Bacc :" v-model="bac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Centre du bac :" v-model="centre"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Mention du bac  :" v-model="mention"  variant="outlined"></v-text-field>
                    </div>
                    <div class="flex-3">
                        <v-text-field density="compact" type="date" label="Annee d'Otention du bacc :" v-model="anneeobtention"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Distric fait du bacc  :" v-model="districbac"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Nom du pére" v-model="nompere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Profession du pére :" v-model="professionpere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Nom  de Mére :" v-model="nommere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" style="width: 250px;" label="Profession de mére :" v-model="professionmere"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Adresse des Parents :" v-model="adresseparent"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Telephone des Parents :" v-model="telparent"  variant="outlined"></v-text-field>
                        <label for="parcours">Année Universitaire :</label>
                        <select  v-model="annee_univ" class="form-select" aria-label="Default select example">
                          <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
                        </select>
                    </div>
                    <div class="flex-3">
                        <v-text-field density="compact" label="Diplome universitaire :" v-model="diplomeuniv"  style="width: 250px;" variant="outlined"></v-text-field>
                        <v-text-field density="compact" type="date" label="Date obtention du diplome :" v-model="dateobtention"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="delivre de CIN :" v-model="delivre_cin"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" label="Code redoublement :" v-model="code_red"  variant="outlined"></v-text-field>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" v-if="this.a=='L1'" :items="nivL1"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" v-if="this.a=='L2'" :items="nivL2"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" v-if="this.a=='L3'" :items="nivL3"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" v-if="this.a=='M1'" :items="nivM1"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Niveau :" v-model="niveau" v-if="this.a=='M2'" :items="nivM2"  variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Parcours :" v-model="parcour" v-if="this.b=='Droit'" :items="itDroit" variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Parcours :" v-model="parcour" v-if="this.b=='Eco-ge'" :items="itEcoge" variant="outlined"></v-combobox>
                        <v-combobox density="compact" label="Parcours :" v-model="parcour" v-if="this.b=='Sience-sociale'" :items="itsience" variant="outlined"></v-combobox>
                        <label for="parcours">Choix de parcours :</label>
                        <select   v-if="this.a=='L1' || this.a=='L2' && this.b!='Sience-sociale' "  v-model="choix_parc" class="form-select" aria-label="Default select example">
                          <option>Tronc-commun</option>
                        </select>
                        <select  v-if="this.a!='L1' && this.a!='L2'"  v-model="choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Droit' && this.a !='L1' && this.a!='L2' "> {{ parcours.droit }}</span><span v-if="this.b=='Eco-ge' && this.a!='L1'&& this.a !='L2'">{{ parcours.eco_ge }}</span><span v-if="this.b=='Sience-sociale'&& this.a!='L1'">{{ parcours.sience_sociale }}</span>  </option>
                        </select>
                        <select  v-if="this.a=='L2' && this.b=='Sience-sociale' "  v-model="choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Sience-sociale'">{{ parcours.sience_sociale }}</span>  </option>
                        </select><br>
                        <v-combobox density="compact" label="Mode :" v-model="classe" :items="items3"  variant="outlined"></v-combobox>
                    </div>
                  </div>
          </v-card-text>
          <v-card-actions style="margin-left: 85%; width: 24%; margin-top: -1.6%;">
            <v-btn 
                class="bg-indigo-600 text-white"
                variant="text"
                @click=" envoyer() "
              >
                Enregistrer
              </v-btn>
          </v-card-actions>
          <v-card-actions>
            <v-btn
              class="bg-gray-400 text-white"
              variant="text"
              style="margin-left:77%; margin-top:-7.5%;"
              @click="inscrit = false"
            >
              Annuler
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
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
            <v-combobox density="compact" label="Tranche:" v-model="droit.tranche" :items="item_tranche1"  variant="outlined"></v-combobox>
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
    </v-row>
    
<button type="button" class="btn bg-gray-400 hover:!bg-green-600 " style="margin-left: 33%;width:5%; font-size:15px; margin-top: -34.4%;"  @click="actualisation()" >
<span class="mdi mdi-refresh text-3xl"></span>
</button>
    <div  class="  items-center h-[850px]  " style="margin-top: -15%; margin-left: 0%; max-width: 100%; ">
      <v-table
  fixed-header
  height="400px"
  class="rounded"
>
  <thead>
      <tr style=" color: aliceblue;">
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Matricile</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Nom</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Prénom </th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Date de naissance</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Lieu de Naissance</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Niveau</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Pacours</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Mode</th>
          <th class="text-left" style="background-color: rgb(76, 79, 81); color: aliceblue;">Année universite</th>
          <th class="text-left " colspan="3" style="background-color: rgb(76, 79, 81); margin-left: 35%; color: aliceblue;">Action</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="(etude, index) in this.etudiants" :key="index">
                        <td style="width: 8%;">{{ etude.num_etudiant }}</td>
                        <td style="width: 8%;">{{ etude.nom }}</td>
                        <td style="width: 8%;">{{ etude.prenom }}</td>     
                        <td style="width: 12%;">{{ etude.datenaiss }}</td> 
                        <td>{{ etude.lieunaiss }}</td> 
                        <td>{{ etude.niveau }}</td> 
                        <td>{{ etude.parcour }}</td>  
                        <td>{{ etude.classe }}</td>  
                        <td>{{ etude.annee_univ }}</td>  
                        <td>                         <v-row
    justify="center"
  >
    <v-btn
      class="ma-2 bg-indigo-400 text-white hover:!bg-teal-400 hover:!h-[42px]"
      @click="dialog=true && getEtudiantsup(etude.reference)"
    >
      <v-icon icon="mdi-information" class="text-3xl">

      </v-icon>
      
    </v-btn>
    <v-dialog
      v-model="dialog"
      width="100%"
     height="100%"
    >
      <v-card width="85%" height="88%" style="margin-left:8%;margin-top: 3%;">
        <v-card-title class="bg-teal-700 text-white" >
          
         <span style="margin-left:25%;">Informations d'étudiant {{ a }} {{ b }} {{ d }} </span> 
        </v-card-title>
        <v-icon style="margin-left:96.2%; margin-top: -3.5%; width: 4%; height: 7%;" @click="dialog = false" class="text-white  hover:!bg-red-500 text-3xl text-teal-200" icon=" mdi-window-close"></v-icon>
        <v-card-text>
        </v-card-text>
        <v-card-text>

          <div class=" grid grid-cols-2 divide-x divide-white bg-white" style="padding: -5%; margin-top:-4%; margin-left: 9%;">
          <div>
            <h5><span class="text-gray-800  fond-blod"> Nom :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.nom }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Prénom :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.prenom }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Date de naissance :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.datenaiss }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Niveau :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ etude1.niveau }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Parcour :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod">{{ etude1.parcour }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Lieu de naissance :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod">{{ etude1.lieunaiss }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Adresse de l'étudiant  :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ etude1.adresse }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Télephone :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.tel }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> E-mail :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ etude1.email }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Profession de l'étudiant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.professionetudiant }} </span>  </h5>
          </div>
          <div>
            <h5><span class="text-gray-800  fond-blod"> Nom du Pére  :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod">{{ etude1.nompere }}  </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Profession du Pére :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod">{{ etude1.professionpere }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Nom de Mére :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.nommere }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Profession de Mére :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod">{{ etude1.professionmere }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Télephone et Adresse Parent :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod">{{ etude1.telparent }} <span style="color:#42455a;">et</span> {{ etude.adresseparent }}</span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Numero d' inscription bacc :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.num_bac }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Serie du bacc :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.bac }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Diplôme obtenue de l'étudiant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ etude1.diplomeuniv }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Adresse de l'étudiant  :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod">{{ etude1.adresse }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> CIN ou Passeport de l'étudiant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod">{{ etude1.cin }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Genre :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ etude1.sexe }} </span>  </h5>
          </div>
        </div>
        </v-card-text>
        <v-card-actions >
          <v-btn
            class="bg-gray-400 text-white hover:!bg-red-500 hover:!h-[120%]"
            variant="text"
            style="margin-left:90%; margin-top:-7.5%;"
            @click="dialog = false"
          >
            Annuler
          </v-btn>
        </v-card-actions>
        <v-card-actions >
          <v-btn
            class="bg-indigo-600 text-white hover:!bg-green-500 hover:!h-[120%]"
            variant="text"
            style="margin-left:5%; margin-top: -15%;"
            @click=" affichage_droit(etude1.reference)"
          >
            Voir droit 
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row></td>                                            
  <td>
  <v-row
    justify="center"
  >
    <v-btn
      class="ma-2 bg-indigo-600 text-white hover:!bg-teal-700 hover:!h-[42px]"
      @click="dialog1=true && getEtudiantsup(etude.reference)"
    >
      <v-icon icon="mdi-pencil" class="text-3xl">

      </v-icon>
      
    </v-btn>
    <v-dialog
      v-model="dialog1"
      width="100%"
    >
      <v-card width="85%" height="150%" style="margin-left:8%;margin-top: 0%;">
        <v-card-title class="bg-teal-700 text-white" >
         <span style="margin-left:32%;">Modification des etudiants {{ a }} {{ b }} {{ d }}</span> 
        </v-card-title>
        <v-icon style="margin-left:96.5%; margin-top: -3%; width: 3%; height: 5.5%;" @click="dialog1 = false" class="text-white  hover:!bg-red-500 text-2xl text-teal-200" icon=" mdi-window-close"></v-icon>
        <v-card-text>
        </v-card-text>
        <v-card-text style="margin-top: 1%;">
          <div class="inline-flex flex-row space-x-24 space-x " style="width:100%;margin-top:-2%; margin-left: 2%;">
                 <div class="flex-10 ">
                    <v-text-field density="compact" style="width: 250px;"  label="Numero des etudiant :" v-model="etude1.num_etudiant"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nom :" v-model="etude1.nom"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Prenoms :" v-model="etude1.prenom"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Sexe :" v-model="etude1.sexe"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Date de naissance :" v-model="etude1.datenaiss"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Lieu de naissance:" v-model="etude1.lieunaiss"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Distric :" v-model="etude1.distric"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Situation familialle :" v-model="etude1.situationfamille"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nationalité :" v-model="etude1.nation"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-10 ">
                      <v-text-field density="compact"  style="width: 250px;" label="CIN ou Passeport:" v-model="etude1.cin"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Adresse de l'etudiant :" v-model="etude1.adresse"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Profession de l'etudiant :" v-model="etude1.professionetudiant"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" style="width: 250px;"  label="Télephone de l'etudiant :" v-model="etude1.tel" :rules="[rules.required, rules.counter]" counter maxlength="13" variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Email :" v-model="etude1.email" :rules="[rules.required, rules.email]" variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="N° du Bacc :" v-model="etude1.num_bac"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Serie du Bacc :" v-model="etude1.bac"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Centre du bac :" v-model="etude1.centre"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Mention du bac  :" v-model="etude1.mention"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-3">
                    <v-text-field density="compact" label="Annee d'Otention du bacc :" v-model="etude1.anneeobtention"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" label="Distric fait du bacc  :" v-model="etude1.districbac"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" label="Nom du pére" v-model="etude1.nompere"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" label="Profession du pére :" v-model="etude1.professionpere"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" label="Nom  de Mére :" v-model="etude1.nommere"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" style="width: 250px;" label="Profession de mére :" v-model="etude1.professionmere"  variant="outlined"></v-text-field>
                    <v-text-field density="compact" label="Adresse des Parents :" v-model="etude1.adresseparent"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Telephone des Parents :" v-model="etude1.telparent"  variant="outlined"></v-text-field>
                      <label for="parcours">Année Universitaire :</label>
                        <select  v-model="etude1.annee_univ" class="form-select" aria-label="Default select example">
                          <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
                        </select>
                  </div>
                  <div class="flex-3">
                      <v-text-field density="compact" style="width: 250px;" label="Diplome universitaire :" v-model="etude1.diplomeuniv"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Date obtention du diplome :"  v-model="etude1.dateobtention"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="delivre de CIN :" v-model="etude1.delivre_cin"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Code redoublement :" v-model="etude1.code_red"  variant="outlined"></v-text-field>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau" :items="items2"  variant="outlined"></v-combobox>
                      <v-text-field density="compact" label="Formation :" v-model="etude1.classe"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Parcours :" v-model="etude1.parcour"  variant="outlined"></v-text-field>
                      <label for="parcours">Choix de parcours :</label>
                        <select   v-if="this.a=='L1'  && this.b!='Sience-sociale' "  v-model="etude1.choix_parc" class="form-select" aria-label="Default select example">
                          <option>Tronc-commun</option>
                        </select>
                        <select  v-if="this.a!='L1'"  v-model="etude1.choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Droit' && this.a !='L1' "> {{ parcours.droit }}</span><span v-if="this.b=='Eco-ge' && this.a!='L1'">{{ parcours.eco_ge }}</span><span v-if="this.b=='Sience-sociale'&& this.a!='L1'">{{ parcours.sience_sociale }}</span>  </option>
                        </select>
                        <select  v-if="this.a=='L2' && this.b=='Sience-sociale' "  v-model="etude1.choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Sience-sociale'">{{ parcours.sience_sociale }}</span>  </option>
                        </select>
                  </div>
                </div>
        </v-card-text>
        <v-card-actions style="margin-left: 85%; width: 24%;">
          <v-btn 
              class="bg-indigo-600 text-white"
              variant="text"
              @click="modificationEtudiant(etude1.reference)"
            >
              modifier
            </v-btn>
        </v-card-actions>
        <v-card-actions>
          <v-btn
            class="bg-gray-400 text-white"
            variant="text"
            style="margin-left:77%; margin-top:-7.5%;"
            @click="dialog1 = false"
          >
            Annuler
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row></td>
  <td>
  <v-row
    justify="center"
  >
    <v-btn
      class="ma-2 bg-green-600 text-white hover:!bg-teal-700 hover:!h-[42px]"
      @click="dialog3=true && getEtudiantsup(etude.reference)"
    >
      <v-icon icon=" mdi-swap-horizontal-bold" class="text-3xl">

      </v-icon>
      
    </v-btn>
    <v-dialog
      v-model="dialog3"
      width="100%"
    >
      <v-card width="85%" height="150%" style="margin-left:8%;margin-top: 0%;">
        <v-card-title class="bg-teal-700 text-white" >
         <span style="margin-left:32%;">Reinscription des etudiants  {{ b }} {{ d }}</span> 
        </v-card-title>
        <v-icon style="margin-left:96.5%; margin-top: -3%; width: 3%; height: 5.5%;" @click="dialog3 = false" class="text-white  hover:!bg-red-500 text-2xl text-teal-200" icon=" mdi-window-close"></v-icon>
        <v-card-text>
        </v-card-text>
        <v-card-text style="margin-top: 1%;">
          <div class="inline-flex flex-row space-x-24 space-x " style="width:100%;margin-top:-2%; margin-left: 2%;">
                <div class="flex-10 ">
                    <v-text-field density="compact" style="width: 250px;"  label="Numero des etudiant :" v-model="etude1.num_etudiant"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nom :" v-model="etude1.nom"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Prenoms :" v-model="etude1.prenom"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Sexe :" v-model="etude1.sexe"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Date de naissance :" v-model="etude1.datenaiss"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Lieu de naissance:" v-model="etude1.lieunaiss"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Distric :" v-model="etude1.distric"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Situation familialle :" v-model="etude1.situationfamille"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nationalité :" v-model="etude1.nation"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-10 ">
                      <v-text-field density="compact"  style="width: 250px;" label="CIN ou Passeport:" v-model="etude1.cin"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Adresse de l'etudiant :" v-model="etude1.adresse"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Profession de l'etudiant :" v-model="etude1.professionetudiant"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" style="width: 250px;"  label="Télephone de l'étudiant :" v-model="etude1.tel" :rules="[rules.required, rules.counter]" counter maxlength="13" variant="outlined"></v-text-field>
                      <v-text-field density="compact" v-model="etude1.email" :rules="[rules.required, rules.email]" label="E-mail" variant="outlined" ></v-text-field>
                      <v-text-field density="compact" label="N° du Bacc :" v-model="etude1.num_bac"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Serie du Bacc :" v-model="etude1.bac"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Centre du bac :" v-model="etude1.centre"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Mention du bac  :" v-model="etude1.mention"  variant="outlined"></v-text-field>
                  </div>
                  <div class="flex-3">
                      <v-text-field density="compact" label="Annee d'Otention du bacc :" v-model="etude1.anneeobtention"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Distric fait du bacc  :" v-model="etude1.districbac"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" style="width: 250px;" label="Profession de mére :" v-model="etude1.professionmere"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Adresse des Parents :" v-model="etude1.adresseparent"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nom du pére" v-model="etude1.nompere"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Profession du pére :" v-model="etude1.professionpere"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Nom  de Mére :" v-model="etude1.nommere"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Telephone des Parents :" v-model="etude1.telparent"  variant="outlined"></v-text-field>
                      <label for="parcours">Année Universitaire :</label>
                        <select  v-model="etude1.annee_univ" class="form-select" aria-label="Default select example">
                          <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
                        </select>
                  </div>
                  <div class="flex-3">
                      <v-text-field density="compact" style="width: 250px;"  label="Diplome universitaire :" v-model="etude1.diplomeuniv"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Date obtention du diplome :"  v-model="etude1.dateobtention"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="delivre de CIN :" v-model="etude1.delivre_cin"  variant="outlined"></v-text-field>
                      <v-text-field density="compact" label="Code redoublement :" v-model="etude1.code_red"  variant="outlined"></v-text-field>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau" v-if="this.a=='L1'" :items="itL1" variant="outlined"></v-combobox>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau"  v-if="this.a=='L2'" :items="itL2" variant="outlined"></v-combobox>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau"  v-if="this.a=='L3'" :items="itL3" variant="outlined"></v-combobox>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau"  v-if="this.a=='M1'" :items="itM1" variant="outlined"></v-combobox>
                      <v-combobox density="compact" label="Niveau :" v-model="etude1.niveau"  v-if="this.a=='M2'" :items="itM2" variant="outlined"></v-combobox>
                      <v-text-field density="compact" label="Parcours :" v-model="etude1.parcour"  variant="outlined"></v-text-field>
                      <v-combobox density="compact" label="Formation :" v-model="etude1.classe" :items="items4" variant="outlined"></v-combobox>
                      <label for="parcours">Choix de parcours :</label>
                        <select   v-if="this.a=='L1'  && this.b!='Sience-sociale' "  v-model="etude1.choix_parc" class="form-select" aria-label="Default select example">
                          <option>Tronc-commun</option>
                        </select>
                        <select  v-if="this.a!='L1'"  v-model="etude1.choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Droit' && this.a !='L1' "> {{ parcours.droit }}</span><span v-if="this.b=='Eco-ge' && this.a!='L1'">{{ parcours.eco_ge }}</span><span v-if="this.b=='Sience-sociale'&& this.a!='L1'">{{ parcours.sience_sociale }}</span>  </option>
                        </select>
                        <select  v-if="this.a=='L2' && this.b=='Sience-sociale' "  v-model="etude1.choix_parc"  class="form-select" aria-label="Default select example">
                          <option v-for="(parcours, index) in this.parcours12" :key="index"><span v-if="this.b=='Sience-sociale'">{{ parcours.sience_sociale }}</span>  </option>
                        </select>
                  </div>
             
                </div>
        </v-card-text>
        <v-card-actions style="margin-left: 85%; width: 24%;">
          <v-btn 
              class="bg-indigo-600 text-white"
              variant="text"
              @click="reinscrit()"
            >
            Ajouter
            </v-btn>
        </v-card-actions>
        <v-card-actions>
          <v-btn
            class="bg-gray-400 text-white"
            variant="text"
            style="margin-left:77%; margin-top:-7.5%;"
            @click="dialog3 = false"
          >
            Annuler
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row></td>
                    </tr>
  </tbody>
</v-table>

<v-row
    justify="center"
  >
    <v-dialog
      v-model="liste_droit"
      width="100%"
     height="100%"
    >
      <v-card width="85%" height="88%" style="margin-left:8%;margin-top: 3%;">
        <v-card-title class="bg-teal-700 text-white" >
          
         <span style="margin-left:25%;">Liste droit d'étudiant {{ a }} {{ b }} {{ d }}</span> 
        </v-card-title>
       <v-icon style="margin-left:96.2%; margin-top: -3.5%; width: 4%; height: 7%;" @click="liste_droit = false " class="text-white  hover:!bg-red-500 text-3xl text-teal-200" icon=" mdi-window-close"></v-icon>
        <v-card-text style="margin-left: 4%;">
          Matricule : <span class="text-teal-400 fond-blod">{{ etude1.num_etudiant }}</span> &nbsp;&nbsp;  Prenom : <span class="text-teal-400 fond-blod">{{ etude1.nom }}</span>  &nbsp;&nbsp;  Prenom  : <span class="text-teal-400 fond-blod">{{ etude1.prenom }}</span> &nbsp;&nbsp;   Parcours : <span class="text-teal-400 fond-blod">{{ etude1.parcour }} {{ etude1.choix_parc }}</span>
        </v-card-text>
        <v-card-text>

          <div class=" grid grid-cols-3 divide-x divide-white bg-white" style="padding: 2%; margin-top:-2%; margin-left: 9%;">
          <div>
            <span class="text-gray-800  fond-blod text-green-800" style="margin-left: 8%; text-decoration: underline;">Premier Tranche</span><br><br>
            <h5><span class="text-gray-800  fond-blod"> Numero Bordereau :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche2.bordereau }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Montant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche2.montant }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Tranche :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche2.tranche }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Payement :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche2.payement }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Date de payement :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ droit_affiche2.date_payement }} </span>  </h5><br>
          </div>
          <div>
            <span class="text-gray-800  fond-blod text-green-800" style="margin-left: 8%;  text-decoration: underline;">Deuxiéme Tranche</span><br><br>
            <h5><span class="text-gray-800  fond-blod"> Numero Bordereau :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche1.bordereau }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Montant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche1.montant }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Tranche :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche1.tranche }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Payement :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche1.payement }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Date de payement :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ droit_affiche1.date_payement }} </span>  </h5><br>
          </div>
          <div>
            <span class="text-gray-800  fond-blod text-green-800" style="margin-left: 8%;  text-decoration: underline;">Troisiéme Tranche</span><br><br>
            <h5><span class="text-gray-800  fond-blod"> Numero Bordereau :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche.bordereau }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Montant :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche.montant }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Tranche :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche.tranche }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Payement :</span> &nbsp;&nbsp;<span class="text-teal-400 fond-blod" >{{ droit_affiche.payement }} </span>  </h5><br>
            <h5><span class="text-gray-800  fond-blod"> Date de payement :</span>&nbsp;&nbsp; <span class="text-teal-400 fond-blod" >{{ droit_affiche.date_payement }} </span>  </h5><br>
          </div>
        </div>
        </v-card-text>
        <v-card-actions >
          <v-btn
            class="bg-indigo-600 text-white hover:!bg-green-500 hover:!h-[120%]"
            variant="text"
            style="margin-left:5%; margin-top: -2%;"
            @click="dialog_droit = true "
          >
            Ajout tranche
          </v-btn>
        </v-card-actions>
        <v-card-actions >
          <v-btn
            class="bg-indigo-600 text-white text-3xl hover:!bg-green-400 hover:!h-[120%]"
            variant="text"
            style="margin-left:75%; margin-top: -9.5%;"
            @click="sortiepdf() "
          >
          <span style="font-size:14px;">1ére tranche</span>&nbsp;<v-icon icon="mdi-arrow-right" style="font-size: 15px;"></v-icon> <v-icon icon="mdi-file-pdf" class="text-red-500"></v-icon>
          </v-btn>
        </v-card-actions>
        <v-card-actions >
          <v-btn
            class="bg-indigo-600 text-white text-3xl hover:!bg-green-400 hover:!h-[120%]"
            variant="text"
            style="margin-left:75%; margin-top: -7.5%;"
            @click="sortiepdf1() "
          >
          <span style="font-size:14px;">2éme tranche</span>&nbsp;<v-icon icon="mdi-arrow-right" style="font-size: 15px;"></v-icon> <v-icon icon="mdi-file-pdf" class="text-red-500"></v-icon>
          </v-btn>
        </v-card-actions>
        <v-card-actions >
          <v-btn
            class="bg-indigo-600 text-white text-3xl hover:!bg-green-400 hover:!h-[120%]"
            variant="text"
            style="margin-left:75%; margin-top: -5.5%;"
            @click="sortiepdf2() "
          >
          <span style="font-size:14px;">3éme tranche</span>&nbsp;<v-icon icon="mdi-arrow-right" style="font-size: 15px;"></v-icon> <v-icon icon="mdi-file-pdf" class="text-red-500"></v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>

  <v-dialog
      v-model="dialog_droit"
      width="100%"
    >
      <v-card width="65%" height="150%" style="margin-left:18%;margin-top: 0%;">
        <v-card-title class="bg-teal-700 text-white" >
         <span style="margin-left:32%;">Ajouts droit des etudiants {{ a }} {{ b }} {{ d }}</span> 
        </v-card-title>
        <v-card-text>
        </v-card-text>
        <v-card-text style="margin-top: 0%;">
            <v-text-field density="compact" label="Numero Bordereau:" v-model="droit1.num_bordereau"  variant="outlined"></v-text-field>
            <v-text-field density="compact" label="Montant :"  v-model="droit1.montant" variant="outlined"></v-text-field>
            <v-text-field density="compact" label="Reference Etudiant :" v-model="droit1.reference"   variant="outlined" style="display: none;"></v-text-field>
            <v-text-field density="compact" label="Payement :" v-model="droit1.payement"  variant="outlined"></v-text-field>
            <v-combobox density="compact" label="Tranche:" v-model="droit1.tranche" :items="item_tranche2"  variant="outlined"></v-combobox>
                    <v-text-field density="compact" label="Dates de payement:" type="date" v-model="droit1.date"  variant="outlined"></v-text-field>
        </v-card-text>
        <v-card-actions style="margin-left: 85%; width: 24%;">
          <v-btn 
              class="bg-indigo-600 text-white"
              variant="text"
              @click=" ajoutDroit1()"
            >
              Enregistrer
            </v-btn>
        </v-card-actions>
        <v-card-actions>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog
        v-model="modal_pdf"
        width="100%"
      >
        <v-card width="45%" height="15%" class="bg-whitesmoke" style="margin-left:35%;margin-top: -19%;">
          <v-card-title class="text-white" style="background-color: #696a80;" >
           <span style="margin-left:2%;">Pour sortie de donnée en pdf veuillez selection l' année universitaire</span> 
          </v-card-title>
          <v-card-text>
          </v-card-text>
          <v-card-text style="margin-top: 0%;">
            <label for="année">Année universitaire :</label>
            <select v-model="annee_exel" class="form-select w-[450px]" aria-label="Default select example">
                <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
            </select>
          </v-card-text>
          <v-card-actions style="margin-left: 65%; width: 24%; margin-top: -7%;">
            <v-btn 
                class="bg-indigo-600 text-white"
                variant="text"
                @click="dowanloadpdf()"
              >
              Sortie 
              </v-btn>
          </v-card-actions>
          <v-card-actions>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <p style="margin-left:25%; margin-top: 3%;"><span style="text-decoration: underline;"></span> <span class="text-indigo-800"> {{ message1 }} {{ aucune }}</span></p>
      <v-dialog
        v-model="modal_excel"
        width="100%"
      >
        <v-card width="45%" height="15%" class="bg-whitesmoke" style="margin-left:35%;margin-top: -19%;">
          <v-card-title class="text-white" style="background-color: #696a80;" >
           <span style="margin-left:2%;">Pour sortie de donnée en excel veuillez selection l' année universitaire</span> 
          </v-card-title>
          <v-card-text>
          </v-card-text>
          <v-card-text style="margin-top: 0%;">
            <label for="année">Année universitaire :</label>
            <select v-model="annee_excel" class="form-select w-[250px]" aria-label="Default select example">
                <option  v-for="(annee12, index) in this.affiche12" :key="index">{{ annee12.annee_univ }}</option>
            </select>
            <v-combobox style="width: 36%; margin-left: 40%; margin-top: -6.4%;" label="Tranche" :items="item_tranche3" v-model="tranche_excel" density="compact" variant="outlined"></v-combobox>
          </v-card-text>
          <v-card-actions style="margin-left: 85%; width: 24%; margin-top: -11%;">
            <v-btn 
                class="bg-indigo-600 text-white h-[85%]"
                variant="text"
                @click="export_doc()"
              >
              Sortie 
              </v-btn>
          </v-card-actions>
          <v-card-actions>
          </v-card-actions>
        </v-card>
      </v-dialog>
      </div>
      </div>
  </div>
</template> 
<style>
/* Suivant page next */
    .suivant-prev{
      display: none;
    } 
    .addition{
      margin-left: 94%;
      font-size: 45px;
    }
    .addition:hover{
      color: rgb(4, 4, 43);
      transition: 0.6 ease;
    }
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
  .lien{
      padding: 5px 20px;
      color: white;
      transition: 0.2 ease;
      font-size: 12px;
      border-radius: 8px;
      height: 75px;
      text-decoration: none;
  }
  .champ{
      border:1px solid black;
      border-radius: 5%;
  }
  .lien:hover{
      transform:rotationY(20deg);
      transition: 0.5s;
      color:black;
  }
  .titre{
      font-size: 12px;
     font-family: Verdana, Geneva, Tahoma, sans-serif;
      font-weight: 100;
      text-size-adjust: 29px;
  }
  .titre2{
    font-size: 12px;
    font-family:Georgia, 'Times New Roman', Times, serif;
    font-weight: 100;
    text-size-adjust: 29px;
  }

</style>
<script >
import axios from 'axios';
import moment from 'moment';
import 'jspdf-autotable';
import { jsPDF } from "jspdf";
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

  export default{
   
    props:{
            dataOpenSideBar:Boolean,
            clickHambuger:Function
        },
      data(){
          return{
            email: '',
        rules: {
          required: value => !!value || 'Champs vide.',
          counter: value => value.length <= 13 || 'Désole numéro telephone ne depasse pas 13 caractére',
          email: value => {
            const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            return pattern.test(value) || 'e-mail invalide.'
          },
        },
            dialog: false,
            dialog_droit:false,
            dialog1: false,
            modal_excel:false,
            modal_pdf:false,
            inscrit: false,
            droitprem: false,
            droitdeux: false,
            droittrois: false,
            ajout_droit: false,
            dialog3: false,
            liste_droit:false,
            drop:true,
             message:'',
             aucune:'',
             message1:'',
             tranche_excel:'',
             annee_exel:'',
             annee_excel:'',
             a: this.$route.params.var1,
             b: this.$route.params.var2,
             c: this.$route.params.var3,
             d: this.$route.params.var4,
             num3:'',
              num_etudiant:'',
              eff:{
                effectif:'',
              },
              tablepdf:["Montant","Date payement","Motif" ,"Bordereau" ,"Cle etudiant","Numero etudiant","Adresse des etudiant","niveau"],
              totalEffectif:[],
              totalEffectif2:[],
              totalEffectif3:[],
              num12:[],
              items:['homme','femme'],
              items1:['Droit','Eco-ge','Sience-sociale'],
              itDroit:['Droit'],
              itEcoge:['Eco-ge'],
              itsience:['Sience-sociale'],
              itL1:['L1','L2'],
              itL2:['L2','L3'],
              itL3:['L3','M1'],
              itM1:['M1','M2'],
              itM2:['M2'],
              nivL1:['L1'],
              nivL2:['L2'],
              nivL3:['L3'],
              nivM1:['M1'],
              nivM2:['M2'],
              items3:["Classique","Hybride"],
              items4:['Hybride'],
              item_tranche1:['1ére'],
              item_tranche2:['2éme','3éme'],
              item_tranche3:['1ére','2éme','3éme'],
              niveauL2:[],
              niveauL3:[],
              niveauM1:[],
              niveauM2:[],
              etudiants:[],
              parcours12:[],
              affiche12:[],
              annee12:{
                annee_univ:'',
              },
              parcours:{
                  droit:'',
                  eco_ge:'',
                  sience_sociale:'',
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
                me:'',
                datenais:'',
                choix_parc:'',
                nation:'',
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
                    choix_parc:'',
                    nation:''
              },
              etude1:{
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
                    choix_parc:'',
                    nation:''
              },
          droit:{
              reference:'',
              num_etudiant:'',
              num_bordereau:'', 
              montant:'' ,
              payement:'' ,
              date:'' ,
              tranche:'',
          },
          droit1:{
              reference:'',
              num_etudiant:'',
              num_bordereau:'', 
              montant:'' ,
              payement:'' ,
              date:'' ,
              tranche:'',
          },
          droit_affiche:{
            bordereau:'',
            payement:'',
            montant:'',
            tranche:'',
            date_payement:''
          },
            droit_affiche1:{
            bordereau:'',
            payement:'',
            montant:'',
            tranche:'',
            date_payement:''
          },
          droit_affiche2:{
            bordereau:'',
            payement:'',
            montant:'',
            tranche:'',
            date_payement:''
          },
          }
      },
      mounted(){
          this.message='';
          this.message1='';
          console.log('i am ee');
          this.selecetudiant();
          this.total();
          this.formatDate(this.mandeha);
          this.affichage();
          this.affichage_annee();
        },
        methods:{
          actualisation(){
            this.selecetudiant();
            this.annee_univ="";
            this.message1="";
            this.aucune="";
          },

          modal_droit(){
            this.liste_droit=true;
            this.dialog=false;
          },
          quitemodal(){
            this.liste_droit=false;
          },
          async affichage(){
            await axios.get(`http://localhost:3000/parcour/affichage/api`).then(res=>{
                    console.log(res.data);
                    this.parcours12=res.data;
                  }).catch(function(error){
                    console.error('erreur betsaka !!!!',error)
                  })
          },
          async affichage_droit(ref12){
            console.log('Tsa mety angaha');
            
            const tranche='3éme';
            await axios.get(`http://localhost:3000/afficage/droit/${ref12}/${tranche}/api`).then(res=>{
                    this.droit_affiche=res.data;
                    console.log(this.droit_affiche);
                  }).catch(function(error){
                    console.error('erreur betsaka !!!!',error)
                  })
                  this.modal_droit();
                  this.affichage_droit1(ref12);
                  this.affichage_droit2(ref12);
          },
           async affichage_droit1(ref12){
            const tranche='2éme';
            await axios.get(`http://localhost:3000/afficage/droit/${ref12}/${tranche}/api`).then(res=>{
                    this.droit_affiche1=res.data;
                    console.log(this.droit_affiche1);
                  }).catch(function(error){
                    console.error('erreur betsaka !!!!',error)
                  })
          },
             async affichage_droit2(ref12){
            const tranche='1ére';
            await axios.get(`http://localhost:3000/afficage/droit/${ref12}/${tranche}/api`).then(res=>{
                    this.droit_affiche2=res.data;
                    console.log(this.droit_affiche1);
                  }).catch(function(error){
                    console.error('erreur betsaka !!!!',error)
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
 async  dowanloadpdf(){

// dowanload pdf
if(this.annee_exel!=''){
  await axios.get(`http://localhost:3000/sortie/excel/${this.a}/${this.b}/${this.c}/${this.d}/${this.annee_exel}/api`).then(res=>{
           console.log(res.data);
           this.etudiants=res.data;
           this.nom=res.data.nom;
           const doc = new jsPDF();
           doc.text(`Voici la liste des etudiant au faculté DEGSS Fianarantsoa:\n Année universitaire : ${this.annee_exel} \n`, 7, 6);
           doc.autoTable({
             head:[this.tablepdf],
             body:this.etudiants.map((row) => Object.values(row))
           })
           doc.save(`${this.a}""${this.b}""${this.d}""${this.c}.pdf`);
           this.modal_pdf=false;
         }).catch(function(error){
           console.error('erreur betsaka !!',error)
         })
}else{
  toast.warning('Veuillez choix l\'année universitaire !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
}
//****************************************/
            },
            sortiepdf(){
              const exdonnee= new jsPDF();
              exdonnee.text(`Droit d'inscription \n
                            Nom : ${this.etude1.nom}\n
                            Prenom : ${this.etude1.prenom}\n
                            Niveau : ${this.etude1.niveau}\n
                            Parcour : ${this.etude1.parcour} ${this.etude1.choix_parc}\n
                            Numero bordereau : ${this.droit_affiche2.bordereau}\n
                            Montant : ${this.droit_affiche2.montant}\n
                            Tranche : ${this.droit_affiche2.tranche}\n
                            Date de payement : ${this.droit_affiche2.date_payement}\n`,12 , 10);
              exdonnee.save(`${this.a}""${this.b}""${this.d}""${this.c}.pdf`)
            },
            sortiepdf1(){
              const exdonnee= new jsPDF();
              exdonnee.text(`Droit d'inscription \n
                            Nom : ${this.etude1.nom}\n
                            Prenom : ${this.etude1.prenom}\n
                            Niveau : ${this.etude1.niveau}\n
                            Parcour : ${this.etude1.parcour} ${this.etude1.choix_parc}\n
                            Numero bordereau : ${this.droit_affiche1.bordereau}\n
                            Montant : ${this.droit_affiche1.montant}\n
                            Tranche : ${this.droit_affiche1.tranche}\n
                            Date de payement : ${this.droit_affiche1.date_payement}\n`,12 , 10);
              exdonnee.save(`${this.a}""${this.b}""${this.d}""${this.c}.pdf`)
            },
            sortiepdf2(){
              const exdonnee= new jsPDF();
              exdonnee.text(`Droit d'inscription \n
                            Nom : ${this.etude1.nom}\n
                            Prenom : ${this.etude1.prenom}\n
                            Niveau : ${this.etude1.niveau}\n
                            Parcour : ${this.etude1.parcour} ${this.etude1.choix_parc}\n
                            Numero bordereau : ${this.droit_affiche.bordereau}\n
                            Montant : ${this.droit_affiche.montant}\n
                            Tranche : ${this.droit_affiche.tranche}\n
                            Date de payement : ${this.droit_affiche.date_payement}\n`,12 , 10);
              exdonnee.save(`${this.a}""${this.b}""${this.d}""${this.c}.pdf`)
            },
          export_doc(){
        if(this.annee_excel=='' && this.tranche_excel==''){
            toast.warning('Veuillez completé tous les champs !!',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
        }else{
          if(this.annee_excel ==''){
            toast.warning('Veuillez choix l\'année universitaire !!',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
          }else if(this.tranche_excel==''){
            toast.warning('Veuillez choix tranche !!',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
          }else{
            import('../../plugins/Export2Excel').then(excel=>{
             axios.get(`http://localhost:3000/sortie1/excel/${this.a}/${this.b}/${this.c}/${this.d}/${this.annee_excel}/${this.tranche_excel}/api`).then(response=>{
              console.log(response.data);
              this.resultat=response.data.num_etudiant;
              this.annee=response.data.annee_univ;
              console.log(this.resultat);
              const OBJ =response.data;
              console.log(this.annee);
              this.datenaiss= moment(response.data).format('DD/MM/YYYY');
              const Header=[  "Numéro","Nom" ,"Prénom","Date de naissance","Lieu de naissance","Niveau étudiant(e)s","Fliére","Choix","Formation","Télephones étudiant(e)s","Adresse email","Adresse étudiant(e)s" ,"Année Université","Bordereau","Montant en Ar","date de payement","Tranche"];
              const Field=["num_etudiant","nom" ,"prenom","datenaiss","lieunaiss","niveau" ,"parcour","choix_parc","classe" ,"tel","email","adresse","annee_univ","num_bordereau","montant","date","tranche" ];
              const Data=this.FormatExcel(Field,OBJ);
              console.log(Data);
              excel.export_json_to_excel({
                header:Header,
                data:Data,
                sheetName:"Numero",
                filename:`${this.a} "" ${this.b}  ${this.d} ""  ${this.c}  ${this.annee_excel}`,
                autoWidth:true,
                bookType:'xlsx',
              })
             })
             this.modal_excel=false;
             this.annee_excel =='';
             this.tranche_excel ='';
            })
          }
        }  
    },
  FormatExcel(FiltreData, JsonData){
    return JsonData.map((v)=>FiltreData.map((j=>{
      return v[j];
    })))
  
  },
        
        /*Methodes ajout etudiant */
        formatDate(mandeha) {
               return moment(mandeha).format('DD/MM/YYYY');
        },
        envoyer(){
          if(this.nom !='' && this.prenom !='' && this.datenaiss !='' && this.anneeobtention !='' && this.annee_univ !='' && this.niveau !='' && this.parcour !='' && this.choix_parc !='' && this.classe !='' && this.tel !=''){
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
            nation:this.nation,

            };
        axios.post('http://localhost:3000/etudes/api', donnees).
        then(response =>{
            console.log('Donnee bien insert ',response);
            this.droit.reference=response.data.reference;
            this.selecetudiant();
            this.total();
            this.num_etudiant='' , this.nom='', this.prenom ='',this.datenaiss='' ,this.anneeobtention ='',this.dateobtention='', this.annee_univ=''
            toast.info('Etudiants bien ajout !!',{
                          theme: 'colored',
                          autoClose:3000,
                          position: toast.POSITION.TOP_CENTER,
                        })
           toast.success('Et veuillez ajouter droit d\' inscription des étudiants !!',{
                        theme: 'colored',
                        autoClose:6000,
                        position: toast.POSITION.TOP_CENTER,
                    })
            this.ajout_droit =true;
            this.inscrit=false;
        }).
        catch(error =>{
            console.error('Erreur d\'insertion',error);
        });
          }else{
            if(this.anneeobtention ==''){ 
                        toast.warning('Veuillez ajoutez \'année obtention bacc  !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                        else if(this.datenaiss ==''){ 
                        toast.warning('Veuillez saissir date de naissance !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.tel ==''){ 
                        toast.warning('Veuillez saissir numero telephone de l\'etudiant(e) !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.annee_univ ==''){ 
                        toast.warning('Veuillez saissir l\'année université !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.parcour ==''){ 
                        toast.warning('Veuillez saissir parcour  !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.choix_parc ==''){ 
                        toast.warning('Veuillez saissir choix de parcours !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.niveau ==''){ 
                        toast.warning('Veuillez saissir le niveau  !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
                          else if(this.classe ==''){ 
                        toast.warning('Veuillez saissir la formations  !!',{
                              theme: 'colored',
                              autoClose:8000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                          }
          }
          },
          /*Methodes  modification des etudiant */
          async getEtudiantsup(me1) {
      await axios.get(`http://127.0.0.1:3000/etudes/${me1}/edit`).then(res=>{
        this.etude1=res.data;
        this.droit1.reference=this.etude1.reference;
        console.log(this.num12);
       }).catch(function(error){
       console.error('error',error);
      })
   },
      async modificationEtudiant(num){
                  await axios.put(`http://127.0.0.1:3000/etudes/${num}/edit`,this.etude1)
                    .then(res=>{
                        console.log(res.data);
                        this.selecetudiant();
                        this.total();
                        toast.info('Mise en jours success',{
                          theme: 'colored',
                          autoClose:3000,
                          position: toast.POSITION.TOP_CENTER,
                        })
                        return this.dialog1=false;
                    })
                    .catch(function(error){
                      console.error('Erruer de modification',error);
                      window.alert('Erreur de modification !!');
                    })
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
                             this.ajout_droit = false ;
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
      },

      async ajoutDroit1(){
        if(this.droit1.tranche == this.affichage_droit1.tranche || this.droit1.tranche ==this.affichage_droit.tranche){
          toast.warning('Desolé cette droit déja existe!!',{
                              theme: 'colored',
                              autoClose:3000,
                              position: toast.POSITION.TOP_CENTER,
                            })
        }else{
          const donne={
            reference: this.droit1.reference,
              num_bordereau:this.droit1.num_bordereau, 
              montant:this.droit1.montant,
              payement:this.droit1.payement ,
              date:this.droit1.date ,
              tranche:this.droit1.tranche,
          }
              const vide={
              reference: this.droit1.reference='',
              num_bordereau:this.droit1.num_bordereau='', 
              montant:this.droit1.montant='',
              payement:this.droit1.payement='' ,
              date:this.droit1.date='' ,
              tranche:this.droit1.tranche='',
              }
              await axios.post(`http://localhost:3000/droit/api`,donne)
                            .then(res=>{
                                console.log(res.data);
                                toast.info('Droit bien insert !!',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
                                this.dialog_droit=false;
                            })
                            .catch(function(error){
                              console.error('Erreur d\'ajout droit :',error);
                                 toast.warning('Erreur d\'ajout!!',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
                            })
                            vide,
                            this.quitemodal();

        }
      },
/*Reinsciption des etudiant */
async reinscrit(){
                    await axios.get(`http://localhost:3000/recuperation/${this.etude1.num_etudiant}/${this.etude1.niveau}/edit`).then(res=>{
                      console.log(res.data);
                      this.num3=res.data;
                      this.annee=res.data.annee_univ;
                    }).catch(function(error){
                      console.error('erreur betsaka !!!!',error)
                    })
                    if(this.num3 !=''  && this.etude1.annee_univ == this.annee){
                      console.log(this.num3);
                      console.log(this.annee);
                      toast.warning(`Desolé !! . Etudiant deja existe  dans l'année  :${this.annee} !`,{
                            theme: 'colored',
                            autoClose:4000,
                            position: toast.POSITION.TOP_CENTER,
                          })
                    }else{
                      await axios.post(`http://localhost:3000/etudes/api`,this.etude1)
                        .then(res=>{
                            this.donne=res.data;
                            this.droit.reference=this.donne.reference;
                            console.log(res.data);
                            this.selecetudiant();
                            this.total();
                            toast.info(`Etudiant bien inscrit !! , avec l'année  : ${this.annee}`,{
                              theme: 'colored',
                              autoClose:3000,
                              position: toast.POSITION.TOP_CENTER,
                            })
                            toast.success('Et veuillez ajouter droit d\' inscription des étudiants !!',{
                            theme: 'colored',
                            autoClose:6000,
                            position: toast.POSITION.TOP_CENTER,
                        })
                            this.dialog3=false;
                            this.ajout_droit=true;
                        })
                        .catch(function(error){
                          console.error('Erruer de modification',error);
                          window.alert('Erreur de modification !!');
                        })
                    }
                  },
        /*Methodes affichage de donnees Sur table */
         async selecetudiant(){
             await axios.get(`http://localhost:3000/affichage/${this.a}/${this.b}/${this.c}/${this.d}/edit`).then(res=>{
                    console.log(res.data);
                    this.etudiants=res.data;
                    this.nombre=this.etudiants.length;
                  }).catch(function(error){
                    console.error('erreur betsaka !!',error)
                  })
          },
          async total(){
             const response=await axios.get(`http://localhost:3000/etudes/${this.a}/${this.b}/${this.c}/effecif` ,this.totalEffectif);
             this.totalEffectif =response.data;
             console.log(response.data)
          },
          async total2(){
            const niveau='L2';
             const response=await axios.get(`http://localhost:3000/etudes/${niveau}/effecif` ,this.totalEffectif2);
             this.totalEffectif2 =response.data;
             console.log(response.data)
          },
          /* total etudiant L3 Droit */
          async total3(){
            const niveau='L3';
             const response=await axios.get(`http://localhost:3000/etudes/${niveau}/effecif` ,this.totalEffectif3);
             this.totalEffectif3 =response.data;
             console.log(response.data)
          },
          async recherche() {
            this.num_etudiant
            if(this.num_etudiant.length > 0){
          await axios.get(`http://127.0.0.1:3000/etudes/${this.num_etudiant}/${this.a}/${this.b}/${this.c}/rech`).then(res=>{
            console.log(res.data);
            this.etudiants =res.data;
            this.aucune = this.etudiants.length;
            if(this.aucune <= 0){
              this.message1="aucune resultat , cette resultat est :";
              console.log('Aucune resultat');
            }else{
              this.message1=" ";
            }
              console.log(this.aucune);
          }).catch(function(error){
           console.error('error',error);
        })
      }else{
        this.selecetudiant();
        this.aucune ="";
        this.message1 ='';
      } 
    },
    async trie_parannee(){
            this.annee_univ
            if(this.annee_univ.length > 0){
          await axios.get(`http://127.0.0.1:3000/etudes/${this.a}/${this.b}/${this.c}/${this.annee_univ}/api`).then(res=>{
            console.log(res.data);
            this.etudiants =res.data;
            this.aucune = this.etudiants.length;
            if(this.aucune <= 0){
              this.message1="aucune resultat , cette resultat est :";
              console.log('Aucune resultat');
            }else{
              this.message1=" ";
            }
              console.log(this.aucune);
          }).catch(function(error){
           console.error('error',error);
        })
      }else{
        this.selecetudiant();
        this.aucune ="";
        this.message1 ='';
      } 
    },
    async rechercheclasse() {
            if(this.classe.length > 0){
              const niveau='L1';
            const parcour='DROIT';
          await axios.get(`http://localhost:3000/affichage/${niveau}/${parcour}/${this.classe}/edit`).then(res=>{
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
  async deleteEtudiant(num){
          console.log(num);
          await axios.delete(`http://localhost:3000/etudes/${num}`).then(res=>{
                    console.log(res.data);
                    this.suprime=res.data;
                    toast.info('Suppression bien success !! ',{
                                    theme: 'colored',
                                    autoClose:3000,
                                    position: toast.POSITION.TOP_CENTER,
                                  })
                   return this.dialog=false;
                  }).catch(function(error){
                    console.error('erreur betsaka !!!!',error)
                  })
                  this.selecetudiant();
                  this.total(); 
        }
      }
  }
  
</script>