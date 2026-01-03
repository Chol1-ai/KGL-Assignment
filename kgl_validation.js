// Part A: Variable Declaration and Type Checking
const companyName = "Karibu Groceries LTD"; 
let minimumTonnage = 1000; 
let isOperational = true; 
let managerName; 
let closedBranches = null; 

console.log(typeof companyName, typeof minimumTonnage, typeof isOperational, typeof managerName, typeof closedBranches); 

// Part B: String Manipulation and Validation
let dealerNameInput = " james BOND ";
let trimmedName = dealerNameInput.trim(); 
let cleanDealerName = trimmedName.split(' ')
.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
.join(' ');

console.log(`Cleaned Dealer Name: ${cleanDealerName}`); 

if (cleanDealerName.length >= 2 && cleanDealerName !== "") { 
console.log("Valid dealer name"); 
} else {
console.log("Invalid dealer name"); 
}

// Part C: Conditional Logic and Business Rules
let userRole = 'Sales Agent'; 
let procurementTonnage = 1500; 
let produceType = 'Beans'; 
let costinUgx = '50000'; 

if (userRole === 'Sales Agent') { 
console.log("Error: Sales agents are not allowed to record produce entries."); 
} else {
  let costAsNumber = Number(costinUgx);
  let isTonnageValid = procurementTonnage >= 1000; 
  let isCostValid = costAsNumber >= 10000; 

   if (isTonnageValid && isCostValid) { 
       console.log("Procurement record valid"); 
    } else {
       console.log("Procurement record invalid"); 
    }
}

// Part D: Arrays and Produce Management
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans']; 
kglProduce.push("Green Peas"); 
kglProduce.shift(); 

let hasGnuts = kglProduce.includes("G-nuts"); 
console.log("Final Array:", kglProduce, "Length:", kglProduce.length);

let branch2Produce = ['Maize', 'Beans']; 
let allProduce = kglProduce.concat(branch2Produce); 


