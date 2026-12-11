// ===== 1. ORDER LIST =====
const orderList = document.getElementById("order-list");
const orderTotal = document.getElementById("order-total");
const emptyMsg = document.getElementById("empty-msg");
const clearBtn = document.getElementById("clear-btn");
const checkout = document.getElementById("checkout");
const custName = document.getElementById("cust-name");
const custPhone = document.getElementById("cust-phone");
const formError = document.getElementById("form-error");
const placeBtn = document.getElementById("place-btn");
const thanksMsg = document.getElementById("thanks-msg");

let order = []; // each item looks like { name: "Red Velvet", price: 350 }

function showOrder() {
  orderList.innerHTML = "";

  order.forEach(function (item, index) {
    const li = document.createElement("li");
    li.innerHTML = item.name + " - " + item.price + " Birr ";

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", function () {
      order.splice(index, 1); // remove this one item
      showOrder();
    });

    li.appendChild(removeBtn);
    orderList.appendChild(li);
  });

  let total = 0;
  order.forEach(function (item) {
    total += item.price;
  });

  const isEmpty = order.length === 0;
  emptyMsg.hidden = !isEmpty;
  clearBtn.hidden = isEmpty;
  checkout.hidden = isEmpty;
  orderTotal.textContent = isEmpty ? "" : "Total: " + total + " Birr";
}

// every "Add to order" button
document.querySelectorAll(".add-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    order.push({
      name: btn.dataset.name,
      price: Number(btn.dataset.price),
    });
    thanksMsg.hidden = true;
    showOrder();

    // quick feedback on the button
    btn.textContent = "Added ✓";
    setTimeout(function () {
      btn.textContent = "Add to order";
    }, 1000);
  });
});

clearBtn.addEventListener("click", function () {
  order = [];
  showOrder();
});

// ===== PLACE ORDER =====
placeBtn.addEventListener("click", function () {
  const name = custName.value.trim();
  const phone = custPhone.value.trim();

  // 1. check the name
  if (name === "") {
    formError.textContent = "Please enter your name.";
    return;
  }

  // 2. check the phone: 09/07 + 8 digits, or +251 + 9/7 + 8 digits
  const phoneOk = /^(\+251|0)[79]\d{8}$/.test(phone);
  if (!phoneOk) {
    formError.textContent = "Please enter a valid phone number.";
    return;
  }

  // 3. all good, show thank-you
  let total = 0;
  order.forEach(function (item) {
    total += item.price;
  });

  thanksMsg.textContent =
    "Thank you, " + name + "! 🎉 Your order (" + total + " Birr) is received. We will call you soon.";
  thanksMsg.hidden = false;

  // 4. reset everything
  formError.textContent = "";
  custName.value = "";
  custPhone.value = "";
  order = [];
  showOrder();
});

showOrder();

// ===== 2. BACK TO TOP BUTTON =====
const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 3. WEEKEND OFFER STATUS =====
const offerStatus = document.getElementById("offer-status");
const now = new Date();
const day = now.getDay();   // 0 = Sunday, 6 = Saturday
const hour = now.getHours();

if ((day === 0 || day === 6) && hour >= 10 && hour < 14) {
  offerStatus.textContent = "🔥 Happening now!";
}
