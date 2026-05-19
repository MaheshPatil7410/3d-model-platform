function payNow() {
  alert("Payment Successful ✅");

  localStorage.setItem("paid", "true");

  window.location.href = "index.html";
}