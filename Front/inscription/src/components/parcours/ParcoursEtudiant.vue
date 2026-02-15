<template>
    <div style="height: 700px;">
      <div  style="margin-left: 55%; margin-top: -2%; text-shadow:-1px 0 orange, 0 1px teal,0 -1px white;">
        <h1 class="text-2xl text-teal-900">Ajout Parcours </h1>
      </div><br>
        <div class="suivant-prev inline-flex flex-row-reverse space-x-24 space-x-reverse text-gray-900 " style="margin-left: 35%;" >
                    <div class="flex-10" style="margin-left: 25%;">
                        <v-text-field density="compact" style="width: 1670%;" label="Droit :" v-model="droit"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" style="width: 1670%;" label="Economie-gestion :" v-model="eco_ge"  variant="outlined"></v-text-field>
                        <v-text-field density="compact" style="width: 1670%;" label="Sience-sociale :" v-model="sience_sociale"  variant="outlined"></v-text-field>
                    </div>
                  </div>
                  <button type="button" class="btn btn-primary bg-blue-800" @click="envoyer()"  style="margin-left: 55%; margin-top: 0%;"> <i class="bi bi-floppy-fill text-xl text-white   w-max"></i>&nbsp;&nbsp;Enregistrer</button><br><br><br>
                  <div style="margin-left: 35%; width:55%; border: 1px solid gray;">
                    <v-table fixed-header height="250px" class="rounded">
                      <thead>
                            <tr >
                            <th style="color:white; background-color:gray;" scope="col">Droit</th>
                            <th style="color:white; background-color:gray;" scope="col">Economie-gestion</th>
                            <th style="color:white; background-color:gray;" scope="col">Sience-sociale</th>
                            <th style="color:white; background-color:gray;" scope="col" colspan="2">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(parcours, index) in this.etudiants" :key="index">
                            <td>{{ parcours.droit }}</td>
                            <td>{{ parcours.eco_ge }}</td>
                            <td>{{ parcours.sience_sociale }}</td>
                            <td>
                          <v-btn
                            class=" bg-indigo-600 text-white hover:!bg-teal-700"
                            @click="modif=true && recuperation_par(parcours.ref_parcour)"
                          >
                            <v-icon icon="mdi-pencil" class="text-3xl">

                            </v-icon>
                            
                          </v-btn>
                          <v-dialog
                            v-model="modif"
                            width="100%"
                          >
                            <v-card width="55%" height="150%" style="margin-left:30%;margin-top: 0%;">
                              <v-card-title class="bg-teal-400 text-black" >
                              <span style="margin-left:32%;">Modification des parcours</span> 
                              </v-card-title>
                              <v-card-text>
                              </v-card-text>
                              <v-card-text style="margin-top: 0%;">
                                <v-text-field density="compact" style="width: 95%;" label="Droit :" v-model="recup_par.droit"  variant="outlined"></v-text-field>
                                <v-text-field density="compact" style="width: 95%;" label="Economie-gestion :" v-model="recup_par.eco_ge"  variant="outlined"></v-text-field>
                                <v-text-field density="compact" style="width: 95%;" label="Sience-sociale :" v-model="recup_par.sience_sociale"  variant="outlined"></v-text-field>
                              </v-card-text>
                              <v-card-actions style="margin-left: 85%; width: 24%;">
                                <v-btn 
                                    class="bg-indigo-600 text-white"
                                    variant="text"
                                    @click=" modification_par()"
                                  >
                                    modifier
                                  </v-btn>
                              </v-card-actions>
                              <v-card-actions>
                                <v-btn
                                  class="bg-gray-400 text-white"
                                  variant="text"
                                  style="margin-left:75%; margin-top:-11.5%;"
                                  @click="modif = false"
                                >
                                  Annuler
                                </v-btn>
                              </v-card-actions>
                            </v-card>
                          </v-dialog>
                         </td>
                         <td>
                                      <v-btn style="margin-left: -34%;" class=" bg-red-800 text-white hover:!bg-red-400" @click="dialog=true && recuperation_par(parcours.ref_parcour)">
                                        <v-icon icon="mdi-delete" class="text-3xl">

                                        </v-icon>
                                        
                                      </v-btn>
                                      <v-dialog
                                        v-model="dialog"
                                        width="100%"
                                      >
                                        <v-card width="35%" height="35%" style="margin-left:35%;margin-top: -10%;">
                                          <v-avatar style="margin-left: 45%; margin-top: 2%;" class="bg-gray-200" size="55">
                                              <v-icon icon="mdi-help" class="text-5xl text-blue-500">
                                              </v-icon>
                                          </v-avatar>
                                          <v-card-title class=" text-black" style="margin-left: 12%;" >
                                            confirmer la suppression des parcours ? <br>
                                           <span class="text-indigo-800"> droit</span> &nbsp;:: {{ recup_par.droit }} , <br> <span class="text-indigo-800"> Eco-ge</span> &nbsp;:: {{ recup_par.eco_ge }} , <br><span class="text-indigo-800">Sience-sociale</span> &nbsp;:: {{ recup_par.sience_sociale }}
                                          </v-card-title>
                                          <v-card-text>
                                          </v-card-text>
                                          <v-card-text style="margin-top: 0%;">
                                        
                                          </v-card-text>
                                          <v-card-actions style="margin-left: 53%; width: 24%;">
                                            <v-btn 
                                                class="bg-red-800 text-white hover:!bg-red-500"
                                                variant="text"
                                                @click="suprression_par(this.recup)"
                                              >
                                                supprimer
                                              </v-btn>
                                          </v-card-actions>
                                          <v-card-actions>
                                            <v-btn
                                              class="bg-gray-400 text-white"
                                              variant="text"
                                              style="margin-left:33%; margin-top:-18.5%;"
                                              @click="dialog = false"
                                            >
                                              Annuler
                                            </v-btn>
                                          </v-card-actions>
                                        </v-card>
                                      </v-dialog>
                        </td>
                            </tr>

                        </tbody>
                    </v-table>
            </div>      
    </div>

