let one = document.getElementById("one");
let two = document.getElementById("two");
let output = document.getElementById("output");

function doAdd() {
    let sum = String(Number(one.value) + Number(two.value));
    displayResult(sum);
}

function doSubtract() {
    let sum = String(Number(one.value) - Number(two.value));
    displayResult(sum);
}

function doMultiply() {
    let sum = String(Number(one.value) * Number(two.value));
     displayResult(sum);
}

function doDivide() {
    let sum = String(Number(one.value) / Number(two.value));
    displayResult(sum);
}

function doPower() {
    let base = Number(one.value);
    let exp = Number(two.value);
    let sum = 1;

    if (exp === 0) {
        output.innerHTML = "1";
        return;
    }

    if (exp < 0) {
        for (let i = 0; i < -exp; i++) {
            sum = sum / base;
        }
    } else {
        for (let i = 0; i < exp; i++) {
            sum = sum * base;
        }
    }

    displayResult(sum);
}

function doClear() {
    one.value = "";
    two.value = "";
    output.innerHTML = "";
    output.style.backgroundColor = "transparent";

}

function displayResult(result) {
    output.innerHTML = String(result);
    output.style.backgroundColor = "rgb(176, 199, 255)";

    if (result < 0) {
        output.style.color = "red";  
    } else {
        output.style.color = "black";   
    }
}