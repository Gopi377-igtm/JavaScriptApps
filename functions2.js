//objects in js
const movieinfo = {
  moviename: "akhanda 2",
  hero: "balayya babu",
  director: "boyapati",
};

//how to get director name only
console.log(movieinfo.director);
console.log(movieinfo["hero"]);

for (let info in movieinfo) {
  console.log(movieinfo[info]);
}
//ES6+ NEW FEATURES
//object.keys

Object.keys(movieinfo).forEach((key) => {
  console.log(key);
});

//to get only values
Object.values(movieinfo).forEach((value) => {
  console.log(value);
});

//to get keys and values
Object.entries(movieinfo).forEach((entry)=>{
    console.log(entry[0]+" "+entry[1]);
});
//for of
for (let[info,infovalue] of Object.entries (movieinfo)){
    console.log(info+""+infovalue);
}
//commented one
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj. cars[0].models);
//cart objects
const placedorder={
    products : [
        {pid:1001,pname:"Drone",price:600000},
        {pid:1002,pname:"AC",price:150000},   
    ],
    address:{
        street:"MG road",
        city:"HYD",
        Pincode:520017,
    },
    userinfo:{
        uid:10021,
        uname:"Mahesh",
    },
};
console.log(placedorder.userinfo . uname);
