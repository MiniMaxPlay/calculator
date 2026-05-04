let plus = document.querySelector('#plus')
let minus = document.querySelector('#minus')
let multiplication = document.querySelector('#multiplication')
let divide = document.querySelector('#divide')

plus.onclick = function() {
    let num1 = document.querySelector("#number_1");
    let num2 = document.querySelector("#number_2");

    if (num1.value == "" && num2.value == "") {
        document.querySelector("#output").textContent = "Ошибка: заполните оба поля!";
    }
    else if (isNaN(num1.value) || isNaN(num2.value)) {
        document.querySelector("#output").textContent = "Ошибка: Введите числовые значения в оба поля!";
    }
    else {
        let num3 = Number(num1.value) + Number(num2.value);
    
        document.querySelector("#output").textContent = num3;
    }
}
minus.onclick = function() {
    let num1 = document.querySelector("#number_1");
    let num2 = document.querySelector("#number_2");

    if (num1.value == "" && num2.value == "") {
        document.querySelector("#output").textContent = "Ошибка: заполните оба поля!";
    }
    else if (isNaN(num1.value) || isNaN(num2.value)) {
        document.querySelector("#output").textContent = "Ошибка: Введите числовые значения в оба поля!";
    }
    else {
        let num3 = num1.value - num2.value;
    
        document.querySelector("#output").textContent = num3;
    }
}
multiplication.onclick = function() {
    let num1 = document.querySelector("#number_1");
    let num2 = document.querySelector("#number_2");

    if (num1.value == "" && num2.value == "") {
        document.querySelector("#output").textContent = "Ошибка: заполните оба поля!";
    }
    else if (isNaN(num1.value) || isNaN(num2.value)) {
        document.querySelector("#output").textContent = "Ошибка: Введите числовые значения в оба поля!";
    }
    else {
        let num3 = num1.value * num2.value;
    
        document.querySelector("#output").textContent = num3;
    }
}
divide.onclick = function() {
    let num1 = document.querySelector("#number_1");
    let num2 = document.querySelector("#number_2");

    if (num1.value == "" && num2.value == "") {
        document.querySelector("#output").textContent = "Ошибка: заполните оба поля!";
    }
    if (isNaN(num1.value) || isNaN(num2.value)) {
        document.querySelector("#output").textContent = "Ошибка: Введите числовые значения в оба поля!";
    }
    else if (num2.value == 0) {
        document.querySelector("#output").textContent = "Ошибка: Деление на ноль невозможно!";
    }
    else {
        let num3 = num1.value / num2.value;
    
        document.querySelector("#output").textContent = num3;
    }
}
