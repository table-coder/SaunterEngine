// Name: Saunter Engine Utils
// ID: seu
// Description: Extensions to make modifying Saunter Engine easier
// By: Saunter
// License: MIT

// Version V.1.0.09


(function (Scratch) {
    if (!Scratch.extensions.unsandboxed)
        throw new Error("Saunter Engine Utils run unsandboxed!");

    const Cast = Scratch.Cast;
    const vm = Scratch.vm;
    const runtime = vm.runtime;

    class SaunterEngineUtils {
        constructor() {
            this.SCRIPTS_LOADED = [];
            this.MAIN = null;
        }
        getInfo() {
            return {
                id: "seu",
                name: "Saunter Engine Utils",
                color1: "#b351f5ff",
                color2: "#9d34e3ff",
                color3: "#7826bbff",
                color4: "#6721a0ff",
                blocks: [
                    {
                        opcode: "pathifier",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "turn [PATH] into a url that links to the asset path",
                        arguments: {
                            PATH: { type: Scratch.ArgumentType.STRING, defaultValue: 'folder path' }
                        },
                    },
                    
                ]

            }
        }

        pathifier(args) {
            return vm._ap + args.PATH;
        }
        init() { // doesnt work :(
            // this removes the scripts that already exist as an element. DO NOT REMOVE THIS!!
            try {
                document.getElementById("MAIN").remove();
            } catch (e) {};


            // this adds the needed scripts. do not remove this.
            this.MAIN = document.createElement("script");
            this.MAIN.id = "MAIN";
            this.MAIN.src = "https://localhost:8000/source/Main.js";
            this.MAIN.onload = () => {
                document.body.appendChild(MAIN);
                this.SCRIPTS_LOADED.push("MAIN");
            };

        }
    }
    Scratch.extensions.register(new SaunterEngineUtils())

})(Scratch);