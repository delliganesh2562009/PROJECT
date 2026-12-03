
const name = prompt("What is your name?");

if (name) {
  const trimmedName = name.trim();

  if (trimmedName) {
    if (trimmedName!=="Thrisha") {
    document.body.className = "";
    document.body.innerHTML = '<h1 id="notFoundMessage">404 - Please enter your appropriate name without initials or spaces, with the first letter capitalized</h1>';
    document.body.style.backgroundColor = "black";
  }
      else if(trimmedName==="Thrisha"){

    document.body.style.backgroundColor = "rgb(225, 155, 167)";
    document.body.classList.add("ready");
    alert(`Hello, ${trimmedName}!`);
    document.getElementById("greetings").textContent = `Welcome my dear, ${trimmedName}!`;
    document.getElementById("nameGreeting").textContent = `Hi ${trimmedName}! I am your husbii Delliganesh `;
    document.getElementById("image").src = "images/profile.jpeg";
    document.getElementById("loveMessage").textContent = "Do you Love me?";
    document.getElementById("greetButton").style.display = "block";

    const noButton = document.getElementById("noButton");
    document.addEventListener("mousemove", (event) => {
      const rect = noButton.getBoundingClientRect();
      const distanceX = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
      const distanceY = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);

      if (Math.hypot(distanceX, distanceY) <= 2) {
        const maxLeft = Math.max(0, window.innerWidth - rect.width);
        const maxTop = Math.max(0, window.innerHeight - rect.height);
        let left = 0;
        let top = 0;

        for (let attempt = 0; attempt < 10; attempt += 1) {
          left = Math.random() * maxLeft;
          top = Math.random() * maxTop;
          const nextDistanceX = Math.max(left - event.clientX, 0, event.clientX - (left + rect.width));
          const nextDistanceY = Math.max(top - event.clientY, 0, event.clientY - (top + rect.height));

          if (Math.hypot(nextDistanceX, nextDistanceY) > 100) {
            break;
          }
        }

        noButton.style.position = "fixed";
        noButton.style.left = `${left}px`;
        noButton.style.top = `${top}px`;
        noButton.style.margin = "0";
      }
    });

    noButton.addEventListener("touchstart", (event) => {
      event.preventDefault();
      event.stopPropagation();
      noButton.hidden = true;
    }, { passive: false });
    noButton.addEventListener("click", () => {
      noButton.hidden = true;
    });
  }
}}
handleGreetClick = () => {
  
  document.getElementById("loveMessage2").textContent = "I love you too, Ammu! ❤️";
  

}
