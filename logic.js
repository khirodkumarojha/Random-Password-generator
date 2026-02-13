const passwordBox = document.getElementById("password");
const length = 8; // defining password length

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbols = "@#$%&!";

 const allChars = upperCase +lowerCase +number+symbols;

function generatePasssword() {
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random() * number.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    // breaking the code.. says that each line pick the random  character  and  put it in the password variable  

    while(length>password.length){ // it add the remainig no of characters if the password length is short
        password +=allChars[Math.floor(Math.random()*allChars.length)];
    }
    passwordBox.value=password;

}
function copyPassword(){
    passwordBox.select();
    document.execCommand("copy");
}


