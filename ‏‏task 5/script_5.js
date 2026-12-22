
let price = Number(prompt("Enter purchase amount:"));
let discount = 0;
if (price < 500) {
    discount = 0;
}
else if (price < 1000) {
    discount = 0.05;
}
else if (price < 2000) {
    discount = 0.10;
}
else {
    discount = 0.20;
}

let discountAmount = price * discount;
let finalPrice = price - discountAmount;
console.log("Original Price: " + price);
console.log("Discount Amount: " + discountAmount);
console.log("Final Price: " + finalPrice);
