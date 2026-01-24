function runSlider() {
  const slideButton = document.querySelectorAll(".slide-button");
  const slideList = document.querySelector(".slide-list");

  slideButton.forEach((button)  =>  {
    button.addEventListener("click", ()  =>  {
      let unit = 360;
      let direction = button.id === "prev-slide" ? -1 : 1;
      let scrollAmount = unit * direction;
      console.log(scrollAmount)

      slideList.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      })
    })
  })
}

window.addEventListener("load", runSlider);