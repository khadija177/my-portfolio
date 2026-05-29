// Mobile Navbar

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
};

// Typing Effect

const typingText = document.querySelector(".typing");

const words = [
  "Front-End Developer",
  "Web Designer",
  "Graphic Designer",
  "Freelancer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect(){

  currentWord = words[wordIndex];

  if(!isDeleting){
    typingText.textContent =
      currentWord.substring(0,charIndex++);

  }else{
    typingText.textContent =
      currentWord.substring(0,charIndex--);
  }

  if(charIndex > currentWord.length){

    isDeleting = true;

    setTimeout(typeEffect,1000);

    return;
  }

  if(charIndex < 0){

    isDeleting = false;

    wordIndex++;

    if(wordIndex >= words.length){
      wordIndex = 0;
    }
  }

  setTimeout(typeEffect,120);
}

typeEffect();