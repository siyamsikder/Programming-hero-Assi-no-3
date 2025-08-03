// /** Problem -02 ( Cycle or Laptop ) */
// var money = 1;
// //write your code here

// if (money >= 45000) {
//     console.log("Laptop");
// }
// else if (money >= 10000) {
//     console.log("Cycle");
// }
// else{
//     console.log("Chocolate");
// }


const fileNames = [
  "result.pdf",
  "data.docx",
  "pdfData.jpg",
  "#exp.mp4",
  "docx.txt",
  "docx.xpdf",
  "slipdf.txt"
];

for (let fileName of fileNames) {
  if (fileName.includes("#")) {
    console.log("Store");
  } else if (fileName.includes(".pdf") || fileName.includes(".docx")) {
    console.log("Store");
  } else {
    console.log("Delete");
  }
}
console.log(fileNames)
