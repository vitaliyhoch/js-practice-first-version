
function renderPizzasFromStorage() {
  const pizzasJSON = localStorage.getItem("pizzas");
  if (!pizzasJSON) return;
  const pizzas = JSON.parse(pizzasJSON);
  const container = document.getElementById("pizza-list-container");
  const template = document.getElementById("pizza-template");

  container.innerHTML = "";

  pizzas.forEach((pizza) => {
    const pizzaElement = template.cloneNode(true);
    pizzaElement.style.display = "block";
    pizzaElement.id = "";
    pizzaElement.querySelector(".pizzaimg").src = `./IMG/IMG2/${pizza.urlImg}`;
    pizzaElement.querySelector(".pizzaname").textContent = pizza.name;
    pizzaElement.querySelector(
      ".pizzacountprise"
    ).innerHTML = `<span>$</span> ${pizza.price}`;
    const orderBtn = pizzaElement.querySelector(".orderbutton");
    orderBtn.setAttribute(
      "onclick",
      `addToCart('${pizza.id}', '${pizza.name}', ${pizza.price}, 1)`
    );

    orderBtn.addEventListener("click", () => {
      orderBtn.classList.add("active");
      setTimeout(() => {
        orderBtn.classList.remove("active");
      }, 300);
    });
    container.appendChild(pizzaElement);
  });
 
}

function renderDrinksFromStorage() {
  const drinksJSON = localStorage.getItem("drinks");
  if (!drinksJSON) return;
  const drinks = JSON.parse(drinksJSON);
  const container = document.getElementById("drinks-list-container");
  const template = document.getElementById("drink-template");

  container.innerHTML = "";

  drinks.forEach((drink) => {
    const drinkElement = template.cloneNode(true);
    drinkElement.style.display = "block";
    drinkElement.id = "";
    drinkElement.querySelector(".drinkimg").src = `./IMG/IMG2/${drink.urlImg}`;
    drinkElement.querySelector(".drinkname").textContent = drink.name;
    drinkElement.querySelector(
      ".drinkprice"
    ).innerHTML = `<span>$</span> ${drink.price}`;
    const orderBtn = drinkElement.querySelector(".orderbutton");
    orderBtn.setAttribute(
      "onclick",
      `addToCart('${drink.id}', '${drink.name}', ${drink.price}, 1)`
    );

    orderBtn.addEventListener("click", () => {
      orderBtn.classList.add("active");
      setTimeout(() => {
        orderBtn.classList.remove("active");
      }, 300);
    });
    container.appendChild(drinkElement);
  });
}

Promise.all([
  fetch("./data/data/db-pizzas.json").then((res) => res.json()),
  fetch("./data/data/db-drinks.json").then((res) => res.json()),
])
  .then(([pizzas, drinks]) => {
    localStorage.setItem("pizzas", JSON.stringify(pizzas));
    localStorage.setItem("drinks", JSON.stringify(drinks));

    renderPizzasFromStorage();
    renderDrinksFromStorage();
  })
  .catch((err) => {
    console.error("Ошибка загрузки файлов:", err);
    renderPizzasFromStorage();
    renderDrinksFromStorage();
  });

  function addToCart(id, name, price, quantity = 1) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    const existingItem = cart.find(item => item.id === id);
  
    if (existingItem) {
      existingItem.quantity += quantity; 
    } else {
      cart.push({ id, name, price, quantity });
    }
  
    localStorage.setItem("cart", JSON.stringify(cart));
  }


document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("cartModal");
  const cartLink = document.querySelector(".basket");
  const closeBtn = document.getElementById("closeCart");
  const cartContainer = document.getElementById("container");
  const cartTotal = document.getElementById("total");

  
  cartLink.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "block";
    renderCart();
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  function renderCart() {
    const cartContainer = document.getElementById("container");
    const totalEl = document.getElementById("total");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price * item.quantity;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
       <span class="nameprice">${item.name} - ${item.price} $ &nbsp;&nbsp;</span>
       <button class="modalbutton" onclick="changeQuantity('${item.id}', -1)">-</button>
       <span>${item.quantity}</span>
      <button class="modalbutton" onclick="changeQuantity('${item.id}', 1)">+</button>
      <button class="removemodalbutton" onclick="removeItem('${item.id}')">Delete</button>
       `;

      cartContainer.appendChild(div);
    });

    totalEl.textContent = total.toFixed(1);
  }

  window.changeQuantity = function (id, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart
      .map((item) => {
        if (item.id === id) {
          item.quantity += amount;
        }
        return item;
      })
      .filter((item) => item.quantity > 0); 
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };

  window.removeItem = function (id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };

  function updateTotal() {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    document.getElementById("total").textContent = total;
  }

  renderCart();

  window.clearCart = function () {
    localStorage.removeItem("cart"); 
    document.getElementById("container").innerHTML = "";
    document.getElementById("total").innerHTML = "0";
  };
});

document.getElementById("toggleSwitch").addEventListener("change", function () {
  if (this.checked) {
    document.getElementById("section3").scrollIntoView({ behavior: "smooth" });
  } else {
    document.getElementById("section2").scrollIntoView({ behavior: "smooth" });
  }
});