const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", moveButton);

function moveButton() {
  const x = Math.random() * 250;
  const y = Math.random() * 100;
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

function yesClicked() {
  document.querySelector(".buttons").style.display = "none";
  document.getElementById("loveMessage").style.display = "block";
}
