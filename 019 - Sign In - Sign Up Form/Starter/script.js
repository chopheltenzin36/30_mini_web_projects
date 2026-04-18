const signIn = document.querySelector(".signin");
const signUp = document.querySelector(".signup");
const Container = document.querySelector(".container");
const Submit = document.querySelector(".submit");

signIn.addEventListener("click", () => {
    Container.classList.add("change");
    Submit.textContent = "Sign In";
});
signUp.addEventListener("click", () => {
    Container.classList.add("change");
    Submit.textContent = "Sign Up";
});