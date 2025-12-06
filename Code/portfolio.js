const slides = document.querySelectorAll(".slide-container img");
const buttons = document.querySelectorAll(".button-container > img ");
const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");
const slideContainer = document.querySelector(".slide-container");

let output;
let totalSlides = 5;
let currentSlide = 0;

function next() {
  let firstSlide = document.querySelector(".slide" + (currentSlide + 1));
  firstSlide.classList.remove("active");

  currentSlide = (totalSlides + currentSlide + 1) % totalSlides;
  let nextSlide = document.querySelector(".slide" + (currentSlide + 1));
  nextSlide.classList.add("active");
  console.log("Sliding");
}

nextButton.addEventListener("click", () => {
  let firstSlide = document.querySelector(".slide" + (currentSlide + 1));
  firstSlide.classList.remove("active");

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index++);

    // if (index == 3) {
    //   slide.classList.add("active");
    // }
  });
});

// If you are hee

function previous() {
  let prev = document.querySelector(".slide" + (currentSlide + 1));
  prev.classList.remove("active");

  currentSlide = (totalSlides + currentSlide - 1) % totalSlides;
  let previousSlide = document.querySelector(".slide" + (currentSlide + 1));
  // previousSlide.classList.add("active");
}

// prevButton.addEventListener("click", () => {
//   previous();
// });

function moveContainer() {
  slideContainer.classList.add("active");
}

// nextButton.addEventListener("click", ()  =>  {
//   moveContainer();
// })
