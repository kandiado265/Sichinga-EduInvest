
function calculateInterest() {
    const amount = parseFloat(document.getElementById('amount').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const years = parseFloat(document.getElementById('years').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(years)) {
        document.getElementById('result').innerText = "Please fill in all fields correctly.";
        return;
    }

    const interest = amount * (rate / 100) * years;
    const total = amount + interest;

    document.getElementById('result').innerText = `In ${years} year(s), your savings will grow to MWK ${total.toFixed(2)} (including MWK ${interest.toFixed(2)} interest).`;
}
