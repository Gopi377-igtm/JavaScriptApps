var empid = 2001;
console.log(typeof empid); //number
var esalary = 49000.99;
console.log(typeof esalary);
var emobilenumber = 9885645252;
console.log(typeof emobilenumber);
var ename = "John Doe";
console.log(typeof ename); //string
var pemp = false;
console.log(typeof pemp); //boolean
var pf = null;
console.log(typeof pf); //object
var esi ;
console.log(typeof esi); //undefined
var empdesg = ["Developer", "Manager", "Tester"];
console.log(typeof empdesg); //object
var customerinfo = {id:1001, name:"Alice", salary:55000};
console.log(typeof customerinfo); //object
//ES6 New data types
var tcsturnover = BigInt(98765445678987656789);
console.log(typeof tcsturnover); //bigint
var pname = Symbol("Realme");
var pname1 = Symbol("Realme");
console.log(typeof pname); //symbol
console.log(pname == pname1);//false
