// NUMBER ANIMATION
const counters = document.querySelectorAll("[data-animate]");
counters.forEach(counter => {
  let target = +counter.getAttribute("data-animate");
  let count = 0;
  let speed = target <= 50 ? 80 : 10; 

  let update = () => {
    if (count < target) {
      count += 20;
      counter.innerText = count + "+";
      requestAnimationFrame(update);
    } else {
      counter.innerText = target + "+";
    }
  };

  update();
});
