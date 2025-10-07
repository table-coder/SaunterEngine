// DO NOT TOUCH ANYTHING FROM HERE UNLESS YOU KNOW WHAT YOU'RE DOING!!!!
try {
    document.getElementById("MAIN").remove();
} catch (e) {};



const MAIN = document.createElement("script");
let SCRIPTS_LOADED = [];
MAIN.id = "MAIN";
MAIN.src = vm._ap + "source/Main.js";
MAIN.onload = () => {
    SCRIPTS_LOADED.push("MAIN");
};
document.body.appendChild(MAIN);