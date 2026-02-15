<template>
    <div  style="position: fixed; z-index: 1;">
        <v-app>
            <v-navigation-drawer style="margin-top: 5%;" width="410%" class="h-screen bg-gray-600">
    
                <v-card
                  class="mx-auto bg-gray-600 overflow-auto "
                  width="410"
                  height="740"
                 style="position: fixed;"
                >
                  <v-list v-model:opened="open" class="bg-gray-600  text-white" >
                    <router-link to="/indexHome">
                        <v-list-item class="text-1xl bg-gray-600 hover:!bg-gray-500 hover:rounded-lg"    style="margin-top: 5%;" height="47"  prepend-icon="mdi-home" title="Home"></v-list-item>
                    </router-link>
                    <router-link to="/droit_insciption">
                        <v-list-item class="text-1xl bg-gray-600 hover:!bg-gray-500 hover:rounded-lg"    style="margin-top: 0%;" height="47"  prepend-icon="mdi-account-multiple-plus" title="Nouveau Etudiant "></v-list-item>
                    </router-link>
                      <router-link to="/annee">
                        <v-list-item class="text-1xl bg-gray-600 hover:!bg-gray-500 hover:rounded-lg"    style="margin-top: 0%;" height="47"  prepend-icon="mdi-calendar-edit" title="Création Année "></v-list-item>
                    </router-link>
                    <router-link to="/parcours" style="display: none;">
                        <v-list-item class="text-1xl bg-gray-600 hover:!bg-gray-500 hover:rounded-lg"    style="margin-top: 0%;" height="47"  prepend-icon="mdi-parking" title="Ajout Parcours"></v-list-item>
                    </router-link>
                    <v-list-group value="Users" class="bg-gray-600" style="margin-top: 2%;" >
                      <template v-slot:activator="{ props }">
                        <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white text-1xl"
                          v-bind="props"
                          prepend-icon="mdi-format-list-numbered"
                          title="Mention"
                        ></v-list-item>
                      </template>

                      <v-list-group value="Droit">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-scale-balance"
                            title="Droit"
                          ></v-list-item>
                        </template>
                        <v-list-group value="ClassiqueDroit">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Classique"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in   Droit1" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact><v-list class=" hover:!bg-gray-500 hover:rounded-lg text-white ">{{ admin.title }}</v-list> </router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="Droit_classique">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in  L3droit" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact><v-list class=" hover:!bg-gray-500 hover:rounded-lg text-white ">{{ admin.title }}</v-list></router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1Droit_classique">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in  M1droit_classic" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact><v-list  class=" hover:!bg-gray-500 hover:rounded-lg text-white ">{{ admin.title }}</v-list></router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2Droit_classique">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in  M2droit_classic" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact><v-list class=" hover:!bg-gray-500 hover:rounded-lg text-white ">{{ admin.title }}</v-list></router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>
                        <!--Etudiant -->
                        <v-list-group value="Droit_Hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Hybride"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in Droit1_hybride" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="L3Droit_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in L3droit_hybride" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1Droit_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M1droit_hybride" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{  admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2droit_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M2droit_hybride" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>

                      </v-list-group>

                  <!--Etudiant economie gestion  -->
                      <v-list-group value="Admin">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-alpha-e-box "
                            title="Economie-gestion"
                          ></v-list-item>
                        </template>
                        <v-list-group value="Classique">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Classique"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in Economie" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="Gestion">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in L3E" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1Gestion">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M1E" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{  admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2Gestion">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M2E" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>
                        <!--Etudiant -->
                        <v-list-group value="Hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Hybride"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in Economie1" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="Gestion1">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in L3E1" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1Gestion1">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M1E1" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{  admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2Gestion1">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in M2E1" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>

                      </v-list-group>

                      <!--Etudiant sience sociale -->
                   
                      <v-list-group value="Sience">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-account-group "
                            title="Sience Sociale"
                          ></v-list-item>
                        </template>
                        <v-list-group value="Classique1">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Classique"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in Sociales" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="sience_classic">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesL1_classic" :key="i" :prepend-icon="admin.icon" class="text-white  " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="L3sience_classic">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesL3_classic" :key="i" :prepend-icon="admin.icon" class="text-white  " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1sience_classic">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesM1_classic" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{  admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2sience_classic">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesM2_classic" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>
                        <!--Etudiant -->
                        <v-list-group value="sience_Hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            title="Hybride"
                          ></v-list-item>
                        </template>
                        <v-list-item v-for="(admin, i) in  Sociales_hybride" :key="i" :prepend-icon="admin.icon" class="text-white ">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                          <!--Liste etudiant depuit L3-->
                          <v-list-group value="L2sience_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesL1_hybride" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                      <v-list-group value="L3sience_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="L3"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesL3_hybride" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        
                      <v-list-group value="M1sience_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M1"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesM1_hybride" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{  admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>

                      <v-list-group value="M2sience_hybride">
                        <template v-slot:activator="{ props }">
                          <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-white "
                            v-bind="props"
                            prepend-icon="mdi-record"
                            title="M2"
                          ></v-list-item>
                        </template>
              
                        <v-list-item v-for="(admin, i) in SocialesM2_hybride" :key="i" :prepend-icon="admin.icon" class="text-white " style="font-size: 85%;">
                            <router-link  :to="admin.path" exact>{{ admin.title }}</router-link>
                        </v-list-item>
                      </v-list-group>
                        </v-list-group>

                      </v-list-group>

                    </v-list-group>
                    <v-list-item class=" hover:!bg-gray-500 hover:rounded-lg text-red-300 " @click=" quiter()" prepend-icon="mdi-power" >
                   <span class="text-white">Deconnection</span>
                    </v-list-item>
                  </v-list>
                </v-card>
            </v-navigation-drawer>
            <v-app-bar  style="background-color: #696a80; box-shadow: 4px 5px 7px rgb(100, 106, 110);position: fixed; z-index: 2; left: 0%; " height="85" dark>
            
                    <v-avatar style="margin-left: 4%;" size="62">
                      <v-img src="../assets/icons/logo-degs.jpg"></v-img>
                    </v-avatar>
                   
                    <v-toolbar-title  style="width: 100%; margin-left: 25%; text-shadow: -1px 0 wheat, 0 1px yellow , 0 -1px teal;" class="ml-64 pl-4 text-white">
                        Université de Fianarantsoa Faculte DEGSS
                    </v-toolbar-title>
                    <v-spacer></v-spacer>
                    <v-btn icon class="text-white">
                      <router-link to="/droit_insciption">
                        <v-icon>mdi-account-multiple-plus</v-icon>
                      </router-link>
                    </v-btn>
            
            </v-app-bar>
        </v-app>
    </div>
  </template>
   <style>
  .router-link-active{
    color:rgb(31, 201, 201);
    font-size: 20;
    border-radius: 14px;
  }
  .v-list-active{
    color: rgb(42, 209, 209);
    background-color: gainsboro;
  }
  .v-list-group-active{
    color: rgb(59, 204, 204);
  }
  .border2{
    border-left: 1px solid turquoise;
  }
  </style>
  <script>
    export default {
      methods:{
        quiter(){
         this.$router.push('/');
         document.isAuthantifacte=false;
        }
      },
      data: () => ({
        open: ['Users'],
        Economie: [
        { title: 'L1', icon: 'mdi-record', path: '/L1/Eco-ge/Classique/Tronc-commun' },
        { title: 'L2', icon: 'mdi-record', path: '/L2/Eco-ge/Classique/Tronc-commun' },
        ],
        L3E: [
        { title: 'Economie', icon: 'mdi-record', path: '/L3/Eco-ge/Classique/Economie' },
        { title: 'Gestion', icon: 'mdi-record', path:'/L3/Eco-ge/Classique/Gestion' },
        ],
        M1E: [
        { title: 'FC', icon: 'mdi-record', path: '/M1/Eco-ge/Classique/FC' },
        { title: 'ME', icon: 'mdi-record', path: '/M1/Eco-ge/Classique/ME' },
        { title: 'Economie', icon: 'mdi-record', path: '/M1/Eco-ge/Classique/Economie' },
        ],
        M2E: [
        { title: 'FC', icon: 'mdi-record', path: '/M2/Eco-ge/Classique/FC' },
        { title: 'ME', icon: 'mdi-record', path: '/M2/Eco-ge/Classique/ME' },
        { title: 'Economie', icon: 'mdi-record', path: '/M2/Eco-ge/Classique/Economie' },
        ],
        /*Economie-gestion mode hybride */

        Economie1: [
        { title: 'L1', icon: 'mdi-record', path: '/hybride/L1/Eco-ge/Hybride/Tronc-commun/api' },
        { title: 'L2', icon: 'mdi-record', path: '/hybride/L2/Eco-ge/Hybride/Tronc-commun/api' },
        ],
        L3E1: [
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/L3/Eco-ge/Hybride/Economie/api' },
        { title: 'Gestion', icon: 'mdi-record', path:'/hybride/L3/Eco-ge/Hybride/Gestion/api'},
        ],
        M1E1: [
        { title: 'FC', icon: 'mdi-record', path: '/hybride/M1/Eco-ge/Hybride/FC/api' },
        { title: 'ME', icon: 'mdi-record', path: '/hybride/M1/Eco-ge/Hybride/ME/api'},
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/M1/Eco-ge/Hybride/Economie/api' },
        ],
        M2E1: [
        { title: 'FC', icon: 'mdi-record', path: '/hybride/M2/Eco-ge/Hybride/FC/api' },
        { title: 'ME', icon: 'mdi-record', path: '/hybride/M2/Eco-ge/Hybride/ME/api'},
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/M2/Eco-ge/Hybride/Economie/api' },
        ],
        /*droit L1 - L2  et L3-M1-M2*/
        Droit1: [
        { title: 'L1', icon: 'mdi-record', path: '/L1/Droit/Classique/Tronc-commun' },
        { title: 'L2', icon: 'mdi-record', path: '/L2/Droit/Classique/Tronc-commun' },
        ],

        L3droit:[
        { title: 'Privé', icon: 'mdi-record', path: '/L3/Droit/Classique/Privé' },
        { title: 'Public', icon: 'mdi-record', path:'/L3/Droit/Classique/Publique' },
        { title: 'DGE', icon: 'mdi-record', path: '/L3/Droit/Classique/DGE' },
        ],
        M1droit_classic:[
        { title: 'Privé', icon: 'mdi-record', path: '/M1/Droit/Classique/Privé' },
        { title: 'Public', icon: 'mdi-record', path: '/M1/Droit/Classique/Publique' },
        { title: 'DGE', icon: 'mdi-record', path: '/M1/Droit/Classique/DGE' },
        ],
        M2droit_classic:[
        { title: 'Privé', icon: 'mdi-record', path: '/M2/Droit/Classique/Privé' },
        { title: 'Public', icon: 'mdi-record', path: '/M2/Droit/Classique/Publique' },
        { title: 'DGE', icon: 'mdi-record', path: '/M2/Droit/Classique/DGE' },
        ],
             /*droit L1 - L2  et L3-M1-M2*/
             Droit1_hybride: [
        { title: 'L1', icon: 'mdi-record', path: '/hybride/L1/Droit/Hybride/Tronc-commun/api' },
        { title: 'L2', icon: 'mdi-record', path: '/hybride/L2/Droit/Hybride/Tronc-commun/api' },
        ],

        L3droit_hybride:[
        { title: 'Privé', icon: 'mdi-record', path: '/hybride/L3/Droit/Hybride/Privé/api' },
        { title: 'Public', icon: 'mdi-record', path:'/hybride/L3/Droit/Hybride/Publique/api' },
        { title: 'DGE', icon: 'mdi-record', path: '/hybride/L3/Droit/Hybride/DGE/api'}
        ],
        M1droit_hybride:[
        { title: 'Privé', icon: 'mdi-record', path: '/hybride/M1/Droit/Hybride/Privé/api' },
        { title: 'Public', icon: 'mdi-record', path:'/hybride/M1/Droit/Hybride/Publique/api' },
        { title: 'DGE', icon: 'mdi-record', path: '/hybride/M1/Droit/Hybride/DGE/api'}
        ],
        M2droit_hybride:[
        { title: 'Privé', icon: 'mdi-record', path: '/hybride/M2/Droit/Hybride/Privé/api' },
        { title: 'Public', icon: 'mdi-record', path:'/hybride/M2/Droit/Hybride/Publique/api' },
        { title: 'DGE', icon: 'mdi-record', path: '/hybride/M2/Droit/Hybride/DGE/api'}
        ],
        /*sience sociale classique */
        Sociales: [
        { title: 'L1', icon: 'mdi-record', path: '/L1/Sience-sociale/Classique/Tronc-commun' },
        ],
        SocialesL1_classic: [
        { title: 'Politique', icon: 'mdi-record', path: '/L2/Sience-sociale/Classique/Politique' },
        { title: 'environement', icon: 'mdi-record', path: '/L2/Sience-sociale/Classique/Environement' },
        { title: 'Economie', icon: 'mdi-record', path: '/L2/Sience-sociale/Classique/Economie' },
        ],
        SocialesL3_classic: [
        { title: 'Politique', icon: 'mdi-record', path: '/L3/Sience-sociale/Classique/Politique' },
        { title: 'environement', icon: 'mdi-record', path: '/L3/Sience-sociale/Classique/Environement' },
        { title: 'Economie', icon: 'mdi-record', path: '/L3/Sience-sociale/Classique/Economie' },
        ],
        SocialesM1_classic: [
        { title: 'Politique', icon: 'mdi-record', path: '/M1/Sience-sociale/Classique/Politique' },
        { title: 'environement', icon: 'mdi-record', path: '/M1/Sience-sociale/Classique/Environement' },
        { title: 'Economie', icon: 'mdi-record', path: '/M1/Sience-sociale/Classique/Economie' },
        ],
        SocialesM2_classic: [
        { title: 'Politique', icon: 'mdi-record', path: '/M2/Sience-sociale/Classique/Politique' },
        { title: 'environement', icon: 'mdi-record', path: '/M2/Sience-sociale/Classique/Environement' },
        { title: 'Economie', icon: 'mdi-record', path: '/M2/Sience-sociale/Classique/Economie' },
        ],
           /*sience sociale Hybride */

           Sociales_hybride: [
        { title: 'L1', icon: 'mdi-record', path: '/hybride/L1/Sience-sociale/Hybride/Tronc-commun/api'},
        ],
        SocialesL1_hybride: [
        { title: 'Politique', icon: 'mdi-record', path: '/hybride/L2/Sience-sociale/Hybride/Politique/api' },
        { title: 'environement', icon: 'mdi-record', path: '/hybride/L2/Sience-sociale/Hybride/Environement/api' },
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/L2/Sience-sociale/Hybride/Economie/api' },
        ],
        SocialesL3_hybride: [
        { title: 'Politique', icon: 'mdi-record', path: '/hybride/L3/Sience-sociale/Hybride/Politique/api' },
        { title: 'environement', icon: 'mdi-record', path: '/hybride/L3/Sience-sociale/Hybride/Environement/api' },
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/L3/Sience-sociale/Hybride/Economie/api' },
        ],
        SocialesM1_hybride: [
        { title: 'Politique', icon: 'mdi-record', path: '/hybride/M1/Sience-sociale/Hybride/Politique/api' },
        { title: 'environement', icon: 'mdi-record', path: '/hybride/M1/Sience-sociale/Hybride/Environement/api' },
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/M1/Sience-sociale/Hybride/Economie/api' },
        ],
        SocialesM2_hybride: [
        { title: 'Politique', icon: 'mdi-record', path: '/hybride/M2/Sience-sociale/Hybride/Politique/api' },
        { title: 'environement', icon: 'mdi-record', path: '/hybride/M2/Sience-sociale/Hybride/Environement/api' },
        { title: 'Economie', icon: 'mdi-record', path: '/hybride/M2/Sience-sociale/Hybride/Economie/api' },
        ],
      }),
    }
  </script>
 
    