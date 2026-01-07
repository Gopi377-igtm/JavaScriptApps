/*const arrow = (a,b,...c)=>{
console.log("First number is:"+a);
console.log("Second number is :"+b);
console.log(c);
};
arrow(10,20,40,50);*/
//Default parameters
const addNums = (a = 20,b = 30) => {
    console.log(a+b);
};
addNums();
