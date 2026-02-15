<template>
    <div >
  
    <div class="w-full h-full flex">
      <SliDer :dataOpenSideBar="OpenSidebar"/>
      <div class="w-full h-full">
      <HaDear :dataOpenSideBar="OpenSidebar" :clickHambuger="slidebar"/>
    </div>
    </div>
  
    </div>
    
  
  </template>
  
  <script>
  import HaDear from '../components/HeaDear.vue'
  import SliDer from '../components/SliDer.vue'
  export default{
    data(){
      return{
        OpenSidebar: true,
      }
    },
    components: {
      HaDear,
      SliDer,
    },
    methods:{
      slidebar(){
        this.OpenSidebar=!this.OpenSidebar;
      }
    },
  }
  </script>