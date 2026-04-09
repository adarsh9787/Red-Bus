async function searchBus() {
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  const res = await fetch(`/search?source=${source}&destination=${destination}`);
  const data = await res.json();

  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  if (data.length === 0) {
    resultDiv.innerHTML = "<p>No buses found</p>";
    return;
  }

  data.forEach(bus => {
    const div = document.createElement("div");
    div.classList.add("bus-card");

    div.innerHTML = `
      <h3>${bus.from} ➝ ${bus.to}</h3>
      <p>Price: ₹${bus.price}</p>
      <button>Book Now</button>
    `;

    resultDiv.appendChild(div);
  });
}


// 🔍 Search function (agar pehle se hai to rehne do)
async function searchBus() {
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  console.log(source, destination);
}


// 🔽 DROPDOWN FUNCTION (NEW ADD)
function toggleMenu(menuId) {
  const menus = document.querySelectorAll(".dropdown-content");

  menus.forEach(menu => {
    if (menu.id !== menuId) {
      menu.style.display = "none";
    }
  });

  const current = document.getElementById(menuId);

  if (current.style.display === "block") {
    current.style.display = "none";
  } else {
    current.style.display = "block";
  }
}


// ❌ OUTSIDE CLICK CLOSE
window.onclick = function(e) {
  if (!e.target.classList.contains("menu-item")) {
    document.querySelectorAll(".dropdown-content").forEach(menu => {
      menu.style.display = "none";
    });
  }
}


function toggleMenu(menuId) {
  const menus = document.querySelectorAll(".dropdown-content");

  menus.forEach(menu => {
    if (menu.id !== menuId) {
      menu.style.display = "none";
    }
  });

  const current = document.getElementById(menuId);
  current.style.display =
    current.style.display === "block" ? "none" : "block";
}

function toggleSubMenu(subId) {
  const subs = document.querySelectorAll(".sub-menu");

  subs.forEach(sub => {
    if (sub.id !== subId) {
      sub.style.display = "none";
    }
  });

  const current = document.getElementById(subId);
  current.style.display =
    current.style.display === "block" ? "none" : "block";
}

window.onclick = function(e) {
  if (!e.target.classList.contains("menu-item") &&
      e.target.tagName !== "P") {

    document.querySelectorAll(".dropdown-content").forEach(m => m.style.display = "none");
    document.querySelectorAll(".sub-menu").forEach(s => s.style.display = "none");
  }
}




// LOGIN
async function login() {
  const res = await fetch("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "test@gmail.com",
      password: "1234"
    })
  });

  const data = await res.json();
  alert(data.message);
}

// BOOKING
async function bookTicket(busId) {
  const res = await fetch("/booking/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: "123",
      busId,
      seats: 2
    })
  });

  const data = await res.json();
  alert(data.message);
}
