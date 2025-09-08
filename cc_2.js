// Inventory Reorder System 
//Step One 

let itemName = "Cherry Sour Candy" 
let unitCost = 2.00; 
let currentStock = 50; 
let reorderLevel = 100; 
let targetStock = 300; 
let weeklyDemand = 30; 
let supplierLeadTime = 2;

//Step Two 

const weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity; 
const stockDeficit = Math.max(0, targetStock - currentStock); 
const reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTime) ? Math.ceil(stockDeficit) :0; 
const estimatedReorderCost = reorderQuantity * unitCost; 
const reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTime;  

// Step Three 

const two = (n) => Number.isFinite(n) ? n.toFixed(2) : "Infinity"; 

console.log(`Item Name:`, itemName); 
console.log(`Weeks of Cover:`, two(weeksOfCover)); 
console.log(`Want to reorder now?` , reorderNow); 
console.log(`Recommended reorder quantity:`, reorderQuantity); 
console.log(`Estimated Cost: $` + estimatedReorderCost.toFixed(2)); 
 