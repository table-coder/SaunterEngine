class Main {
    setRuntimeVar(VAR, VAL){
        vm.runtime.variables[VAR] = VAL;
    }
    getRuntimeVariable(VAR){
        return vm.runtime.variables[VAR];
    }
    /*
    broadcast({ MESSAGE }) {
        vm.runtime.startHats('event_whenbroadcastreceived', {
            BROADCAST_OPTION: MESSAGE
        });
    }
    */
}
const gameMain = new Main();
gameMain.setRuntimeVar("testy", "ww");