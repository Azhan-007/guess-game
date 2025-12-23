document.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const inputvalue = document.getElementById("value").value;
    if (!inputvalue) {
        return;
    }
    const randomNumber = randomNumberGenerator();
    if (Number(inputvalue) === randomNumber) {
        document.getElementById("result").innerText = "Congratulations! You guessed the correct number.";
    } else {
        document.getElementById("result").innerText = `Sorry, the correct number was ${randomNumber}. Try again!`;

        if (Number(inputvalue) + 10 > randomNumber) {
            document.getElementById("message").innerText = "You're very close but higher!";
        } else if (Number(inputvalue) - 10 < randomNumber) {
            document.getElementById("message").innerText = "You're very close but lower!";
        }
}};

const randomNumberGenerator = () => {
    const number = Math.floor(Math.random() * 100);
    return number;
};