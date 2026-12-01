
const ingredients = document.querySelectorAll(".ingredient");

const bowl = document.getElementById("bowl");
const bowlContents = document.getElementById("bowlContents");

const chopsticks = document.getElementById("chopsticks");
const heldIngredient = document.getElementById("heldIngredient");

const chooseBtn = document.getElementById("chooseBtn");

const totalWeight = document.getElementById("totalWeight");
const totalPrice = document.getElementById("totalPrice");
const orderList = document.getElementById("orderList");
const message = document.getElementById("message");

const removeLastBtn = document.getElementById("removeLast");
const checkoutBtn = document.getElementById("checkoutBtn");
const resetBtn = document.getElementById("resetBtn");

const receiptModal = document.getElementById("receiptModal");
const receiptNumber = document.getElementById("receiptNumber");
const receiptDate = document.getElementById("receiptDate");
const receiptItems = document.getElementById("receiptItems");
const receiptWeight = document.getElementById("receiptWeight");
const receiptTotal = document.getElementById("receiptTotal");
const minimumRow = document.getElementById("minimumRow");
const minimumAdjustment = document.getElementById("minimumAdjustment");

const printBtn = document.getElementById("printBtn");
const closeReceiptBtn = document.getElementById("closeReceiptBtn");

const gameContainer = document.querySelector(".game-container");


/* GAME SETTINGS */

let basket = [];
let selectedIngredient = null;
let isChoosing = false;

const PRICE_PER_100G = 1800;
const MINIMUM_PRICE = 6000;


/* INGREDIENT ILLUSTRATIONS */

const illustrations = {
  "Beef": "🥩",
  "Cabbage": "🥬",
  "Mushroom": "🍄",
  "Tofu": "🧊",
  "Fish Ball": "🍡",
  "Noodles": "🍜",
  "Lamb": "🍖",
  "Bok Choy": "🥗",
  "Enoki Mushroom": "🍄",
  "Fried Tofu": "🟨",
  "Crab Stick": "🦀",
  "Rice Cake": "🍥",
  "Glass Noodles": "🍜",
  "Potato": "🥔",
  "Broccoli": "🥦",
  "Corn": "🌽"
};


/* PRICE CALCULATION */

function calculateTotal() {

  const weight = basket.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  const calculatedPrice = Math.ceil(
    weight / 100 * PRICE_PER_100G
  );

  const price = Math.max(
    MINIMUM_PRICE,
    calculatedPrice
  );

  return {
    weight,
    calculatedPrice,
    price
  };
}


/* 1. START GAME */

chooseBtn.addEventListener("click", () => {

  if (isChoosing) return;

  isChoosing = true;

  chopsticks.classList.add("active");
  gameContainer.classList.add("choosing");

  chooseBtn.disabled = true;

  message.textContent =
    "Move your chopsticks over an ingredient and click it! 🥢";

});


/* 2. CHOPSTICKS FOLLOW THE CURSOR */

gameContainer.addEventListener("pointermove", (event) => {

  if (!isChoosing) return;

  const rect = gameContainer.getBoundingClientRect();

  chopsticks.style.left =
    (event.clientX - rect.left) + "px";

  chopsticks.style.top =
    (event.clientY - rect.top) + "px";

});


/* 3. CLICK INGREDIENT TO PICK IT UP */

ingredients.forEach(ingredient => {

  ingredient.addEventListener("click", () => {

    if (!isChoosing) return;

    if (selectedIngredient) {

      message.textContent =
        "Drop your current ingredient into the bowl first!";

      return;
    }

    selectedIngredient = {
      name: ingredient.dataset.name,
      weight: Number(ingredient.dataset.weight),
      emoji: illustrations[ingredient.dataset.name]
    };

    ingredient.classList.add("picked");

    heldIngredient.textContent =
      selectedIngredient.emoji;

    message.textContent =
      "You picked up " + selectedIngredient.name +
      "! Move your chopsticks to the bowl.";

  });

});


/* 4. CLICK BOWL TO DROP INGREDIENT */

bowl.addEventListener("click", (event) => {

  if (!isChoosing) return;

  // Ignore the second click of a double-click.
  // The double-click event below handles that action.
  if (event.detail > 1) return;

  if (!selectedIngredient) {

    message.textContent =
      "Pick an ingredient first!";

    return;
  }

  // Add ingredient to basket
  basket.push(selectedIngredient);

  // Release ingredient from chopsticks
  selectedIngredient = null;
  heldIngredient.textContent = "";

  ingredients.forEach(item => {
    item.classList.remove("picked");
  });

  // Update weight, price and bowl
  updateGame();

  message.textContent =
    "Ingredient dropped into your bowl! 😋";

});


/* 5. DOUBLE-CLICK BOWL TO REMOVE CHOPSTICKS */

bowl.addEventListener("dblclick", () => {

  if (!isChoosing) return;

  if (selectedIngredient) {

    message.textContent =
      "Drop your ingredient into the bowl first!";

    return;
  }

  isChoosing = false;

  chopsticks.classList.remove("active");

  gameContainer.classList.remove("choosing");

  chooseBtn.disabled = false;

  message.textContent =
    "Chopsticks removed! Your bowl is ready! 🍜";

});


/* 6. UPDATE GAME */

