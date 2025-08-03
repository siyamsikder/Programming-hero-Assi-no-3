/** Problem -01 ( Divide the Asset ) */
var area = 15;
//write your code here

var result = area / 2;
console.log(result);


/** Problem -02 ( Cycle or Laptop ) */
var money = 1;
//write your code here

if (money >= 45000) {
    console.log("Laptop");
}
else if (money >= 10000) {
    console.log("Cycle");
}
else{
    console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 30 ;
//write your code here

var day = 1
while (day <= lastDay && lastDay<=30){
    if(day % 3 === 0){
            console.log(day+ "-medicine");
    }
    else{
        console.log(day+ "-rest");
    }
    day++
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg"
//write your code here

if (fileName.includes("#")) {
    console.log("Store");
}
else if(fileName.includes(".pdf")){
    console.log("Store");
}
else if(fileName.includes(".docx")){
    console.log("Store");
}
else{
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here

var email = student.name + student.roll + '.' + student.department + '@ph.ac.bd';
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var currentSalary = startingSalary;

for (i = 1; i<=experience; i++){
    var increaseSalary = currentSalary / 100 * 5;
    currentSalary =currentSalary + increaseSalary
}

console.log(currentSalary.toFixed(2));