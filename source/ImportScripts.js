// DO NOT TOUCH ANYTHING FROM HERE UNLESS YOU KNOW WHAT YOU'RE DOING!!!!
try {
    document.getElementById("MAIN").remove();
} catch (e) {};



const MAIN = document.createElement("script");
const SCRIPTS_LOADED = [];
MAIN.id = "MAIN";
MAIN.src = "https://localhost:8000/source/Main.js";
MAIN.onload = () => {
    SCRIPTS_LOADED.push("MAIN");
};
document.body.appendChild(MAIN);