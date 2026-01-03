// Part C: Loops
{
    let totalTonnage = 0;
    for (let i = 0; i < weeklyTonnage.length; i++) {
        totalTonnage += weeklyTonnage[i];
    }
    console.log("Total:", totalTonnage);
}

let salesRecords = [
    createSalesRecord("Beans", 100, "John", 5000),
    createSalesRecord("Maize", 50, "Sarah", 2000),
    createSalesRecord("G-nuts", 30, "Mike", 3000),
    createSalesRecord("Beans", 80, "Ann", 4000),
    createSalesRecord("Maize", 10, "Pete", 1000)
];
salesRecords[0].isCreditSale = true;
salesRecords[2].isCreditSale = true;

let creditCount = 0;
for (let record of salesRecords) {
if (record.isCreditSale === true) {creditCount++;} else {continue;}}
console.log(`Total credit sales: ${creditCount}`);

let inventory = [{ name: 'Beans', tonnage: 500 }, { name: 'Maize', tonnage: 0 }, { name: 'G-nuts', tonnage: 300 }];
for (let item of inventory) {
if (item.tonnage === 0) {
console.log(`Manager Alert: ${item.name} is out of stock`);
break;
}
}

// Part A: Higher Order Functions
const records = [
    { id: 1, dealerName: "John", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date() },
    { id: 2, dealerName: "Sarah", produceType: "G-nuts", tonnageInKgs: 800, costInUgx: 5000000, procurementDate: new Date() },
    { id: 3, dealerName: "John", produceType: "Maize", tonnageInKgs: 1500, costInUgx: 7000000, procurementDate: new Date() },
    { id: 4, dealerName: "Mike", produceType: "Beans", tonnageInKgs: 1100, costInUgx: 5500000, procurementDate: new Date() },
    { id: 5, dealerName: "Sarah", produceType: "Soybeans", tonnageInKgs: 900, costInUgx: 4500000, procurementDate: new Date() },
    { id: 6, dealerName: "Ann", produceType: "Cow peas", tonnageInKgs: 1300, costInUgx: 6500000, procurementDate: new Date() }
   ]

const recordsWithCostPerKg = records.map(r => ({ ...r, costPerKg: r.costInUgx / r.tonnageInKgs }));
const filteredRecords = records.filter(r => r.tonnageInKgs >= 1000);
console.log(filteredRecords, filteredRecords.length);

const totalTonnage = records.reduce((sum, r) => sum + r.tonnageInKgs, 0);
const totalCost = records.reduce((sum, r) => sum + r.costInUgx, 0);
   console.log(`Total Tonnage: ${totalTonnage}, Total Cost: ${totalCost}`);

    // Part B: Sets
function getUniqueDealers(data) {
return Array.from(new Set(data.map(r => r.dealerName)));
    }
console.log(getUniqueDealers(records));

const authorizedRoles = new Set(['Manager', 'Director']);
const isAuthorizedForProcurement = (role) => authorizedRoles.has(role);

// Part C: Maps
const kglPriceList = new Map([
    ['Beans', 5500], ['Grain Maize', 4800], ['Cow peas', 6000], ['G-nuts', 7200], ['Soybeans', 5800]
   ]);

function calculateSaleTotal(produceName, tonnageInKgs) {
let price = kglPriceList.get(produceName);
return price ? price * tonnageInKgs : "Price not found";
    }

kglPriceList.forEach((price, name) => {
console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
});

const highestPrice = Array.from(kglPriceList.values()).reduce((max, price) => Math.max(max, price), 0);
console.log(`Highest Price: ${highestPrice}`);