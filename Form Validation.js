function validateForm(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    
    //reset prevoius massages
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let Valid = true;

    
    let userPattern= /^[A-Za-z][A-Za-z0-9_.]{7,}$/;

    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML="The Username must start with an Alphabet and have minimum 8 characters long";

        valid = false;

    }

    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if(!passwordPattern.test(password)){
        document.getElementaryById("passwordError").innerHTML="Password must contain uppercase, number and special characters";
        valid=false;
    }

    let emailPattern=/^[A-za-z0-9][A-za-z0-9, +-]*@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[a-Za-z]{2,}$/;
    if(!emailPattern.test(email)){
        document.getElementaryById("emailerror").innerHTML="Please enter a vaild email address.";

        valid=false;
    }
    if(valid){
        document.getElementById("result").innerHTML="Registratuion Successful";
        document.getElementById("result").className="success";


        return false;
    }
        


    

}