function calculateTip() {
  const bill = Number(document.getElementById("bill").value);
  const tipPercent = Number(document.getElementById("tip").value);
  const people = Number(document.getElementById("people").value);

  if (bill <= 0 || tipPercent < 0 || people <= 0) {
    alert("Please enter valid values");
    return;
  }

  const tipAmount = (bill * tipPercent) / 100;
  const totalAmount = bill + tipAmount;

  const tipPerPerson = tipAmount / people;
  const totalPerPerson = totalAmount / people;

  document.getElementById("tipPerPerson").innerText =
    "₹" + tipPerPerson.toFixed(2);

  document.getElementById("totalPerPerson").innerText =
    "₹" + totalPerPerson.toFixed(2);
}
