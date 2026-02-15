import { createRouter, createWebHistory } from 'vue-router'
import etudiantsEdit from '../components/HelloWorld.vue'
import HomeView from '../views/HomeView.vue'
import etudiant from '../views/EtudiantView.vue'
import lettreAnime from '../views/Accueil/PremierPage.vue'
import inscription from '../views/InscriptionEtudiant.vue'
import L1Droit from '../components/EtudiantClassique/EtudiantL1.vue'
import Hybride from '../components/EtudiantHybride/EtudiantL1.vue'

import droit_insciption from "../components/DroitInscrit.vue"

import indexHome from "../components/IndexHome.vue"

import  parcours from "../components/parcours/ParcoursEtudiant.vue"
import annee from "../components/parcours/Annee_Univ.vue"

import createLogin from "../views/Accueil/CreateLogin.vue"
import oublier from "../views/Accueil/OublierMot.vue"
import store from '../store/store'


const routes = [
  {
    path: '/home',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/annee',
    name: 'annee',
    component: annee,
  },
  {
    path: '/parcours',
    name: 'parcours',
    component: parcours,
  },
  {
    path: '/oublier/:pseudo/edit',
    name: 'oublier',
    component: oublier,
  },
  {
    path: '/createLogin',
    name: 'createLogin',
    component: createLogin,
  },
  {
    path: '/droit_insciption',
    name: 'droit_insciption',
    component: droit_insciption,
  },
  {
    path: '/indexHome',
    name: 'indexHome',
    component: indexHome,
  },
  {
    path: '/:var1/:var2/:var3/:var4',
    name: 'L1Droit',
    component: L1Droit,
  },
  {
    path: '/hybride/:var1/:var2/:var3/:var4/api',
    name: 'Hybride',
    component: Hybride,
  },
   {
    path: '/inscription',
    name: 'inscription',
    component: inscription,
  },
  {
    path: '/',
    name: 'lettreAnime',
    component: lettreAnime,
  },
  {
    path: '/etudiant',
    name: 'etudiant',
    component: etudiant,
  }, 
  {
    path: '/etudiants/:id/edit',
    name: 'etudiantsEdit',
    component: etudiantsEdit,
  }

]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})
document.isAuthantifacte=false;
router.beforeEach((to)=>{
  console.log(to);
  if(to.name==undefined){
    return '/'
  }
  else if(to.name==lettreAnime){
    return '/'
  } else if(to.path=='/indexHome' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.path=='/parcours' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.path=='/etudiant' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.path=='/annee' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.path=='/droit_insciption' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.name=='L1Droit' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.name=='Hybride' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.name=='oublier' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.name=='createLogin' && document.isAuthantifacte==false){
    return '/'
  }
  else if(to.path=='/home' && document.isAuthantifacte==false){
    return '/'
  }
  console.log(store.state.auth)
  console.log(store.state.auth.pseudo)

})


export default router
