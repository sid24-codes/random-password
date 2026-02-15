const generateBtn = document.getElementById("generate-btn");
const passwordDisplay = document.getElementById("password-display");
const copyBtn = document.querySelector(".copy-button");
const alertContainer = document.querySelector(".alert-container");

generateBtn.addEventListener("click", () => {
    const chars = 
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$&";

    let password = "";

    for(let i=0; i<10; i++){
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordDisplay.value = password;
});

copyBtn.addEventListener("click", () => {

    if(passwordDisplay.value === "") return;

    navigator.clipboard.writeText(passwordDisplay.value);

    alertContainer.style.display = "block";
    alertContainer.innerText = "Password Copied!";
    passwordDisplay.value = "";


    setTimeout(()=>{
        alertContainer.style.display = "none";
    },2000);
});
