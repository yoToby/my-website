// Opgave 1: Skift tekst ved klik på knap
const text = document.getElementById("change-text");

document.getElementById("changeTextBtn").addEventListener("click", () => {
    if (text.innerHTML === "Ændre denne tekst:") {
        text.innerHTML = "Teksten er ændret!";
    } else {
        text.innerHTML = "Ændre denne tekst:";
    }
});


// Opgave 2: Skift baggrundsfarve ved klik på knap
document.getElementById("changeColorBtn").addEventListener("click", () => {
    document.body.classList.toggle("white-bg");
    document.getElementById("bg-status").innerHTML = document.body.classList.contains("white-bg") ? "Lys" : "Mørk";
});


// Opgave 3: Vis/skjul element ved klik på knap
document.getElementById("toggleElementBtn").addEventListener("click", () => {
    const element = document.getElementById("toggleElement");
    if (element.style.display === "") {
        element.style.display = "block";
        document.getElementById("toggleElementBtn").innerHTML = "Skjul Element";
    } else {
        element.style.display = "";
        document.getElementById("toggleElementBtn").innerHTML = "Vis Element";
    };
});


// Opgave 4: Tæl op/ned ved klik på knapper
let counter = 0;

document.getElementById("decreaseBtn").addEventListener("click", () => {
    counter--;
    document.getElementById("counter").innerHTML = counter;
});

document.getElementById("resetBtn").addEventListener("click", () => {
    counter = 0;
    document.getElementById("counter").innerHTML = counter;
});

document.getElementById("increaseBtn").addEventListener("click", () => {
    counter++;
    document.getElementById("counter").innerHTML = counter;
});

// Opgave 5: Vis antal tegn i tekstområde ved indtastning
const textArea = document.getElementById("textArea");
const charCount = document.getElementById("charCount");

textArea.addEventListener("input", () => {
    const length = textArea.value.length;
    charCount.innerHTML = length;
});

// Opgave 6 : Vis tekst fra tekstområde ved klik på knap
const inputTextArea = document.getElementById("inputTextArea");
const displayedText = document.getElementById("displayedText");

document.getElementById("displayTextBtn").addEventListener("click", () => {
    displayedText.innerHTML = inputTextArea.value;
});