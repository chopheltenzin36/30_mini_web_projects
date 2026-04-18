const container = document.querySelector(".container")
const signUplink = document.querySelector(".signup-link")
const signInlink = document.querySelector(".signin-link")

signUplink.addEventListener("click", () => {
    container.classList.add("navigate");
})

signInlink.addEventListener("click", () => {
    container.classList.remove("navigate");
})