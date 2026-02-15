<template>
    <div>
        <div style="margin-top: 4%; margin-left: 35%;" class="container text-blue-500 text-2xl">
            <h3>Liste de pacours au faculte DEGSS Fianarantsoa</h3>
        </div>
        <div style=" border-radius: 10%; height: 90%;  margin-top: 3%; margin-left: 34%;" class="trans">
            <router-link to="/etudiantL1"  style="   margin-left: 45%; ">
                <div class="droit">
                    <span></span>
                    <h6 class="container2" style="margin-left: 33%;">
                        DROITS
                    </h6>
                </div>
            </router-link><br>
            </div>
            <div style=" border-radius: 10%; height: 90%;  margin-top: 3%; margin-left: 34%; border-radius:8px ;" class="trans">
            <router-link to="/etudiantL1"  style="   margin-left: 45%; " >
                <div class="droit">
                    <span></span>
                    <h6 class="container2" style="margin-left: 15%;">
                        ECONOMIE-GESTION
                    </h6>
                </div>
            </router-link><br>
            </div>
            <div style=" border-radius: 10%; height: 90%;  margin-top: 3%; margin-left: 34%;" class="trans">
            <router-link to="/etudiantL1"  style="   margin-left: 45%; ">
                <div class="droit">
                    <span></span>
                    <h6 class="container2" style="margin-left: 23%;">
                        SIENCE-SOCIALE
                    </h6>
                </div>
            </router-link><br>
            </div>
</div>


  </template>
  
  <script>
    export default{
        props:{
            etudiantAffiche:Function,
        }
    }
  </script>
<style scoped>
#m1:hover{
    width: 262px;
    height: 162px;
    transition:2s;
}
.droit{
    border:1px solid black;
    padding: 5px 20px;
    border-radius: 10px;
    color: black;
    transition: 0.2 ease;
    width: 35rem;
    font-size: 12px;
    position: relative;
    background: transparent;
    overflow: hidden;
    text-decoration: none;
}
.droit:hover{
    transition: 0.5s;
}
.container2{
    font-size: 2rem;
    font-weight: normal;
    transition: transform 0.5s;
}
.trans:hover{
    transform: translateY(-7px);
    transition: 0.5s;
}
span{
    background-color: rgb(112, 161, 247);
    height: 100%;
    width: 0%;
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: -1;
    transition: 0.3s;
}
.droit:hover span{
    width: 100%;
}
</style>
