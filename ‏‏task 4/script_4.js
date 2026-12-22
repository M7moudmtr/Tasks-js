let productname = prompt("Enter product name");
let productprice = prompt("Enter Product price");
let quantity = prompt("Enter Quantity");

let totalprice = quantity * productprice; 
const taxRate = 0.14;
let tax = totalprice * taxRate;
let finalPrice = totalprice + tax; 
let confirmation = confirm("Do you want to confirm your purchase?");

if (confirmation) {
    console.log("Purchase Confirmed!");
    console.log("Product Name: " + productname);
    console.log("Product Price: " + productprice);
    console.log("Quantity: " + quantity);
    console.log("Total Price: " + totalprice);
    console.log("Tax (14%): " + tax);
    console.log("Final Price: " + finalPrice);
} else {
    console.log("Purchase Cancelled!");
}