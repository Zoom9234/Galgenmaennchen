document.addEventListener("DOMContentLoaded", function(){

    const button = document.getElementById("button");
    const textarea = document.createElement("p");
    let counter = 0;

    button.addEventListener("click", function(){
        counter++;
        textarea.innerText = counter;
        document.body.appendChild(textarea);
    });
});