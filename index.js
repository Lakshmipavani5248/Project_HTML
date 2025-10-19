document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".order-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      let item = button.getAttribute("data-item");
      alert(item + " ordered successfully! ✅");
    });
  });

});
