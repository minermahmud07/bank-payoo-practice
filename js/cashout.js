document.getElementById("login-cash-out").addEventListener("click", function (event) {
    event.preventDefault();

    const mainbln2 = document.getElementById("main-bln").innerText;
    const conMainBln2 = parseInt(mainbln2);

    const pinNumber3 = document.getElementById("pin-num-3").value;
    // const conPinNum = parseInt(pinNumber2);

    const agntNumber = document.getElementById("amnt-num-2").value;
    const conAgntNum = parseInt(agntNumber);



    if (pinNumber3 === "1234") {
        const add = conMainBln2 - conAgntNum;
        document.getElementById("main-bln").innerText = add;

    }
    else {
        alert("pin thik nai")
    }






})