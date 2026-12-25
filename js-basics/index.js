// Comment: Description is ignored by JS
// console.log('Hello World');
// let name= 'arpit';
//variable names:
/*
1. cannot be a reserved keyword
2. should be meaningful
3. cannot start with a number (example: 1name)
4. they cannot contain a space or hyphen (-)
5. they are case-sensitive
6. declaring multiple variables:
    1.let firstName='Mosh', lastName='Rathore';
    2.let firstName='Mosh';
     and let lastName='Rathore';
 */

// console.log(name);

// const interestRate=0.3;
// console.log(interestRate);
//
// // interestRate=1;
// console.log(interestRate);
//
// let name='Mosh';
// let age=30;
// let isApproved=true;
// let firstName=undefined;
// let selectedColor=null;//in future this variable value can be reassigned to something else

//JavaScript is dynamic Typed language
// console.log(typeof name);
// name=10;
// console.log(typeof name);

// let name= 'Arpit';
// let age=25;
// let person={
//   name:'arpit',
//   age:25
// };
// //Dot Notation
// person.name='John';
// console.log(person.name);
// //Bracket Notation
//
// person['name']='Mary';
// console.log(person.name);

// let selectedColors=['Red','Blue'];
// selectedColors[2]='Green';
// selectedColors[3]=10;
// console.log(selectedColors);
// console.log(typeof selectedColors);
// console.log(selectedColors.length);

// function greet(name,lastName){
//     console.log('Hello! '+name+' '+lastName);
// }
//
// greet('Arpit','Rathore');
// greet('John','Smith');
// greet('Mary','Jane');
//
// function square(number){
//     return number * number;
// }
//
// let number=square(2);
// console.log(number);

//
// function addTwoNumbers(a,b){
//     return a+b;
// }
//
// const result=addTwoNumbers(10,20);
// // console.log(result);
//
// const res=(a,b)=>a+b;
// // console.log(res(10,20));
//
// const users=['Rahul','Asha','Arpit'];
// const filteredResult=users.map(user=>user.toUpperCase());
//
// console.log(filteredResult);

// //Template Literals
// const lastName='Rathore';
// const fullName= 'Arpit '+lastName;
// // console.log(fullName);
//
// const newFullName=`Arpit ${lastName}`;
// console.log(newFullName);
//
// const a=10;
// const b=30;
//
// console.log(`Total is ${a+b}`);

//Objects and destructuring
// const employee={
//     id:101,
//     name:'Arpit',
//     department:'Engineering',
//     salary:50000
// };
// console.log(employee.id);
// console.log(employee.name);
// console.log(employee.department);
// console.log(employee.salary);

// const {name,department,salary}=employee;
// console.log(name);
// console.log(department);
// console.log(salary)

// const users=['Rahul','Asha','Arpit'];
// const filterUsers=users.map(user=>user.toUpperCase());
// //
// // const [second,third]=filterUsers;
// // console.log(second);
// // console.log(third);
//
// console.log(filterUsers);
// function greet([,,third]){
//     console.log(`Hello! ${third}`);
// }
//
// greet(filterUsers);

// const employee={
//     id:101,
//     name:'Arpit',
//     department:'IT',
//     salary:10000000
// };
//
// function greetUser({name}){
//     console.log(`Hello! ${name}`);
// }
//
// greetUser(employee);

//Spread and rest operators
// const employee={
//     name:'Arpit',
//     department:'Engineering'
// };
// const updatedEmployee={
//     ...employee,
//     department: "Development"
// };
// console.log(updatedEmployee);
//
// const numbers=[1,2,3];
// const updatedNumbers=[
//   ...numbers,
//   4
// ];
// console.log(updatedNumbers);

// const employee={
//     id:101,
//     name:'Arpit',
//     department:'IT',
//     salary:10000000
// };
//
// const {id,...remainingEmployeeDetails}=employee;
// console.log(id);
// console.log(remainingEmployeeDetails);

// //Arrays methods: map,filter,find and reduce
// const tickets = [
//     { id: 1, title: "DB latency", severity: "HIGH", open: true },
//     { id: 2, title: "Disk full", severity: "LOW", open: false },
//     { id: 3, title: "API failure", severity: "HIGH", open: true },
//     { id: 4, title: "Login issue", severity: "LOW", open: true }
// ];
//
// const titles=tickets.map(ticket=>ticket.title);
// // console.log(titles);
//
// const openTickets=tickets.filter(ticket=>ticket.open).map(openTicket=>openTicket.id);
// // console.log(openTickets);
//
// const firstOpenTicketId=openTickets.find(openTicketIds=>openTicketIds === 3);
// // console.log(firstOpenTicketId);
//
// const openTicketsCount=tickets.reduce((count,ticket)=>{
//    return ticket.open?count+1:count;
// },0);
// // console.log(openTicketsCount);
//
// const countsBySeverity=tickets.reduce((acc,ticket)=>{
//     acc[ticket.severity]=(acc[ticket.severity] ?? 0)+1;
//     return acc;
// },{});
// console.log(countsBySeverity);

// //Optional Chaining and nullish coalescing
// const employee={
//   name:'Arpit'
// };
// console.log(employee.address?.city);
// console.log(employee.name ?? "Undefined");

// //Difference between ?? and ||
// const a=0 || 10;
// console.log(a);
//
// const b=0 ?? 10;
// console.log(b);
// Why are the results different?
//     - || checks whether the value is falsy.
// - ?? checks whether the value is null or undefined.

// //Ternary Operator
// let status;
// console.log(status);
//
// status=(true)? 'Open':'Close';
// console.log(status);

//Part-2 Immutability
// const incidents=[
//     {id:1,status:'OPEN'},
//     {id:2,status:'CLOSED'}
// ];

// //incorrect approach, made changes directly on original object
// incidents[0].status='IN PROGRESS';
// console.log(incidents);

// const updatedIncidents=incidents.map(incident=>incident.id === 1? {...incident,status:'RESOLVED'}:incident);
// console.log(updatedIncidents);

// const [incidents,setIncidents]=useState([
//     {id:1,status:'OPEN'}
// ]);
//  setIncidents(current=>current.map(incident=>incident.id === 1)?{...incident,status:'RESOLVED'}:incident);
//
// const employee={
//     name:'Arpit',
//     address:{
//         city:'Raipur'
//     }
// };
//
// const updatedObject={
//   ...employee
// };
//
// const immutableObject={
//   ...employee,
//   address:{
//       ...employee.address,
//       city: 'Durg'
//   }
// };
// console.log(immutableObject);
// // console.log(Object.is(employee.address,updatedObject.address));
// console.log(Object.is(employee.address,immutableObject.address));

//Part-3 Modules, Promises and Closures
// import {PAGE_SIZE} from "./constants";
// console.log(PAGE_SIZE);

// const promise=fetch("https://jsonplaceholder.typicode.com/posts/1");
// // console.log(promise);
// promise.then(response=>response.json()).then(data=>console.log(data['userId'])).catch(error=>console.log(error));

async function getIncident(){
    try{
        const response=await fetch("https://jsonplaceholder.typicode.com/posts/1");

        if(!response.ok){
            throw new Error('HTTP error');
        }

        const data=await response.json();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}

const result = await getIncident();
console.log("Waiting to finish");






