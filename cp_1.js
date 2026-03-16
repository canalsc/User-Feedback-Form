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

//Display tooltips on field mouseover and hide on mouseout
const tooltip = document.getElementById("tip-name");
const fields  = [
    document.getElementById("userName"),
    document.getElementById("email"),
    document.getElementById("comments"),
];
 
fields.forEach((field) => {
    field.addEventListener("mouseover", () => {
        tooltip.classList.add("visible");
    });
 
    field.addEventListener("mouseout", () => {
        tooltip.classList.remove("visible");
    });
});

//Prevent submission if fields are empty 
