  let currentDate = new Date().getTime();



let counter = setInterval(() => {
  
  let currentDate = new Date().getTime();
  let countdownDate = new Date("Dec 31,2026 23:59:59");

  let difference = countdownDate - currentDate;
  if (difference <= 0) {
    difference = 0;
    clearInterval(counter);
  }

  let days = Math.floor(difference / 1000 / 60 / 60 / 24);

  let hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

  let seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.querySelector(".seconds").innerHTML =
    seconds < 10 ? `0${seconds}` : seconds;
  document.querySelector(".minutes").innerHTML =
    minutes < 10 ? `0${minutes}` : minutes;
  document.querySelector(".hours").innerHTML = hours < 10 ? `0${hours}` : hours;
  document.querySelector(".days").innerHTML =
    days < 10 ? `00${days}` : days < 100 ? `0${days}` : days;
}, 1000);
