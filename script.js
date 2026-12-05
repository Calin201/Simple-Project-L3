

document.querySelector("h1").textContent = "Laboratorul 4 - DOM";

console.log("Laboratorul 4 functioneaza!");

function changeMessage() {
    document.querySelector("h1").textContent =
        "Creativitatea nu are limite!";

    document.querySelector(".bottom-text p").textContent =
        "Ai făcut primul pas spre dezvoltarea web dinamică!";
}
let backgroundIndex = 0;

function changeBackground() {
   const backgrounds = [
    "linear-gradient(135deg, #e8f5e9, #c8e6c9, #f1f8e9)",
    "linear-gradient(135deg, #dcedc8, #a5d6a7, #e8f5e9)",
    "linear-gradient(135deg, #b2dfdb, #80cbc4, #e0f2f1)",
    "linear-gradient(135deg, #1b4332, #40916c, #95d5b2)",
    "linear-gradient(135deg, #d8f3dc, #b7e4c7, #74c69d)",
    "linear-gradient(135deg, #dbeafe, #bfdbfe, #dcfce7)"
];

    backgroundIndex = (backgroundIndex + 1) % backgrounds.length;

    document.body.style.background = backgrounds[backgroundIndex];
}