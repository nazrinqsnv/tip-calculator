function calculateTip() {
    const billAmount = parseFloat(document.getElementById("billAmount").value);
    const serviceRating = parseInt(document.getElementById("serviceRating").value);
    const splitCount = parseInt(document.getElementById("splitCount").value);
    const mealType = document.getElementById("mealType").value;

    const tipAmountOutput = document.getElementById("tipAmount");
    const totalAmountOutput = document.getElementById("totalAmount");
    const amountPerPersonOutput = document.getElementById("amountPerPerson");

    // Validation
    if (isNaN(billAmount) || isNaN(serviceRating) || isNaN(splitCount) || splitCount <= 0) {
        tipAmountOutput.textContent = "Please enter valid numbers.";
        totalAmountOutput.textContent = "";
        amountPerPersonOutput.textContent = "";
        return;
    }

    // Calculate tip based on service rating
    let tip = 0;
    switch(serviceRating) {
        case 1: tip = billAmount * 0.05; break;
        case 2: tip = billAmount * 0.10; break;
        case 3: tip = billAmount * 0.15; break;
        case 4: tip = billAmount * 0.20; break;
    }

    // Add extra $5 tip for dinner
    if(mealType.toLowerCase() === "dinner") {
        tip += 5;
    }

    const totalAmount = billAmount + tip;
    const amountPerPerson = totalAmount / splitCount;

    // Display results
    tipAmountOutput.textContent = `Tip Amount: $${tip.toFixed(2)}`;
    totalAmountOutput.textContent = `Total Amount: $${totalAmount.toFixed(2)}`;
    amountPerPersonOutput.textContent = `Amount Per Person: $${amountPerPerson.toFixed(2)}`;
}

// Add click event
document.getElementById("calculateBtn").addEventListener("click", calculateTip);
