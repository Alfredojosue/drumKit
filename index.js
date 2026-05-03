//funcion para el evento del teclado
// se crea una variable el cual es igual al querySelector de la clase drum y .lenght es para contar

//*****************DECTECCCION DE BOTON */
var numberButton = document.querySelectorAll(".drum").length;
// por medio de un ciclo ,  inicializamos la variable numberButton que se habia declarado anteriormente
for (var i = 0; i < numberButton; i++) {
  //nuevamente utilizamos el querySelector y llamamos la clase drum, lo adicionamos a una matriz en el cual es n veces desde la variable creada, anexamos el evento del mause , paramtero y un funcion anonima con un alert
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    //cambiamos la propiedad del color cuando presionamos un botin
    //this.style.color = "white";
    //se crea una varible en donde se alamcena el valor de button
    var buttonInnerHTML = this.innerHTML;
    takeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
  });
}
//*********DETECCION DE TECLADO**** */
 document.addEventListener("keypress", function(event){
    takeSound(event.key);
    buttonAnimation(event.key);
 });

function takeSound(key) {
        switch (key) {
          case "w":
            var tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
            break;
          case "a":
            var tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
            break;
          case "s":
            var tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
            break;
          case "d":
            var tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
            break;
          case "j":
            var snare = new Audio("sounds/snare.mp3");
            snare.play();
            break;
          case "k":
            var crash = new Audio("sounds/crash.mp3");
            crash.play();
            break;
          case "l":
            var kick = new Audio("sounds/kick-bass.mp3");
            kick.play();
            break;
          default:
            console.log(buttonInnerHTML);
        }
  }
function buttonAnimation(currentKey){
   var activeButton = document.querySelector( "." + currentKey)
   activeButton.classList.add("pressed");

   setTimeout(function(){
    activeButton.classList.remove("pressed")
   }, 100);
}