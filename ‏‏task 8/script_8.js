let degree = Number(prompt("Enter student degree:"));
if (degree < 0 || degree > 100) {
    console.log("Invalid Degree");
}
else if (degree >= 90) {
    console.log("Excellent");
}
else if (degree >= 80) {
    console.log("Very Good");
}
else if (degree >= 70) {
    console.log("Good");
}
else if (degree >= 50) {
    console.log("Pass");
}
else {
    console.log("Failed");
}
