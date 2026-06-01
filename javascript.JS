let cookies = 0;
let clickPower = 1;

let btncookie = document.getElementById("btn-cookie");
let textScore = document.getElementById("score");

btncookie.addEventListener("click", function() {
    cookies += clickPower;
    textScore.textContent = `${cookies}`;
});

let btnGranny = document.getElementById("btn-Granny");
let grannyCost = 15;

btnGranny.addEventListener("click", function() {
    if (cookies >= grannyCost) {
        cookies -= grannyCost;
        clickPower++;

        textScore.textContent = cookies;
        grannyCost = Math.floor(grannyCost * 1.5);
        btnGranny.textContent = `Buy Granny (Cost: ${grannyCost} cookies)`;
    } else {
        alert("Not enough cookies!");
    }
});

let btnFactory = document.getElementById("btn-Factory");
let factoryCost = 100;

btnFactory.addEventListener("click", function() { 
    if (cookies >= factoryCost) {
        cookies -= factoryCost;
        textScore.textContent = `${cookies}`;

        factoryCost = Math.floor(factoryCost * 1.5);
        btnFactory.textContent = `Buy Factory (Cost: ${factoryCost} cookies)`;

        setInterval(function() {
            cookies ++;
            textScore.textContent = `${cookies}`;
        }, 1000);
    } else {
        alert("Not enough cookies!");
    }
});