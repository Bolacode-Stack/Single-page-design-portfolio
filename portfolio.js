 let images = document.querySelectorAll('.image-container > img');
 let buttons = document.querySelector('.button-container > img ');

 for (let button of Array.from(buttons))  {
    console.log(button.innerHTML)
 }
 
 let output;
 let sliders = [];
 let totalSlide = 5;
 let currentSlide = 0;

 function next()  {
     let slide = document.querySelector('.slide' + (currentSlide + 1));
     slide.classList.remove("active");

    output = currentSlide = (totalSlide + currentSlide + 1) % totalSlide;
     let nextSlide = document.querySelector('.slide' + (currentSlide + 1))
     nextSlide.classList.add("active");
     console.log('Slide', output);
  }
 
  function previous()  {
    let prev = document.querySelector('.slide' + (currentSlide + 1))
    prev.classList.remove("active");

    currentSlide = (totalSlide + currentSlide - 1) % totalSlide;
    let previousSlide = document.querySelector('.slide' + (currentSlide + 1));
    previousSlide.classList.add('active');
  };
