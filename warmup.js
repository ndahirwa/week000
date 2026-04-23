// Step 1 — Declare the array
const products = [
  { name: "Indomie Noodles", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 6, minStockLevel: 10 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 5 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 }
];

// Step 2 — Write three functions
function getTotalValue(product) {
  return product.price * product.quantity;
}

function getDiscountedPrice(product) {
  return product.price * 0.85; // 15% discount applied
}

function getStatus(product) {
  if (product.quantity === 0) return "OUT OF STOCK";
  if (product.quantity < product.minStockLevel) return "LOW STOCK";
  if (product.quantity <= 50) return "Healthy";
  return "Well stocked";
}

// Step 3 — Loop and print a receipt
products.forEach(product => {
  const totalValue = getTotalValue(product);
  const discounted = getDiscountedPrice(product);
  const status = getStatus(product);

  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF — ${status} — Total: ${totalValue} RWF — Discounted: ${discounted} RWF`
  );
});

// Second forEach to collect totals
let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(product => {
  totalInventoryValue += getTotalValue(product);
  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

console.log("=====================================");
console.log("KIGALI SHOP — RECEIPT");
console.log(`Total Inventory Value: ${totalInventoryValue} RWF`);
console.log(`Products below min stock level: ${lowStockCount}`);
const shop = [
  { name: "Indomie", price: 500, quantity: 20 },
  { name: "Akabanga", price: 2500, quantity: 6 },
  { name: "Fanta", price: 600, quantity: 0 },
];

// 1. Print the name of the first product
console.log(shop[0].name);

// 2. Print the price of the last product using .length
console.log(shop[shop.length - 1].price);

// 3. Update the quantity of the second product to 100
shop[1].quantity = 100;

// 4. Print the length before push
console.log(shop.length);

// 5. Push a new product object
shop.push({ name: "Inyange Water", price: 300, quantity: 50 });

// Print the length after push
console.log(shop.length);

// 6. Print the updated second product in full
console.log(shop[1]);
// =====================
// Q2 — Functions
// =====================

// Function 1 — describeProduct(product)
function describeProduct(product) {
  return `${product.name} — ${product.price} RWF, ${product.quantity} units`;
}

// Function 2 — isAffordable(product, budget)
function isAffordable(product, budget) {
  return product.price <= budget;
}

// Sample products
const p1 = { name: "Indomie", price: 500, quantity: 20 };
const p2 = { name: "Akabanga", price: 2500, quantity: 6 };
const p3 = { name: "Fanta", price: 600, quantity: 0 };

// Call each function three times
console.log(describeProduct(p1));
console.log(describeProduct(p2));
console.log(describeProduct(p3));

console.log(isAffordable(p1, 1000));   // true
console.log(isAffordable(p2, 1000));   // false
console.log(isAffordable(p3, 1000));   // true

// Deliberately remove return from one function
function brokenDescribeProduct(product) {
  // return `${product.name} — ${product.price} RWF, ${product.quantity} units`;
  `${product.name} — ${product.price} RWF, ${product.quantity} units`; // no return
}

console.log(brokenDescribeProduct(p1)); 
// Output will be: undefined
// Explanation:
// =====================
// Q3 — forEach Accumulation
// =====================

const sales = [
  { product: "Indomie", unitsSold: 45, pricePerUnit: 500 },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta", unitsSold: 80, pricePerUnit: 600 },
  { product: "Inyange", unitsSold: 0, pricePerUnit: 300 },
];

// Initialise accumulators
let totalRevenue = 0;
let zeroSalesCount = 0;
let topSeller = sales[0]; // start with first product

sales.forEach(item => {
  const revenue = item.unitsSold * item.pricePerUnit;
  console.log(`${item.product}: ${revenue} RWF`);

  // Add to total revenue
  totalRevenue += revenue;

  // Count zero sales
  if (item.unitsSold === 0) {
    zeroSalesCount++;
  }

  // Compare for top seller
  const topRevenue = topSeller.unitsSold * topSeller.pricePerUnit;
  if (revenue > topRevenue) {
    topSeller = item;
  }
});

// Print totals
console.log(`Total revenue: ${totalRevenue} RWF`);
console.log(`Products with zero sales: ${zeroSalesCount}`);
console.log(
  `Top seller: ${topSeller.product} (${topSeller.unitsSold * topSeller.pricePerUnit} RWF)`
);
const salesQ4 = [
  { product: "Indomie", unitsSold: 45, pricePerUnit: 500 },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta", unitsSold: 80, pricePerUnit: 600 },
  { product: "Inyange", unitsSold: 0, pricePerUnit: 300 },
];
