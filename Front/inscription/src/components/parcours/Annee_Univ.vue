<template>
    <div style="height: 700px;">
      <div  style="margin-left: 55%; margin-top: -2%; text-shadow:-1px 0 orange, 0 1px teal,0 -1px white;">
        <h1 class="text-2xl text-teal-900">Ajout Année Universitaire </h1>
      </div><br>
        <div class="suivant-prev inline-flex flex-row-reverse space-x-24 space-x-reverse text-gray-900 " style="margin-left: 35%;" >
                    <div class="flex-10" style="margin-left: 25%;">
                        <v-text-field density="compact" style="width: 875px;" label="Année Université :" v-model="annee_univ"  variant="outlined"></v-text-field>
                    </div>
                  </div>
                  <button type="button" class="btn btn-primary bg-blue-800 hover:!bg-green-400" @click="envoyer()"  style="margin-left: 55%; margin-top: 0%;"> <i class="bi bi-floppy-fill text-xl text-white   w-max"></i>&nbsp;&nbsp;Enregistrer</button><br><br><br>
                  <div style="margin-left: 35%; width:52%; border: 1px solid gray;">
                           <v-table fixed-header height="300px" class="rounded">
                            <thead>
                              <tr >
                                  <th style="color:white; background-color:gray; padding-left: 17%;" scope="col">Année Universitaire</th>
                                  <th style="color:white; background-color:gray;" scope="col">Action</th>
                              </tr>
                              </thead>
                              <tbody>
                                  <tr v-for="(parcours, index) in this.etudiants" :key="index">
                                    <td style="padding-left: 20%;">{{ parcours.annee_univ }}</td>
                                    <td>
                                    <v-row>
                                      <v-btn
                                        class="ma-2 bg-red-800 text-white hover:!bg-red-400"
                                        @click="dialog=true && recup_annee(parcours.annee_univ)"
                                      >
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
                                            confirmer la suppression des année Universitaire ? <br>
                                            <span style="margin-left: 35%;"> {{ parcour1 }}</span>
                                          </v-card-title>
                                          <v-card-text>
                                          </v-card-text>
                                          <v-card-text style="margin-top: 0%;">
                                        
                                          </v-card-text>
                                          <v-card-actions style="margin-left: 53%; width: 24%;">
                                            <v-btn 
                                                class="bg-red-800 text-white hover:!bg-red-500"
                                                variant="text"
                                                @click="suppression(this.parcour1)"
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
                                    </v-row>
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
        dialog: false,
          /*Retour sur ajout etudiant */
      etudiants:[],
        annee_univ:'',
        parcour1:'',
        parcours:{
            annee_univ:'',
         }
        }
    },
    mounted(){
        this.affichage();
    },
    methods:{
       envoyer(){
                 
                  if(this.annee_univ ==""){
                    toast.warning('Désole votre champs est vide !! ',{
                                      theme: 'colored',
                                      autoClose:3000,
                                      position: toast.POSITION.TOP_CENTER,
                                    })
                  }else{
                    const donnees={
                    annee_univ:this.annee_univ,
                  };
                  const vides={
                    annee_univ:this.annee_univ="",
                  };
                    axios.post('http://localhost:3000/Ajout/annee/api', donnees).
                    then(response =>{
                        console.log('Donnee bien insert ',response);
                        console.log(response.data);
                        toast.info('Année Université Bien ajouté !!',{
                                      theme: 'colored',
                                      autoClose:3000,
                                      position: toast.POSITION.TOP_CENTER,
                                    })
                                    this.affichage();
                       
                    }).
                    catch(error =>{
                        console.error('Erreur d\'insertion',error);
                        toast.warning('Erreur d\' ajout année Université !! , ou année déja éxiste ',{
                                      theme: 'colored',
                                      autoClose:3000,
                                      position: toast.POSITION.TOP_CENTER,
                                    })
                    });
                    vides  
                  }
          
            },
            async affichage(){
              await axios.get(`http://localhost:3000/affichage/annee/api`).then(res=>{
                      console.log(res.data);
                      this.etudiants=res.data;
                    }).catch(function(error){
                      console.error('erreur betsaka !!',error)
                    })
            },
            async recup_annee(ref_annee){
              await axios.get(`http://localhost:3000/recuperation/annee/${ref_annee}/api`).then(res=>{
                      console.log(res.data);
                      this.parcour=res.data;
                      this.parcour1=res.data.annee_univ;
                    }).catch(function(error){
                      console.error('erreur betsaka !!',error)
                    })
            },
            async suppression(ref_annee1){
              await axios.delete(`http://localhost:3000/suppresion/annee/${ref_annee1}/api`).then(res=>{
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
                    this.affichage();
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
        }
    }
    }
</script>
<style>
</style>