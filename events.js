function buttonResult(){
    alert("Hi");
}
let btn = document.getElementById("demo");
btn.addEventListener("click",buttonResult);

const arrow = () =>{
    alert("Hi ra mawa");
}
let arrowBtn = document.getElementById("info");
arrowBtn.addEventListener("click",arrow);   
//mouse hover mouse out logic
let h2value = document.getElementById("sample");
const hover = () =>{
   h2value.style.color = "red";
}
const mouseoutLogic = () =>{
    h2value.style.color = " ";
}
h2value.addEventListener("mouseover",hover);
h2value.addEventListener("mouseout",mouseoutLogic);