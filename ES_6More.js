//Multi line strings
let desc = `One of the top college in AP 
More recuripments,
Many Activites`;
console.log(desc);
//string interpolation
let firstname = "Gopichand";
let lastname = "Madem";
console.log(`${firstname} ${lastname}`);
//array destructuring
let p_names = ["Realme","LG","Vivo"];
let [brand1,brand2,brand3] = p_names;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieInfo = {
    Name : "Bahubali",
    Director:"SS Rajamouli",
    Producer:"Shobu"
};
let {Name,Director,Producer} = movieInfo;
console.log(Name);
console.log(Director);
console.log(Producer);

