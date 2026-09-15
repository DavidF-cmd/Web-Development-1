console.log("Hello, World!");

const name = "John";console.log(name); let age = 25;console.log(age); const favouriteAnimal = "Red Panda";console.log(favouriteAnimal)

const userName = prompt("What is your name?");console.log(userName);

console.log("Hello " + userName + "!" + "Welcome to JavaScript.")

const userage = prompt("What is your age?");console.log(userage);

if (userage >= 18) {    console.log("You are an adult.");} else {    console.log("You are under 18.");}

function greetUser(name) {    console.log(`Hello ${name}!`);}greetUser("Anna");greetUser("Marcus");greetUser("Chihiro");

const heading = document.getElementById("title");console.log(heading);heading.textContent = "Welcome to this website!";

const title = document.getElementById("title");const button = document.getElementById("changeButton");button.addEventListener("click", function() {    title.textContent = "The title has changed!";});


alert("Huzzah!");



