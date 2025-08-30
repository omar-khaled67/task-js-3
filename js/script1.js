// //var , let , const
// // "use Strict";
// // console.log(x);
// // var x=10;
// //let can not redeclare  can reassign
// // const can not redeclare and reassign
// let x=10;
// x=9;
// console.log(x);
// function printwelcome()
// {
//     var x=13;
//     console.log(x);
// }
// printwelcome();


// //var arr1=["basem","hasem","omar","khaled"]
// var arr1=[1,2,3,4,5];
// console.log(Math.min(...arr1));//spread

// function sum(x,y,...z)//rest
// {
//     var sum=0;
//     for(i of z)
//     {
//         sum+=i;
//     }
//     sum+=x+y;
//     console.log(x);
//     console.log(y);
//     console.log(z);

//     return sum;
// }

// console.log(sum(15,20,70,9,8,5,44));



//  let employee = {
//      fname:"omar",
//      lname:"khaled",
//      age: 23,
//      salary:1000,

//      fullname : function(){
//         return this .fname+ " "+this.lname;

//     }
// }

// export class Employee {
//     constructor(id,name,email,age,salary){
//         this.id=id;
//         this.name=name;
//         this.email=email;
//         this.age=age;
//         this.salary=salary;
//     }
// }
// export class programmer extends Employee{
//     constructor(id,name,email,age,salary,lang){
//         super(id,name,email,age,salary);
//         this.lang=lang;
//     }
// }

// var emp1=new Employee(1,"omar","",23,1000);
    