<template >
    <div class="w-[15555px] h-[1300px] " id="auth" style="position: fixed; margin-top: -25%;z-index: 5;">
      <div style="margin-left: 65%; margin-top:300px;   position: fixed;
      z-index: 3; top: -55%; width: 67%;">
        <ul class="utilisateur mb-3 ml-8 mt-4 mr-2">
          <li class="utilisateur1">
            <router-link to="/" class="route">Login</router-link>
          </li>
          <li class="utilisateur1">
            <router-link to="/createLogin" class="route">Create Login</router-link>
          </li>
        </ul>
      </div>
      <div  >
        <div  style="margin-top: 3%; width: 35%; margin-left:32% ; height: 85%; padding: 1%; top:2%;  box-shadow: 8px  4px 9px 9px #28282b;" id="authentifie">
          <v-avatar size="67" style="margin-top: 1%; margin-left: 40%; border: 1px solid black;">
                      <v-img src="../../assets/icons/administrator-xl.png">
    
                      </v-img>
                    </v-avatar>
          <div class="mb-5 ml-8 mt-4 mr-2 text-white">
            <v-text-field  density="compact" prepend-inner-icon="mdi-lock-outline"  type="text" placeholder="Code creation admin ....." v-model="mod.ver" style=" margin-top: 8%;" class="text-gray-900" variant="outlined"></v-text-field>
            <span>{{ message2 }}</span>
            <v-text-field  density="compact" prepend-inner-icon="mdi-account-tie"  type="text" placeholder="Nom utilisateur ....." v-model="mod.nom" style=" margin-top: 8%;" class="text-gray-900" variant="outlined"></v-text-field>
            <span>{{ message1 }}</span>
            <v-text-field  density="compact" prepend-inner-icon="mdi-email"  type="text" placeholder="Email ....." v-model="mod.adresse_mail" style=" margin-top: 8%;" class="text-gray-900" variant="outlined"></v-text-field>
            <span>{{ message }}</span>
            <v-text-field  density="compact" prepend-inner-icon="mdi-account"  type="text" placeholder="Pseudo ....." v-model="mod.pseudo" style=" margin-top: 8%;" class="text-gray-900" variant="outlined"></v-text-field>
            <span>{{ message3 }}</span>
            <v-text-field     :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="Password ...."
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          @click:append-inner="visible = !visible" style=" margin-top: 8%;"  v-model="mod.mot_passe"  class="text-gray-900"></v-text-field>
            <button type="button" class="btn btn-primary bg-green-600 text-2xl" @click="ajoutadmin()" style="margin-left: 25%; width: 55%;height: 14%;">Enregistrer</button>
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
        OpenSidebar: false,
        invisible:true,
        message:'',
        message1:'',
        message2:'',
        message3:'',
        num3:'',
        mod:{
          ver:'',
          pseudo:'',
          mot_passe:'',
          nom:'',
          adresse_mail:''
        }
      }
    },
    mounted(){
      this.message="";
      this.message1="";
      this.message2="";
      this.message3="";
    },
    methods:{
      slidebar(){
        this.OpenSidebar=!this.OpenSidebar;
      },
      async ajoutadmin(){
        if(this.mod.ver !=""){
          await axios.post(`http://localhost:3000/securite/${this.mod.ver}/edit`).then(res=>{
                        this.num3=res.data;
                        this.etudiant=this.num3.pseudo;
                        this.mod_incorrecte=this.num3.mot_passe;
                        console.log(this.etudiant)
                      }).catch(function(error){
                        console.error('erreur de connection !',error)
                      })
          if(this.mod.ver !=this.etudiant){
            toast.warning('Desolé code de creation est faux !!',{
                                      theme: 'colored',
                                      autoClose:7000,
                                      position: toast.POSITION.TOP_CENTER,
                                    })
          }else{
            const donne={
            pseudo:this.mod.pseudo,
            mot_passe:this.mod.mot_passe ,
            nom:this.mod.nom ,
            adresse_mail:this.mod.adresse_mail,
        }
          
            try{
              if(this.mod.pseudo ==""){
                this.message="Desole votre pseudo est vide";
                this.message1="";
                this.message2="";
                this.message3="";
              }
              else if(this.mod.adresse_mail==""){
                this.message1="Désole votre email est vide";
                this.message="";
                this.message2="";
                this.message3="";
              }
              else if(this.mod.nom==""){
                this.message2="Désole votre Nom est vide";
                this.message1="";
                this.message="";
                this.message3="";
              }
              else if(this.mod.mot_passe==""){
                this.message3="Désole votre mot de passe est vide !!";
                this.message1="";
                this.message2="";
                this.message="";
              }
              else{
                this.message="";
                this.message1="";
                this.message2="";
                this.message3="";
                const vide={
                pseudo:this.mod.pseudo='',
                mot_passe:this.mod.mot_passe='' ,
                nom:this.mod.nom='' ,
                adresse_email:this.mod.adresse_mail='',
                ver:this.mod.ver='',
            }
                vide
                await axios.post(`http://localhost:3000/admin/api`,donne)
                              .then(res=>{
                                  console.log(res.data.nom);
                                  toast.info('Utilisateur bien insert !!',{
                                    theme: 'colored',
                                    autoClose:3000,
                                    position: toast.POSITION.TOP_CENTER,
                                  })
                              })
              }
            }catch(error){
              console.log('desole voici cette erreur :',error);
              toast.warning('Erreur d\'ajout!!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
            }
          }  
        }else{
          toast.warning('Veuillez saisir le champs code creation admin!!',{
                                      theme: 'colored',
                                      autoClose:7000,
                                      position: toast.POSITION.TOP_CENTER,
                                    })
        }
        /*         
        const donne={
            pseudo:this.mod.pseudo,
            mot_passe:this.mod.mot_passe ,
            nom:this.mod.nom ,
            adresse_mail:this.mod.adresse_mail,
        }
          
            try{
              if(this.mod.pseudo ==""){
                this.message="Desole votre pseudo est vide";
                this.message1="";
                this.message2="";
                this.message3="";
              }
              else if(this.mod.adresse_mail==""){
                this.message1="Désole votre email est vide";
                this.message="";
                this.message2="";
                this.message3="";
              }
              else if(this.mod.nom==""){
                this.message2="Désole votre Nom est vide";
                this.message1="";
                this.message="";
                this.message3="";
              }
              else if(this.mod.mot_passe==""){
                this.message3="Désole votre mot de passe est vide !!";
                this.message1="";
                this.message2="";
                this.message="";
              }
              else{
                this.message="";
                this.message1="";
                this.message2="";
                this.message3="";
                const vide={
                pseudo:this.mod.pseudo='',
                mot_passe:this.mod.mot_passe='' ,
                nom:this.mod.nom='' ,
                adresse_email:this.mod.adresse_mail='',
            }
                vide
                await axios.post(`http://localhost:3000/admin/api`,donne)
                              .then(res=>{
                                  console.log(res.data.nom);
                                  toast.info('Droit bien insert !!',{
                                    theme: 'colored',
                                    autoClose:3000,
                                    position: toast.POSITION.TOP_CENTER,
                                  })
                              })
              }
            }catch(error){
              console.log('desole voici cette erreur :',error);
              toast.warning('Erreur d\'ajout!!',{
                                theme: 'colored',
                                autoClose:3000,
                                position: toast.POSITION.TOP_CENTER,
                              })
            }
            */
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
    #degss1{
      background-image: url(../../assets/icons/vet.jpg);
      background-size: cover;
      box-shadow: 4px 4px 4px 4px #42455a;
      border: 6px solid #42455a ;
      border-radius: 4%;
    }
    .utilisateur li {
      display:inline-flex;
      color: whitesmoke;
      margin: 2%;
      cursor: pointer;
      font-size: 25px;
    }
    .utilisateur li a:hover{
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
      background-image: url('../../assets/icons/vet.jpg');
      background-size: cover;
      width: 1600px;
      border: 2px solid white;
      border-radius: 24px 0px 1702px;
      height: 1000px;
      position: fixed;
      z-index: 2;
    }
    </style>