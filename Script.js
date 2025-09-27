// Toggle schedule visibility
function toggleSchedule() {
  const schedule = document.getElementById("schedule-list");
  schedule.classList.toggle("hidden");
}

// Form submission handler
document.getElementById("regForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const successMsg = document.getElementById("success-msg");

  if (name.trim() !== "") {
    successMsg.classList.remove("hidden");
    successMsg.textContent = `✅ Thank you, ${name}! You are registered.`;
    this.reset();
  }
});
