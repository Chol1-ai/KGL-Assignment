// Part A: Function Implementation
function calculateProcurementCost(tonnageInKg, pricePerKg) {
if (typeof tonnageInKg !== 'number' || typeof pricePerKg !== 'number' || tonnageInKg < 0 || pricePerKg < 0) {
return "Invalid input";}return tonnageInKg * pricePerKg;}
const validateBuyerName = (buyerName) => buyerName.length >= 2 && buyerName !== "";

function checkUserAuthorization(role) {
switch (role) { 
case 'Manager': return "procurement_and_sales";
case 'Sales Agent': return "sales_only";
case 'Director': return "view_aggregations";
default: return "unauthorized";
}
}

// Part B: Objects
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
    return {
        id: Math.floor(Math.random() * 9000) + 1000,
        produceName: produceName,
        tonnageInKgs: tonnage,
        buyerName: buyerName,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCreditSale: false
    };
}

let myRecord = createSalesRecord("Beans", 200, "Alice", 500000);
myRecord.branch = "Maganjo";
myRecord.isCreditSale = true;
myRecord['dueDate'] = "2026-01-10";

console.log(Object.keys(myRecord));

for (let key in myRecord) {
console.log(`Property: ${key}, Value: ${myRecord[key]}`);}