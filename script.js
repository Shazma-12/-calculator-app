const display = document.getElementById('display');

function press(val) {
    // / ko actual division sign se replace karke display mein show karo
    display.value += val;
}

function clearAll() {
    display.value = '';
}

function calculate() {
    try {
        // × aur ÷ ko * aur / se replace karo calculate karne ke liye
        let expr = display.value
            .replace(/×/g, '*')
            .replace(/÷/g, '/');
        display.value = eval(expr);
    } catch (e) {
        display.value = 'Error';
    }
}
