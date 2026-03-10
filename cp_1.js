//Count Characters as the User Types
const userName = document.getElementById("userName"); 
userName.addEventListener("keydown", (event) => { 
    console.log(`Key pressed: ${event.key}`);
});
const email = document.getElementById("email"); 
email.addEventListener("keydown", (event) => { 
    console.log(`Key pressed: ${event.key}`); 
});
const comments = document.getElementById("comments"); 
comments.addEventListener("keydown", (event) => { 
    console.log(`Key pressed: ${event.key}`); 
});
const submitButton = document.getElementById("submit"); 
submitButton.addEventListener("keydown", (event) => { 
    console.log(`Key pressed: ${event.key}`); 
});