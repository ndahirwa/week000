// =====================
// Thursday.js — Q6 to Q11
// =====================

// Q5 already created a products array + functions
const products = [
  { name: "Indomie", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 6, minStockLevel: 10 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 5 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 }
];

// Reuse functions from Warmup
function getTotalValue(product) {
  return product.price * product.quantity;
}

function getDiscountedPrice(product) {
  return product.price * 0.85;
}

function getStatus(product) {
  if (product.quantity === 0) return "OUT OF STOCK";
  if (product.quantity < product.minStockLevel) return "LOW STOCK";
  if (product.quantity <= 50) return "Healthy";
  return "Well stocked";
}

// =====================
// Q6 — Print loop
// =====================
products.forEach(product => {
  console.log(`${product.name} (${product.category}) — ${product.price} RWF — ${getStatus(product)}`);
});

// =====================
// Q7 — Accumulation
// =====================
let totalValue = 0;
let lowStockCount = 0;

products.forEach(product => {
  totalValue += getTotalValue(product);
  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

console.log(`Total inventory value: ${totalValue} RWF`);
console.log(`Products below min stock level: ${lowStockCount}`);

// =====================
// Q8 — Find extremes
// =====================
let mostExpensive = products[0];
let leastExpensive = products[0];

products.forEach(product => {
  if (product.price > mostExpensive.price) mostExpensive = product;
  if (product.price < leastExpensive.price) leastExpensive = product;
});

console.log(`Most expensive: ${mostExpensive.name} (${mostExpensive.price} RWF)`);
console.log(`Least expensive: ${leastExpensive.name} (${leastExpensive.price} RWF)`);

// =====================
// Q9 — Manual filter (low stock)
// =====================
const lowStockProducts = [];
products.forEach(product => {
  if (product.quantity < product.minStockLevel) {
    lowStockProducts.push(product);
  }
});
console.log("Low stock products:", lowStockProducts);

// =====================
// Q10 — Manual filter (by category)
// =====================
const beverages = [];
products.forEach(product => {
  if (product.category === "Beverages") {
    beverages.push(product);
  }
});
console.log("Beverages:", beverages);

// =====================
// Q11 — Full receipt
// =====================
console.log("=====================================");
console.log("KIGALI SHOP — RECEIPT");
products.forEach(product => {
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF — ${getStatus(product)} — Total: ${getTotalValue(product)} RWF — Discounted: ${getDiscountedPrice(product)} RWF`
  );
});
console.log("=====================================");
console.log(`Total inventory value: ${totalValue} RWF`);
console.log(`Products below min stock level: ${lowStockCount}`);
