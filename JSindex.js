//Animacion del menú y de las opciones
const mostrarScroll=()=>{
    console.log(window)
    if(window.scrollY>window.innerHeight*0.5){
        document.querySelector("nav").classList.add("fondoNav")
        document.querySelector("#opcionUno").classList.add("apareceIzq")
        document.querySelector("#opcionDos").classList.add("apareceDer")
    }else{
        document.querySelector("nav").classList.remove("fondoNav")
    }
}