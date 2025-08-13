//Animacion del menú y del main 
const distanciaPrimero=window.innerHeight*0.35+document.querySelector("#primero").offsetHeight;
const mostrarScroll=()=>{
    console.log(window)
    if(window.scrollY>window.innerHeight*0.5){
        document.querySelector("nav").classList.add("fondoNav")
    }else{
        document.querySelector("nav").classList.remove("fondoNav")
    }

    if(window.scrollY>window.innerHeight*0.1 && window.scrollY<distanciaPrimero){
        document.querySelector("#primero>img").classList.add("aparecerFotoUno")
        document.querySelector("#primero>div").classList.add("aparecerDivUno")
    }
    if(distanciaPrimero<window.scrollY && distanciaPrimero+document.querySelector("#segundo".offsetHeight>window.scrollY)){
        document.querySelector("#segundo>img").classList.add("aparecerFotoDos")
        document.querySelector("#segundo>div").classList.add("aparecerDivDos")
    }
    if(window.scrollY>distanciaPrimero+document.querySelector("#segundo").offsetHeight){
        document.querySelector("#tercero>img").classList.add("aparecerFotoUno")
        document.querySelector("#tercero>div").classList.add("aparecerDivUno")
    }
}

//Controles del video
let video=document.querySelector("video");
let botonPlay=document.querySelector("#play");
let botonPausa=document.querySelector("#pausa");
let p=document.querySelector("#TiempoVideo");
let intervalo; //Variable global que utilizare para guardar el intervalo

botonPlay.addEventListener("click", ()=>{
    video.play();
    //cada 1 segundo actualizamos el tiempo actual del video
    intervalo=setInterval(()=>{
        let tiempoActual=editarDuracion(video.currentTime);
        p.textContent=`${tiempoActual}`;
    },1000)
});

botonPausa.addEventListener("click", ()=>{
    video.pause();
    //pauso el intervalo que actualiza el tiempo actual del video
    clearInterval(intervalo);
});

//Funcion que transforma la duracion de un video/audio en formato minutos:segundos
const editarDuracion=(duracionMultimedia)=>{
    if(duracionMultimedia<60){
        return `00:${duracionMultimedia.toFixed(0)}`;
    }else{
        let minutos=parseInt(duracionMultimedia/60);
        let segundos=parseInt(duracionMultimedia%60);
        return `${minutos}:${segundos}`;
    }
}