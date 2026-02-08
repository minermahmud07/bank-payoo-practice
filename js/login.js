

document.getElementById("login-btn").addEventListener("click",function(event){
     event.preventDefault();

     const phoneNumber = document.getElementById("phone-num").value;
     
     const pinNumber = document.getElementById("pin-num").value;
      const convertedpin = parseInt(pinNumber);

     if(phoneNumber.length === 11){
        if(convertedpin===1234){
            window.location.href = "main.html";
        }
        else{
            alert("pin thik nai")
        }
     } 
     else{
        alert("number thik nai")
     }

})