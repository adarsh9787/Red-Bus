const container = document.getElementById("seats");
let selectedSeats = [];

for (let i = 1; i <= 20; i++) {
  const seat = document.createElement("div");
  seat.className = "seat";
  seat.innerText = i;

  seat.addEventListener("click", () => {
    if (seat.classList.contains("booked")) return;

    seat.classList.toggle("selected");

    if (selectedSeats.includes(i)) {
      selectedSeats = selectedSeats.filter(s => s !== i);
    } else {
      selectedSeats.push(i);
    }
  });

  container.appendChild(seat);
}

function confirmBooking() {
  if (selectedSeats.length === 0) {
    alert("Select at least one seat");
    return;
  }

  localStorage.setItem("seats", JSON.stringify(selectedSeats));
  window.location.href = "/payment.html"; // 🔥 IMPORTANT
}