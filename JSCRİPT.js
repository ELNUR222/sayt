// Sadə form göndərmə üçün JavaScript əlavə edilir (bu, formu konsolda göstərir)
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    
    console.log("Ad: " + name);
    console.log("E-poçt: " + email);
    console.log("Mesaj: " + message);
    
    alert("Mesajınız göndərildi!");
});