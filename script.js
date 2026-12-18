/* Repair Quote - worked solution (reference copy; type your own in script.js) */

/* STEP 1 - Prices in const (Topic 6). They are fixed rules of the shop. */
const SCREEN_PRICE = 25000;
const BATTERY_PRICE = 12000;
const WATER_PRICE = 18000;
const LAPTOP_WATER_SURCHARGE = 15000;
const SMALL_DEVICE_DISCOUNT = 0.05;  // 5% off phones and tablets
const URGENT_RATE = 1.2;             // urgent = +20%

/* Find the page elements once */
const issueSelect = document.getElementById("issue");
const urgentBox = document.getElementById("urgent");
const quoteBtn = document.getElementById("quote-btn");
const priceEl = document.getElementById("price");
const summaryEl = document.getElementById("summary");

/* STEP 8 - Everything runs when the button is clicked */
quoteBtn.addEventListener("click", function () {

/*STEP 2 - Read the user's choices (Topic 15) */
const device = document.querySelector('input[name="device"]:checked').value;
const issue = issueSelect.value;
const urgent = urgentBox.checked;   // true or false

/* STEP 3 - Basew price with switch (Topic 16) */
let basePrice;              // let: we assign it inside the switch
switch (issue) {
  case "screen":
    basePrice = SCREEN_PRICE;
    break;
    case "battery":
      basePrice = BATTERY_PRICE;
      break;
      case "water":
        basePrice = WATER_PRICE;
        break;
        default:
          basePrice = 0;
}

/* STEP 4 - Rules with AND / OR (Topic 17) */
if (device === "laptop" && issue === "water") {
  basePrice = basePrice + LAPTOP_WATER_SURCHARGE;
}

if (device === "phone" || device === "tablet") {
  basePrice = basePrice + (1 - SMALL_DEVICE_DISCOUNT);
}

/* STEP 5 - Urgent adds 20% using a ternary (Topic 3 and 25) */
const total = urgent ? basePrice * URGENT_RATE : basePrice;

/* STEP 6 - Summary with a template literal (Topic 27) */
summaryEl.textContent = `${device} - ${issue}${urgent ? " (urgent)" : ""}`;
/* STEP 7 - Show as naira (Topic 28) */
priceEl.textContent = total.toLocaleString("en-NG", {
style: "currency",
currency: "NGN"
});
});