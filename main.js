const questions = [...document.querySelectorAll(".question")];

let currentlyOpened = 0;

questions.forEach((q, index) => {
  const btn = q.querySelector(".question-header");

  btn.addEventListener("click", () => {
    if (currentlyOpened !== -1 && currentlyOpened !== index)
      questions[currentlyOpened].classList.remove("collapsed");

    q.classList.toggle("collapsed");

    currentlyOpened = index;
  });
});
