
//############Basic
class Counter {

    constructor(){
        this.time = null;
        this.count = 0;
    }


    start(){
        this.time = setInterval(()=>{
            console.log(`Count: ${this.count}`);
            this.count++;
        },1000);
    }

    startWithTraditionalFunction(){
        let v = this;
        this.time = setInterval(function(){
            v.count++;
            console.log(`Count: ${v.count}`);
        },1000);
    }
}


const counter = new Counter();

//counter.start();
//counter.startWithTraditionalFunction();

//#################### Destructuring extracts values
const user = {
    name: 'John Doe',
    age: 30,
    email: 'john@example.com',
    address: {
        city: 'New York',
        country: 'USA'
    }
};

const { address, email} = user;
const  {name:fName} = user;
// console.log(address,fName);

const {address:{city}} = user;
// console.log('City name is',city);

const {phone = 'N/A'} = user;
// console.log(phone);

//########## Function parameter destructuring ############


function createUser({name,age,address= ''}){
    return{
        firstName: name,
        age,
        address,
        date: new Date().toISOString()
    }
}

const newStudent = createUser({
    name:'Ibrahim',
    age:33
});

//console.log(newStudent);

//########## Spread operator ################

const a1 = [1,2,3];
const a2 =[4,5,6];
const a = [...a1,...a2];
// console.log(a);

const studentCourseList = {
    course:"Germany",
    studentList:{
        ...newStudent,
        total:344,
        date: new Date().toISOString()
    }
}

const sum = (...arg)=>{
        return arg.reduce((t,a)=>t+a,0);
};
// console.log(studentCourseList);

//console.log('sum=> ',sum(1,2,3,4,5,6));

//############## Callback pattern

const fs = require('fs');

function readFileCallback(txt,callback){

    fs.readFile(txt,'utf-8',(err,data)=>{
        if(err){
            callback(err,null);
        }else{
            callback(null,data);
        }
    });
}



//############## Promise pattern

function readFilePromise(path){
        return new Promise((resolve,reject)=>{
            fs.readFile(path,'utf8',(err,data)=>{
                if(err){
                    console.log(err);
                }else{
                    console.log('promise',data);
                }
            });
        });
}

// readFileCallback('test.txt',(err,data)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log('callback',data);
//     }
// });
// readFilePromise('test.txt');
class DB {

    fetchUser(id){
            return new Promise((resolve,reject)=>{
               const timeOutId = setTimeout(()=>{
                    if(id>0){   
                         resolve({
                                id,
                                email:`${id}@test.com`
                            });
                    }else{
                        reject(new Error("user not found"));
                    }
               },3000);
            });
    }
}

const db = new DB();
db.fetchUser(3).then(data=>{
    console.log(data);
}).catch(e=>{
    console.log(e);
});
//############## Async/Await Pattern
const printUser = async (id)=>{
    const dataUserInfo = await db.fetchUser(id);
    console.log(dataUserInfo);

}
printUser(3);
console.log('next line')