//promise chaianing demo
const bookticket= (msg) => {
    return new Promise ((resolve,reject)=>{
        resolve(msg+"Ticket Booked");
    });
};

const getPopCorn= (msg) => {
    return new Promise((resolve,reject)=>{
        resolve(msg+"PopCorn Obtained");
    });
};

const getcoke = (msg) =>{
    return new Promise((resolve , reject) => {
        resolve(msg+"Ready with chilled coke");
    });
};
//to execute
bookticket().then((result)=>{
    return getPopCorn(result);
}).then((result)=>{
    return getcoke(result);
}).then((result)=>{
    console.log("Wanna go to movie??"+result);
}).catch((error)=>{
    console.log(error);
});

