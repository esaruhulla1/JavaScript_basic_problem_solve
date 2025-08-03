/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
var day = 1;
while(day <= lastDay){
    if (day % 3 === 0){
        console.log(day + " - " + "medicine");
    }else{
       console.log(day + " - " + "rest");
    }
    day++

}


// for (let i = 1; i <= lastDay; i++){
//     if(i % 3 === 0){
//         console.log(i + " - " + "medicine");
//     } else{
//         console.log(i + " - " + "rest");
//     }
// }