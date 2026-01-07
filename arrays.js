//Arrays Explanation
//store dissimilar elements
const demoArray = [10,20,"ramesh","moti"];
    console.log(demoArray);
//Literal syntax
const pname = ["Realme","Samsung","Iphone","Redmi"];
console.log(pname);
//Object Syntax (another way of creating array)
let prices = new Array(10000,200000,500000,22000); 
console.log(prices);
//To get values
console.log(pname[3]);
for(let i=0;i<pname.length;i++){
    console.log(pname[i]);
}
// to remove last element
//concatination
let pnames1 = ["Vivo","Oneplus","AA26","Moto"];
let pnames2 = ["Nokia","LG","Sony","HTC"];
console.log(pnames1. concat(pnames2));