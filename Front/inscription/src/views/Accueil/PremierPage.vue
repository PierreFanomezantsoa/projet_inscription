<template >
  <div class="w-[15555px] h-[1300px] " id="auth" style="position: fixed; margin-top: -25%;z-index: 4;">
    <div style="margin-left: 65%; margin-top:300px;   position: fixed;
    z-index: 3; top: -55%; width: 67%;">
    </div>
    <div  >
    
      <div  style="margin-top: 6%; width: 35%; margin-left:32% ; height: 71%; padding: 1%; top:2% ; box-shadow: 8px  4px 9px 9px #28282b;" id="authentifie">
        <span class="met"></span>
        <v-avatar size="73" style="margin-top: 2%; margin-left: 40%; border: 1px solid #a1a6ce;">
                    <v-img src="../../assets/icons/logo-degs.jpg">
  
                    </v-img>
                  </v-avatar>
        <div class="mb-5 ml-8 mt-4 mr-2 text-white">
          <div>
            <span style="margin-left: 20%; color:rgb(194, 165, 39);">{{ message }}</span>
          </div>
          <v-text-field  density="compact" prepend-inner-icon="mdi-account"  type="text" placeholder="Pseudo ....." v-model="pseudo" style=" margin-top: 2%; height: 43px; color: #b9bbcc;" class="text-black  rounded-lg" variant="outlined"></v-text-field><br>
          <span style="margin-left: 20%; margin-top:19%; color:rgb(194, 165, 39);">{{ message1 }}</span>
          <div class="error" style="color:rgb(194, 165, 39);" v-if="errors.mot_passe">{{ errors.mot_passe }}</div>
          <v-text-field     :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
        :type="visible ? 'text' : 'password'"
        density="compact"
        placeholder="Enter your password ...."
        prepend-inner-icon="mdi-lock-outline"
        variant="outlined"
        @click:append-inner="visible = !visible"   style="height: 43px; color: #b9bbcc;" v-model="mot_passe"  class="text-black rounded-lg "></v-text-field><br><br>
          <button type="button" class="btn btn-success bg-green-600 text-2xl" @click="modepasse()" style="margin-left: 20%; width: 55%;height: 14%;"> Se connécter &nbsp;<i class="bi bi-arrow-right-square"></i></button><br><br>
          <button v-on:click="oublier = !oublier " style="margin-left: 30%;">Mot de passe  oublier?</button>
          <Transition>
            <div v-if="oublier" style="margin-top:-6%;">
              <v-text-field  density="compact" prepend-inner-icon="mdi-account"  type="text" placeholder="Entre votre Pseudo ....." v-model="mod.oublier1.pseudo" style=" margin-top: 8%; color: white;" class="text-gray-900 ml-10 mr-10" variant="outlined"></v-text-field>
              <button  v-if=" this.mod.oublier1.pseudo !=''" class="btn btn-primary" style="margin-left: 39%;margin-top: -3%;" @click="change_mode()">change</button>
            </div>
          </Transition>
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
      oublier:false,
      invisible:true,
      datenaiss:'',
      num3:'',
      message:'',
      errors:[], 
      pseudo:'',
      mot_passe:'',
      message1:'',
      modepasse1:{
        pseudo:'',
        mot_passe:'',
      },
      mod:{
        oublier1:{
          pseudo:'',
        },
        pseudo:'',
        mot_passe:'',
      },
    }
  },
  mounted(){
    this.message="";
    this.message1="";
  },
  methods:{
    oublier1(){
      this.oublier=!this.oublier;
    },
   async change_mode(){
      await axios.post(`http://localhost:3000/securite/${this.mod.oublier1.pseudo}/edit`).then(res=>{
                      this.num3=res.data;
                      this.etudiant=this.num3.pseudo;
                      this.mod_incorrecte=this.num3.mot_passe;
                      console.log(this.etudiant)
                    }).catch(function(error){
                      console.error('erreur de connection !',error)
                    })
                    if(this.mod.oublier1.pseudo !=this.etudiant){
                      toast.warning(`Desolé cette pseudo :  ${this.mod.oublier1.pseudo} \n n'existe pas !`,{
                            theme: 'colored',
                            autoClose:6500,
                            position: toast.POSITION.TOP_CENTER,
                          })
                    }else{
                      this.$router.push({path:`/oublier/${this.mod.oublier1.pseudo}/edit`});
                      document.isAuthantifacte=true;
                    }
    },
    async modepasse(){
      if(this.pseudo =='' && this.mot_passe == ""){
        toast.warning('S \' il vous plait veuillez saissir pseudo et mot de passe !',{
                              theme: 'colored',
                              autoClose:7000,
                              position: toast.POSITION.TOP_CENTER,
                            })
      }else{
      console.log('Connécte ')

      await axios.post(`http://localhost:3000/securite/${this.pseudo}/edit`).then(res=>{
                      this.num3=res.data;
                      this.etudiant=this.num3.pseudo;
                      this.mod_incorrecte=this.num3.mot_passe;
                      console.log(this.etudiant)
                    }).catch(function(error){
                      console.error('erreur de connection !',error)
                    })
                    if(this.num3 !='' && this.mot_passe == this.mod_incorrecte){
                        this.$router.push({name:'indexHome'})
                         document.isAuthantifacte=true;
                    }else{
                      if(this.pseudo ==this.etudiant){
                        this.message1='Mot passe incorrecte !'
                        this.message="";
                      }else if(this.mot_passe !=this.mod_incorrecte){
                        this.message='Pseudo incorrecte !'
                        this.message1="";
                      }else{
                        toast.warning('Erreur de connection !',{
                            theme: 'colored',
                            autoClose:3000,
                            position: toast.POSITION.TOP_CENTER,
                          })
                      }
                    }
      }
      }
    
  },
}
  </script>
  <style>
  #met{
    background-color: rgb(69, 180, 145);
  }
  #auth{
    background-color: #42455a;
  }
  .met{
    background: rgba(28, 111, 159, 0.608);
    height: 0%;
    width: 100%;
    border-radius: 25px;
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: -1;
    transition: 0.6s;
  }
  #authentifie{
    border: 1px solid #a1a6cd;
    border-radius: 15px;
    padding-top: 4%;
    background: #a1a6ce;
    position: fixed;
    z-index: 3;


    width: 200px;
    padding: 2px;
    border-radius: 25px;
    font-weight: bold;
    border: 2px solid #b1ddee;
    background: transparent;
    color: #fff;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  #authentifie:hover .met{
    height: 100%;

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
  .route{
    font-size: 15px;
  }
  .utilisateur li {
    display:inline-flex;
    color: whitesmoke;
    margin: 2%;
    cursor: pointer;
    font-size: 25px;
  }
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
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