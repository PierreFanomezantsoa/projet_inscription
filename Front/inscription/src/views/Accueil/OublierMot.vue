<template >
    <div class="w-[15555px] h-[1300px] " id="auth" style="position: fixed; margin-top: -25%;z-index: 5;">
      <div style="margin-left: 65%; margin-top:300px;   position: fixed;
      z-index: 3; top: -55%; width: 67%;">
      </div>
      <div  >
        <div  style="margin-top: 8%; width: 35%; margin-left:32% ; height: 55%; padding: 2%; top:4%;  box-shadow: 8px  4px 9px 9px #28282b;" id="authentifie">
          <div style="margin-left: 19%; margin-top: -4%;">
            <span class="text-white text-2xl" style="text-shadow: 2px 2px 3px black;">MOT DE PASSE OUBLIER</span>
          </div><br><br>
          <span style="margin-left: 25%;">voici votre pseudo <span class="text-indigo-500 text-xl" style="text-decoration: underline;">{{ pseudo_route }}</span></span>
          <div class="mb-5 ml-8 mt-4 mr-2 text-white">
            <v-text-field  density="compact" prepend-inner-icon="mdi-account"  type="text" placeholder="Pseudo ....." v-model="mod.pseudo" style=" margin-top: 8%; display: none;" class="text-gray-900" variant="outlined"></v-text-field>
            <v-text-field     :append-inner-icon="visible1 ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible1 ? 'text' : 'password'"
          density="compact"
          placeholder="Entrer nouve mot de passe...."
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          @click:append-inner="visible1 = !visible1"   v-model="mod1.mot_passe"  class="text-gray-900"></v-text-field>
          <v-text-field     :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="Confirmer votre nouve mot de passe  ...."
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          @click:append-inner="visible = !visible"   v-model="mod1.mot_passe1"  class="text-gray-900"></v-text-field><br>
            <button type="button" class="btn btn-primary bg-green-600 text-2xl" @click="modepasse()" style="margin-left: 25%; width: 55%;height: 14%;">Oublier</button>
          </div>
        </div>
      </div> 
    </div>
    
    </template>
    
    <script>
  import axios from 'axios'
  import { toast } from 'vue3-toastify';
  export default{
    data(){
      return{
        visible:false,
        visible1:false,
        OpenSidebar: false,
        invisible:true,
        num3:'',
        pseudo_route: this.$route.params.pseudo,
        pseudo:'',
        mod:{
          pseudo:'',
        },
        mod1:{
          pseudo:'',
          mot_passe:'',
          mot_passe1:'',
        },
        modepasse1:[],
      }
   
    },
    mounted(){
      this.getmod();
    },
    methods:{
      slidebar(){
        this.OpenSidebar=!this.OpenSidebar;
      },
      async getmod(){
        try{
          const response=await axios.get(`http://localhost:3000/securite/${this.pseudo_route}/edit` ,this.mod);
          this.mod =response.data;
          this.mod.pseudo=response.data.pseudo;

        }catch(error){
          console.error('Voici cette erreur',error)
        }
      },
      async modepasse(){
        try{
          if(this.mod1.mot_passe !="" && this.mod1.mot_passe1 !='' ){
            if(this.mod1.mot_passe == this.mod1.mot_passe1){
              await axios.put(`http://127.0.0.1:3000/admin/${this.mod.pseudo}/api`,this.mod1)
                            .then(res=>{
                                console.log(res.data.mot_passe);
                                toast.info('Mot de passe bien oublier',{
                                  theme: 'colored',
                                  autoClose:3000,
                                  position: toast.POSITION.TOP_CENTER,
                                })
                                this.$router.push({name:'lettreAnime'})
                            })
            }
            else{
              toast.warning('Veuillez confirmer bien votre mot de passe',{
                                theme: 'colored',
                                autoClose:4000,
                                position: toast.POSITION.TOP_CENTER,
                              })
            }
          }else{
            toast.warning('votre champs mot de passe vide',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
          }
        }
        catch(error){
          console.log('Erreur ',error)
        }
                     
      }
      
    },
  }
    </script>
    <style>
    #met{
      background-color: rgb(76, 76, 168);
    }
    #auth{
      background-color: #42455a;
    }
    #authentifie{
      border: 1px solid black;
      border-radius: 15px;
      padding-top: 4%;
      background: #a1a6ce;
      position: fixed;
      z-index: 3;
  
    }
    .utilisateur{
      margin-left: 25%;
      margin-top: 17%;
      padding: 15%;
      top:4%
    }
    .utilisateur li {
      display:inline-flex;
      color: whitesmoke;
      margin: 2%;
      cursor: pointer;
      font-size: 25px;
    }
    .utilisateur li .route:hover{
      background-color:teal;
      width: 168%;
      border: 2px solid teal;
      border-radius: 6%;
      height: 20%;
      text-align: center;
      transition: 0.5s;
    }
  
    #acc{
      margin-top: -6%;
      margin-left: -25%;
      height: 1200px;
      background-attachment: fixed;
      background-position: fixed;
      position: fixed;
    }
    #style1{
      background-color: #42455a;
      width: 1600px;
      border: 2px solid white;
      border-radius: 24px 0px 1702px;
      height: 1000px;
      position: fixed;
      z-index: 2;
    }
    </style>