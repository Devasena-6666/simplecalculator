// Get display and all buttons
const display = document.getElementById("display");
const buttons = document.querySelectorAll("input[type='button']");

// Add event listener to each button
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.value;

        if (value === "AC") {
            display.value = "";
        } else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        } else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch (e) {
                display.value = "Error";
            }
        } else {
            display.value += value;
            display.scrollLeft = display.scrollWidth;
        }
    });
});
