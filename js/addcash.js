document.getElementById("cashoutsec").style.display = "none";

document.getElementById("add-money-box").addEventListener("click", function (event) {
    event.preventDefault();

    document.getElementById("addmoneysec").style.display = "block";
    document.getElementById("cashoutsec").style.display = "none";
})  

document.getElementById("cashout-box").addEventListener("click", function (event) {
    event.preventDefault();

    document.getElementById("addmoneysec").style.display = "none";
    document.getElementById("cashoutsec").style.display = "block";
})    