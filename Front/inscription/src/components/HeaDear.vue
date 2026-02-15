<template> 
    <div :class="dataOpenSideBar==true ?'side-visible':'side-close'">
        <div class="w-full bg-gray-400 shadow-xl  bg-gradient-to-r from-gray-800 via-gray-700 to-blue-600 " style="position: fixed; top: 0px;z-index: 1;" >
            <div class="flex justify-between items-center h-[70px]">
                <div class="p-4 cursor-pointer hover-bg-gray-50">
                    <p id="side-bar" style="margin-left: -10px;" class=" rounded-lg p-2 shadow-md sm:hover:!bg-gray-500 "  @click="clickHambuger" ><i class="bi bi-list text-white text-4xl "></i> 
                    </p>
                </div>
            </div>
        </div>
    </div>
    </template>
    <script>
     export default{
        props:{
            dataOpenSideBar:Boolean,
            clickHambuger:Function
        }
     }
    </script>
    <style>
    #side-bar{
    overflow: hidden;
    transform: 300ms;
    }
    .side-visible{
    margin-left:  400px!important;
    transition: 0.2s;
    }
    .side-close{
    margin-left:  50px!important;
    transition: 0.2s;
    }
    </style>
    
        