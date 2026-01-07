//Promises code
const bubblegame = new Promise((resolve,reject)=>{
    let number = Math.floor(Math.random()*10)+1;
    if (number>=5){
        resolve("The Gratest number");
    }
    else{
        reject("The Lower number");
    }
});
bubblegame.then((result)=>{
    console.log(result);
})
.catch((result)=>{
    console.log(result);
});