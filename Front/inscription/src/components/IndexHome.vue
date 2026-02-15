<template>
    <div class="w-screen h-[40px]">
<div style="margin-left: 25%; margin-top: 3.5%; margin-right: 1.5%;" id="carouselExampleCaptions" class="carousel slide carousel-fade bg-gray-800 rounded-lg" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button"  data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active bg-red-500" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <div style="margin-left: 0%;margin-top: -4%;  box-sizing: border-box;" id="homepage3" class="text-4xl text-black fond-blod w-[1260px] h-[680px] rounded">
            
        </div>
      <div class="carousel-caption d-none d-md-block">
      
        <p> faculté de Droit - Economie - Géstion - Sience-sociale</p>
      </div>
    </div>
    <div class="carousel-item ">
      <div style="margin-left: 0%;margin-top: 11%;  box-sizing: border-box;" id="homepage" class="text-4xl text-black fond-blod w-[1260px] h-[680px] rounded">
            <h1 style="margin-left: 15%; margin-top: -14%; padding: 4%; text-shadow: 9px 5px 8px black; color: aliceblue;">
              <span style="margin-left:35%;"> Droit </span>
            </h1>
        </div>
      <div class="carousel-caption d-none d-md-block">
        <h5>Liste etudiant</h5>
        <p>L1 en Droit jusqu'à M2</p>
      </div>
    </div>
    <div class="carousel-item">
      <div style="margin-left: 0%;margin-top: 11%;  box-sizing: border-box;" id="homepage1" class="text-4xl text-black fond-blod w-[1260px] h-[680px] rounded">
            <h1 style="margin-left: 35%; margin-top: -14%; padding: 4%; text-shadow: 9px 5px 8px black; color: aliceblue;">
                 Economie et géstion 
            </h1>
        </div>
      <div class="carousel-caption d-none d-md-block">
        <h5>Liste etudiant</h5>
        <p>L1 en economie et géstion jusqu'à M2</p>
      </div>
    </div>
    <div class="carousel-item">
      <div style="margin-left: 0%;margin-top: 11%;  box-sizing: border-box;" id="homepage2" class="text-4xl text-black fond-blod w-[1260px] h-[680px] rounded">
            <h1 style="margin-left: 35%; margin-top: -14%; padding: 4%; text-shadow: 9px 5px 8px black; color: aliceblue;">
                 Sience Sociale 
            </h1>
        </div>
      <div class="carousel-caption d-none d-md-block">
        <h5>Liste etudiant</h5>
        <p>L1 en sience sociale jusqu'à M2</p>
      </div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div><br>



    </div>
        <div class="w-full h-full flex">
          <SliDer :dataOpenSideBar="OpenSidebar"/>
      </div>
</template>
<script>
import SliDer from '../components/SliDer.vue'
export default{
  data(){
    return{
      OpenSidebar: true,
    }
  },
  components: {
    SliDer,
  },
  methods:{
    slidebar(){
      this.OpenSidebar=!this.OpenSidebar;
    }
  },
}
</script>
<style scoped>
#form{
    margin-left: 300px;
    max-width: 40%;
    margin-top: 160px;
}
#homepage{
  background-image:linear-gradient(transparent,rgba(45, 45, 47, 0.75)), url(../assets/icons/droit12.jpg);
  background-size:cover;
}
#homepage1{
  background-image:linear-gradient(transparent,rgba(45, 45, 47, 0.75)), url(../assets/icons/formation.jpeg);
  background-size:cover;
}
#homepage2{
  background-image:linear-gradient(transparent,rgba(45, 45, 47, 0.75)), url(../assets/icons/socialy.jpg);
  background-size:cover;
}
#homepage3{
  background-image:linear-gradient(transparent,rgba(45, 45, 47, 0.75)), url(../assets/icons/inversite.jpg);
  background-size:cover;
}
</style>