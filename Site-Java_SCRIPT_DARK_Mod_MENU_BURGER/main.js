const button = document.getElementById("toggle-dark-mode");

button.addEventListener("click", function (){
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")){
    button.innerHTML = "Activer le light mode";
     } else {
    button.innerHTML = "Activer le dark mode";
   }
});


