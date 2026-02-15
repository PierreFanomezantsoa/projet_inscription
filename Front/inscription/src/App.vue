<template>
  <div >
    <div style="margin-left: 0%; margin-top: 9%; height:auto;">

      <router-view :key="$route.path"/>
      <SliDer/>
    </div>
  </div>

  

</template>

<script>
  import  SliDer from './components/SliDer.vue'
export default{
  data(){
    return{
      OpenSidebar: true,
    }
  },
  components: {
    SliDer
  },
  methods:{
    slidebar(){
      this.OpenSidebar=!this.OpenSidebar;
    }
  },
}
</script>