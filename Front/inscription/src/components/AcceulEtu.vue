<template>
    <div id="premierPage">
      <div class="container1" style=" margin-left: 20%;">
        <h1 class="text-blue-800">
        {{ typeValue }}
        </h1>
      </div>
    </div>
  </template>
  
  <script>
  
  export default {
    data(){
      return{
        typeValue:'',
        typeStatus:false,
        typeArray:['Bienvenue sur inscription des Etudiant '],
        typingSpeed:200,
        earsingSpeed:100,
        newTextDeplay:200,
        typeArrayIndex:0,
        charIndex:0,
      }
    },
    methods:{
      sliderText(){
        if(this.charIndex <this.typeArray[this.typeArrayIndex].length){
          if(!this.typeStatus)
          this.typeStatus=true;
          this.typeValue +=this.typeArray[this.typeArrayIndex].charAt(this.charIndex);
          this.charIndex +=1;
          setTimeout(this.sliderText,this.newTextDeplay);
        }else{
          this.typeStatus=false;
        }
      }
    },
    created(){
      setTimeout(this.sliderText,this.newTextDeplay + 200)
    }
  }
  </script>
  <style>
  .container1{
    font-size: 2rem;
    font-weight: normal;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  </style>
  