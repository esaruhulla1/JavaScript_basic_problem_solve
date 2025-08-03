/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var eachPersone = area / 2;
console.log(eachPersone);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
    console.log("Laptop");
} else if (money >= 10000) {
    console.log("Cycle")
} else {
    console.log("Chocolate")
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
var day = 1;
while (day <= lastDay) {
    if (day % 3 === 0) {
        console.log(day + " - " + "medicine");
    } else {
        console.log(day + " - " + "rest");
    }
    day++
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (fileName.endsWith(".pdf") ||
    fileName.endsWith(".docx") ||
    fileName.startsWith("#")
) {
    console.log("Store");
} else {
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here
var studentEmail = student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(studentEmail);



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var currentSalary = startingSalary;
for (var year = 1; year <= experience; year++) {
    currentSalary = currentSalary + (currentSalary * 5 / 100);
}
console.log(currentSalary.toFixed(2));

