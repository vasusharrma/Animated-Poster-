const cards = document.querySelectorAll(".coffee-card");
let index = 0;

function showCard(i) {
  // Remove active from all
  cards.forEach(card => card.classList.remove("active"));
  // Add active to the current one
  cards[i].classList.add("active");

  document.body.className = cards[i].classList[1];
}

// First time 
showCard(index);

// Auto-rotate every 5s
setInterval(() => {
  index = (index + 1) % cards.length;
  showCard(index);
}, 5000);