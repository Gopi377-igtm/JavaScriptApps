//async await logic
//Promises demo
const movieresult = () =>{
    return new Promise((resolve , reject)=>{
        let rating = 3.5;
        if(rating>4){
            resolve("Good Movie");
        }
        else{
            reject("waste movie");
        }
    });
};
const result = async()=>{
    try{
        const res = await movieresult();
        console.log(result);
    }catch(error){
        console.log(error);
    }
    
}
    
 
