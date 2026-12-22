let age = Number(prompt("Enter your age"));
if (age < 6) {
    console.log("Free Entry");
}
else if (age <= 17) {
    console.log("Ticket Price: 50 EGP");
}
else if (age <= 59) {
    console.log("Ticket Price: 100 EGP");
}
else {
    console.log("Ticket Price: 40 EGP");
}
