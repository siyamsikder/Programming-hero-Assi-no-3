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