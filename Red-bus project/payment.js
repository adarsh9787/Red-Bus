const seatInfo = document.getElementById("seatInfo");

const seats = JSON.parse(localStorage.getItem("seats"));

if (!seats || seats.length === 0) {
  seatInfo.innerText = "No seats selected";
} else {
  seatInfo.innerText = "Selected Seats: " + seats.join(", ");
}

function pay() {
  alert("Payment Successful 🎉");

  fetch("/booking/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      userId: "123",
      busId: "1",
      seats: seats.length
    })
  });

  window.location.href = "/";
}