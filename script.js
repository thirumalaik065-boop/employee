let employees=[];

function addEmployee(){

let name=document.getElementById("name").value;
let salary=Number(document.getElementById("salary").value);
let department=document.getElementById("department").value;

if(!name || !salary || !department){

alert("Fill all fields");
return;

}

employees.push({name,salary,department});

alert("Employee Added");

showEmployees();

}

function showEmployees(){

let table="";

employees.forEach(emp=>{

let status=emp.salary>30000?"High":"Low";

table+=`
<tr>
<td>${emp.name}</td>
<td>${emp.salary}</td>
<td>${emp.department}</td>
<td class="${emp.salary>30000?'high':'low'}">${status}</td>
</tr>
`;

});

document.getElementById("tableBody").innerHTML=table;

}

function deleteLast(){

employees.pop();
showEmployees();

}

function deleteFirst(){

employees.shift();
showEmployees();

}

function showAverage(){

let total=employees.reduce((sum,e)=>sum+e.salary,0);
let avg=employees.length?total/employees.length:0;

document.getElementById("output").innerHTML=
"Average Salary : "+avg;

}

function showSalaries(){

let salaries=employees.map(e=>e.salary);

document.getElementById("output").innerHTML=
"Salaries : "+salaries.join(",");

}

function filterSalary(){

let high=employees.filter(e=>e.salary>30000);

document.getElementById("output").innerHTML=
"High Salary Count : "+high.length;

}

function totalSalary(){

let total=employees.reduce((sum,e)=>sum+e.salary,0);

document.getElementById("output").innerHTML=
"Total Salary : "+total;

}

function sumRest(){

let nums=employees.map(e=>e.salary);

let total=(...nums)=>nums.reduce((a,b)=>a+b,0);

document.getElementById("output").innerHTML=
"Sum Using Rest : "+total(...nums);

}

function loadAPI(){

document.getElementById("output").innerHTML="Loading...";

new Promise(resolve=>{

setTimeout(()=>resolve(),2000);

}).then(()=>{

fetch("https://jsonplaceholder.typicode.com/users")

.then(res=>res.json())

.then(data=>{

let text="";

data.slice(0,3).forEach(user=>{

text+=user.name+"<br>";

});

document.getElementById("output").innerHTML=text;

});

});

}