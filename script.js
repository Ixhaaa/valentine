// State variables
let noHoverCount = 0;
let noButtonSize = 1;
let yesButtonSize = 1;

// DOM elements
const heartsContainer = document.getElementById('heartsContainer');
const particlesContainer = document.getElementById('particlesContainer');
const questionContent = document.getElementById('questionContent');
const successContent = document.getElementById('successContent');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonsContainer = document.getElementById('buttonsContainer');
const pleadingText = document.getElementById('pleadingText');
const warningText = document.getElementById('warningText');
const counterText = document.getElementById('counterText');
const counterNumber = document.getElementById('counterNumber');
const sparklesContainer = document.getElementById('sparklesContainer');

// Generate falling hearts
setInterval(() => {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.animationDelay = Math.random() * 2 + 's';
  heart.style.animationDuration = (4 + Math.random() * 3) + 's';
  heart.style.fontSize = (15 + Math.random() * 15) + 'px';
  
  heartsContainer.appendChild(heart);
  
  setTimeout(() => {
    heart.remove();
  }, 8000);
}, 300);

// Generate floating particles
for (let i = 0; i < 20; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  const size = Math.random() * 10 + 5;
  particle.style.width = size + 'px';
  particle.style.height = size + 'px';
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  particle.style.animationDelay = Math.random() * 5 + 's';
  particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
  
  particlesContainer.appendChild(particle);
}

// Handle NO button hover/touch
function handleNoHover() {
  noHoverCount++;
  counterNumber.textContent = noHoverCount;
  counterText.classList.remove('hidden');

  // Add shake effect
  noBtn.classList.add('shake');
  setTimeout(() => {
    noBtn.classList.remove('shake');
  }, 500);

  // Get container dimensions
  const containerRect = buttonsContainer.getBoundingClientRect();
  const maxX = containerRect.width - 120;
  const maxY = containerRect.height - 60;

  // Random position
  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  // Move button
  noBtn.style.position = 'absolute';
  noBtn.style.left = newX + 'px';
  noBtn.style.top = newY + 'px';

  // Shrink NO button
  if (noHoverCount > 0 && noButtonSize > 0.5) {
    noButtonSize = Math.max(0.5, noButtonSize - 0.1);
    noBtn.style.transform = `scale(${noButtonSize})`;
  }

  // Grow YES button
  yesButtonSize = Math.min(1.5, yesButtonSize + 0.05);
  yesBtn.style.transform = `scale(${yesButtonSize})`;

  // Update NO button text
  if (noHoverCount > 2) {
    noBtn.textContent = 'NO 😢';
  }

  // Show pleading text
  if (noHoverCount > 3) {
    pleadingText.classList.remove('hidden');
  }

  // Show warning text
  if (noHoverCount > 6) {
    warningText.classList.remove('hidden');
  }
}

// Handle YES button click
function handleYesClick() {
  questionContent.classList.add('hidden');
  successContent.classList.remove('hidden');

  // Create sparkle explosion
  for (let i = 0; i < 30; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✨';
    sparkle.style.left = (50 + (Math.random() - 0.5) * 60) + '%';
    sparkle.style.top = (50 + (Math.random() - 0.5) * 60) + '%';
    sparkle.style.animationDelay = Math.random() * 0.5 + 's';
    
    sparklesContainer.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.remove();
    }, 1000);
  }
}

// Event listeners
noBtn.addEventListener('mouseenter', handleNoHover);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  handleNoHover();
});

yesBtn.addEventListener('click', handleYesClick);