</template>
<script>
import axios from 'axios';
import { toast } from 'vue3-toastify';
export default{
    data(){
        return{
          /*Retour sur ajout etudiant */
      etudiants:[],
      dialog:false,
      modif:false,
         droit:'',
         recup:'',
         eco_ge:'',
         sience_sociale:'',
         parcours:{
            droit:'',
            eco_ge:'',
            sience_sociale:'',
         },
         recup_par:{
            droit:'',
            eco_ge:'',
            sience_sociale:'',
         }
        }
    },
    mounted(){
        this.affichage();
    },
    methods:{
       envoyer(){
                  const donnees={
                    droit:this.droit,
                    eco_ge:this.eco_ge,
                    sience_sociale:this.sience_sociale,
                  };
                  const vides={
                    droit:this.droit="",
                    eco_ge:this.eco_ge="",
                    sience_sociale:this.sience_sociale="",
                  };
              axios.post('http://localhost:3000/ajout/parcours', donnees).
              then(response =>{
                  console.log('Donnee bien insert ',response);
                  console.log(response.data);
                  toast.info('Etudiant bien insert !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
                              this.affichage();
                 
              }).
              catch(error =>{
                  console.error('Erreur d\'insertion',error);
                  toast.warning('Erreur d\' ajout etudiant !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
              });
              vides
          
            },
            async affichage(){
              await axios.get(`http://localhost:3000/parcour/affichage/api`).then(res=>{
                      console.log(res.data);
                      this.etudiants=res.data;
                    }).catch(function(error){
                      console.error('erreur betsaka !!!!',error)
                    })
            },
            async recuperation_par(num_par){
              await axios.get(`http://localhost:3000/parcour/affichage/${num_par}/api`).then(res=>{
                      this.recup_par=res.data;
                      this.recup=this.recup_par.ref_parcour;
                      console.log(this.recup_par);
                    }).catch(function(error){
                      console.error('erreur de connection !',error)
                    })
            },
            async suprression_par(num_par){
              await axios.delete(`http://localhost:3000/pacour/delete/${num_par}/api`).then(res=>{
                      this.recup_par=res.data;
                      console.log(this.recup_par);
                      this.affichage();
                     
                      toast.info('Parcours bien supprimer !',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
                              return this.dialog=false;
                    }).catch(function(error){
                      console.error('erreur de connection !',error);
                      toast.warning('Erreur de suppression parcours !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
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
        async modification_par(){
         await axios.put(`http://localhost:3000/parcour/modif/${this.recup}/api`, this.recup_par).
              then(response =>{
                  console.log('Donnee bien modifie',response);
                  console.log(response.data);
                  toast.info('Etudiant bien modifie !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
                              this.affichage();
                 return this.modif=false;
              }).
              catch(error =>{
                  console.error('Erreur d\'insertion',error);
                  toast.warning('Erreur d\' ajout etudiant !!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
              });
        }
    }
    }
</script>
<style>
</style>