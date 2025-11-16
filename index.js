const Cel = document.getElementById("Cel");
const Far = document.getElementById("Far");
const Kel = document.getElementById("Kel");








Cel.addEventListener("change",()=>{
   Far.value =Math.floor(parseFloat(Cel.value)* 9/5 + 32)
   Kel.value =Math.floor(parseFloat(Cel.value) + 273.15);
   Cel
})

Far.addEventListener("change",()=>{
   Cel.value = Math.floor((parseFloat(Far.value) - 32) / (9/5)) ;
   Kel.value=  Math.floor((parseFloat(Far.value) + 459.67) * 5/9) ; 
})

Kel.addEventListener("change",()=>{
   Cel.value = Math.floor(parseFloat(Kel.value) - 273.15);

   Far.value = Math.floor(parseFloat(Kel.value) * 9/5 - 459.67);
})
