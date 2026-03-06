document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let message=document.getElementById("message").value.trim();

let emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let valid=true;

document.getElementById("nameError").innerText="";
document.getElementById("emailError").innerText="";
document.getElementById("messageError").innerText="";
document.getElementById("success").innerText="";

if(name===""){
document.getElementById("nameError").innerText="Name is required";
valid=false;
}

if(!emailRegex.test(email)){
document.getElementById("emailError").innerText="Invalid email";
valid=false;
}

if(message===""){
document.getElementById("messageError").innerText="Message cannot be empty";
valid=false;
}

if(valid){
document.getElementById("success").innerText="Message sent successfully!";
document.getElementById("contactForm").reset();
}

});