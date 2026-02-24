let interviewList = [];
let rejectedList = [];

let total = document.getElementById("total");
let interviewCount = document.getElementById("interview-count");
let rejectedCount = document.getElementById("rejected-count");

const allCardSection = document.getElementById("all-cards");
const mainContainer = document.querySelector("main");
// console.log(mainContainer);

// const allFilterBtn = document.getElementById("all-filter-btn")
// const interviewFilterBtn = document.getElementById("interview-filter-btn")
// const rejectedFilterBtn = document.getElementById("rejected-filter-btn")


function calcutateCount(){
    total.innerText = allCardSection.children.length
    interviewCount.innerText = interviewCount.length;
    rejectedCount.innerText = rejectedCount.length;

     console.log(id); 
     
    const selected = document.getElementById(id)
     
}
   

// calcutateCount()

