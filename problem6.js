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

