function updateClock() {
  const date = new Date(); 
  // get current time

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  // Add leading zero (e.g., 09 instead of 9)
 if (hours < 10) {
  hours = "0" + hours;
}
if (minutes < 10) {
  minutes = "0" + minutes;
}
if (seconds < 10) {
  seconds = "0" + seconds;
}
  const time = `${hours}:${minutes}:${seconds}`;

  // Update DOM
  document.getElementById("clock").innerText = time;
}

// Run every second
setInterval(updateClock, 1000);