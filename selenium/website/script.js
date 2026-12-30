// JavaScript Code (script.js)
document.addEventListener("DOMContentLoaded", function () {
  // TODO: Fill in the code below
  // 1. Get the button with id "revealButton" and assign it to the variable "revealButton"
  // 2. Get the div with id "hiddenContent" and assign it to the variable "hiddenContent"
  // 3. Get the form with id "sampleForm" and assign it to the variable "sampleForm"
  // 4. Get the element with id "formMessage" and assign it to the variable "formMessage"
  // 5. Add a click event listener to "revealButton"
  //    - When clicked, set the display style of "hiddenContent" to 'block'
  // 6. Add a submit event listener to "sampleForm"
  //    - Prevent the default form submission behavior
  //    - Get the input elements with ids "name" and "age" and assign them to the variables "nameInput" and "ageInput"
  //    - Check if the length of the value in "nameInput" is greater than 8 and the value in "ageInput" is between 4 and 99 (inclusive)
  //      - If true, set the display style of "formMessage" to 'block'
  //      - If false, display an alert with the message 'Invalid input. Please check your name and age.'
  const revealButton = document.getElementById("revealButton");
  const hiddenContent = document.getElementById("hiddenContent");
  const sampleForm = document.getElementById("sampleForm");
  const formMessage = document.getElementById("formMessage");

  revealButton.addEventListener("click", function () {
    hiddenContent.style.display = "block";
  });

  sampleForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
    const age = Number(ageInput.value);

    if (
      nameInput.value.length > 8 &&
      age >= 4 &&
      age <= 99 &&
      Number.isInteger(age)
    ) {
      formMessage.style.display = "block";

      sampleForm.reset();

      return;
    }

    formMessage.style.display = "none";

    alert("Invalid input. Please check your name and age.");
  });
});
