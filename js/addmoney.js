document.getElementById("login-add-money").addEventListener("click", function (event) {
    event.preventDefault();

    const mainbln = document.getElementById("main-bln").innerText;
    const conMainBln = parseInt(mainbln);

    const pinNumber2 = document.getElementById("pin-num-2").value;
    // const conPinNum = parseInt(pinNumber2);

    const amntNumber = document.getElementById("amnt-num").value;
    const conAmntNum = parseInt(amntNumber);



    if (pinNumber2 === "1234") {
        const sum = conMainBln + conAmntNum;
        document.getElementById("main-bln").innerText = sum;

    }
    else {
        alert("pin thik nai")
    }






})