function updateGame() {

  const totals = calculateTotal();

  // Update weight
  totalWeight.textContent =
    totals.weight + "g";

  // Update price
  totalPrice.textContent =
    "₩" + totals.price.toLocaleString("ko-KR");


  // Update bowl contents
  bowlContents.innerHTML = "";

  if (basket.length === 0) {

    bowlContents.innerHTML =
      '<span class="empty-text">Empty Bowl</span>';

  } else {

    basket.forEach(item => {

      const food = document.createElement("span");

      food.className = "bowl-item";
      food.textContent = item.emoji;
      food.title = item.name;

      bowlContents.appendChild(food);

    });

  }


  // Update order list
  orderList.innerHTML = "";

  if (basket.length === 0) {

    orderList.textContent =
      "No ingredients selected yet.";

  } else {

    const counts = {};

    basket.forEach(item => {

      if (!counts[item.name]) {
        counts[item.name] = {
          quantity: 0,
          weight: 0
        };
      }

      counts[item.name].quantity++;
      counts[item.name].weight += item.weight;

    });


    Object.keys(counts).forEach(name => {

      const row = document.createElement("p");

      row.textContent =
        illustrations[name] + " " +
        name + " × " +
        counts[name].quantity +
        " (" + counts[name].weight + "g)";

      orderList.appendChild(row);

    });

  }

}


/* 7. REMOVE LAST INGREDIENT */

removeLastBtn.addEventListener("click", () => {

  if (selectedIngredient) {

    selectedIngredient = null;

    heldIngredient.textContent = "";

    ingredients.forEach(item => {
      item.classList.remove("picked");
    });

    message.textContent =
      "Ingredient selection cancelled.";

  } else if (basket.length > 0) {

    basket.pop();

    updateGame();

    message.textContent =
      "Last ingredient removed.";

  } else {

    message.textContent =
      "Your bowl is already empty.";

  }

});


/* 8. CHECKOUT AND CREATE PAYMENT SLIP */

checkoutBtn.addEventListener("click", () => {

  if (basket.length === 0) {

    message.textContent =
      "Please select some ingredients first!";

    return;
  }

  if (selectedIngredient) {

    message.textContent =
      "Please drop your ingredient into the bowl first!";

    return;
  }

  createPaymentSlip();

});


/* GENERATE PAYMENT SLIP */

function createPaymentSlip() {

  const totals = calculateTotal();

  // Generate receipt number
  const now = new Date();

  const receiptID =
    "MALA-" +
    now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0") +
    "-" +
    String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    String(now.getSeconds()).padStart(2, "0");

  receiptNumber.textContent = receiptID;

  // Generate date and time
  receiptDate.textContent =
    now.toLocaleString("en-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });


  // Fill ingredient details
  receiptItems.innerHTML = "";

  const counts = {};

  basket.forEach(item => {

    if (!counts[item.name]) {
      counts[item.name] = {
        quantity: 0,
        weight: 0
      };
    }

    counts[item.name].quantity++;
    counts[item.name].weight += item.weight;

  });


  Object.keys(counts).forEach(name => {

    const row = document.createElement("div");

    row.className = "receipt-row";

    const nameSpan = document.createElement("span");
    const quantitySpan = document.createElement("span");
    const weightSpan = document.createElement("span");

    nameSpan.textContent =
      illustrations[name] + " " + name;

    quantitySpan.textContent =
      counts[name].quantity;

    weightSpan.textContent =
      counts[name].weight + "g";

    row.appendChild(nameSpan);
    row.appendChild(quantitySpan);
    row.appendChild(weightSpan);

    receiptItems.appendChild(row);

  });


  // Fill totals
  receiptWeight.textContent =
    totals.weight + "g";

  receiptTotal.textContent =
    "₩" + totals.price.toLocaleString("ko-KR");


  // Show minimum price adjustment when necessary
  const adjustment =
    totals.price - totals.calculatedPrice;

  if (adjustment > 0) {

    minimumRow.style.display = "flex";

    minimumAdjustment.textContent =
      "₩" + adjustment.toLocaleString("ko-KR");

  } else {

    minimumRow.style.display = "none";

  }


  // Show payment slip
  receiptModal.classList.add("show");

}


/* 9. PRINT PAYMENT SLIP */

printBtn.addEventListener("click", () => {

  window.print();

});


/* 10. CLOSE PAYMENT SLIP */

closeReceiptBtn.addEventListener("click", () => {

  receiptModal.classList.remove("show");

});


/* CLOSE SLIP BY CLICKING OUTSIDE */

receiptModal.addEventListener("click", (event) => {

  if (event.target === receiptModal) {

    receiptModal.classList.remove("show");

  }

});


/* 11. RESET GAME */

resetBtn.addEventListener("click", () => {

  basket = [];
  selectedIngredient = null;
  isChoosing = false;

  heldIngredient.textContent = "";

  chopsticks.classList.remove("active");

  gameContainer.classList.remove("choosing");

  ingredients.forEach(item => {
    item.classList.remove("picked");
  });

  chooseBtn.disabled = false;

  receiptModal.classList.remove("show");

  updateGame();

  message.textContent =
    "Welcome! Make your new Malatang bowl! 🍜";

});


/* INITIAL GAME DISPLAY */

updateGame();
