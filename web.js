
const ingredients = document.querySelectorAll(".ingredient");

const bowl = document.getElementById("bowl");
const bowlContents = document.getElementById("bowlContents");

const chopsticks = document.getElementById("chopsticks");
const heldIngredient = document.getElementById("heldIngredient");

const chooseBtn = document.getElementById("chooseBtn");
const instructionModal = document.getElementById("instructionModal");
const continueBtn = document.getElementById("continueBtn");

const gameContainer = document.querySelector(".game-container");

const totalWeight = document.getElementById("totalWeight");
const totalPrice = document.getElementById("totalPrice");
const orderList = document.getElementById("orderList");
const message = document.getElementById("message");

let basket = [];
let selectedIngredient = null;
let isChoosing = false;

const PRICE_PER_100G = 1800;
const MINIMUM_PRICE = 6000;

const illustrations = {
    Beef: "🥩",
    Cabbage: "🥬",
    Mushroom: "🍄",
    Tofu: "🧊",
    "Fish Ball": "🍡",
    Noodles: "🍜"
};


// 1. Player clicks Choose Ingredients

chooseBtn.addEventListener("click", () => {

    if (isChoosing) return;

    instructionModal.style.display = "flex";

});


// 2. Player clicks Continue

continueBtn.addEventListener("click", () => {

    instructionModal.style.display = "none";

    isChoosing = true;

    gameContainer.classList.add("choosing");
    chopsticks.classList.add("active");

    message.textContent =
        "Move your chopsticks over an ingredient! 🥢";

    chooseBtn.disabled = true;

});


// 3. Move chopsticks with mouse

gameContainer.addEventListener("pointermove", (event) => {

    if (!isChoosing) return;

    const rect = gameContainer.getBoundingClientRect();

    chopsticks.style.left =
        (event.clientX - rect.left) + "px";

    chopsticks.style.top =
        (event.clientY - rect.top) + "px";

});


// 4. Automatically grab ingredient when chopsticks touch it

gameContainer.addEventListener("pointerover", (event) => {

    if (!isChoosing || selectedIngredient) return;

    const ingredient = event.target.closest(".ingredient");

    if (!ingredient || !gameContainer.contains(ingredient)) return;

    selectedIngredient = {
        name: ingredient.dataset.name,
        weight: Number(ingredient.dataset.weight),
        emoji: illustrations[ingredient.dataset.name]
    };

    ingredient.classList.add("picked");

    heldIngredient.textContent = selectedIngredient.emoji;

    message.textContent =
        "You picked up " + selectedIngredient.name +
        "! Move to the bowl.";

});


// 5. Click bowl to drop ingredient

bowl.addEventListener("click", () => {

    if (!isChoosing) return;

    if (!selectedIngredient) {

        message.textContent = "Pick an ingredient first! 🥬";
        return;

    }

    basket.push(selectedIngredient);

    selectedIngredient = null;

    heldIngredient.textContent = "";

    ingredients.forEach(item => {
        item.classList.remove("picked");
    });

    updateGame();

    message.textContent =
        "Ingredient added to your bowl! 😋";

});


// 6. Calculate weight and price

function updateGame() {

    const weight = basket.reduce(
        (sum, item) => sum + item.weight, 0
    );

    const price = Math.max(
        MINIMUM_PRICE,
        Math.ceil(weight / 100 * PRICE_PER_100G)
    );

    totalWeight.textContent = weight + "g";

    totalPrice.textContent =
        "₩" + price.toLocaleString("ko-KR");


    // Display ingredients inside bowl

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


    // Update receipt

    orderList.innerHTML = "";

    if (basket.length === 0) {

        orderList.textContent = "No ingredients selected yet.";

    } else {

        const counts = {};

        basket.forEach(item => {

            counts[item.name] = (counts[item.name] || 0) + 1;

        });

        Object.keys(counts).forEach(name => {

            const item = basket.find(
                food => food.name === name
            );

            const row = document.createElement("p");

            row.textContent =
                `${illustrations[name]} ${name} × ${counts[name]} (${item.weight * counts[name]}g)`;

            orderList.appendChild(row);

        });

    }

}


// 7. Remove last ingredient

document.getElementById("removeLast").addEventListener("click", () => {

    if (selectedIngredient) {

        selectedIngredient = null;
        heldIngredient.textContent = "";

        ingredients.forEach(item => {
            item.classList.remove("picked");
        });

        message.textContent = "Ingredient selection cancelled.";

    } else if (basket.length > 0) {

        basket.pop();

        updateGame();

        message.textContent = "Last ingredient removed.";

    } else {

        message.textContent = "Your bowl is already empty.";

    }

});


// 8. Checkout

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (basket.length === 0) {

        message.textContent = "Please select some ingredients!";
        return;

    }

    if (selectedIngredient) {

        message.textContent = "Please put your ingredient into the bowl first!";
        return;

    }

    const weight = basket.reduce(
        (sum, item) => sum + item.weight, 0
    );

    const price = Math.max(
        MINIMUM_PRICE,
        Math.ceil(weight / 100 * PRICE_PER_100G)
    );

    alert(
        "🍜 Thank you for visiting My Malatang Shop!\n\n" +
        "Total Weight: " + weight + "g\n" +
        "Total Price: ₩" + price.toLocaleString("ko-KR")
    );

});


// 9. Reset game

document.getElementById("resetBtn").addEventListener("click", () => {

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

    instructionModal.style.display = "none";

    updateGame();

    message.textContent =
        "Welcome! Make your new Malatang bowl! 🍜";

});
