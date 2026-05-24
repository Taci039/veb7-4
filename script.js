function faktorialHesabla() {
    let inputDeyeri = document.getElementById("ededInput").value;
    let eded = parseInt(inputDeyeri);
    
    if (isNaN(eded) || eded < 0) {
        alert("Zəhmət olmasa düzgün və müsbət bir ədəd daxil edin!");
        return;
    }

    let faktorial = 1;

    for (let i = 1; i <= eded; i++) {
        faktorial *= i;
    }
    console.log(eded + "! = " + faktorial);

    document.getElementById("neticeEkrani").innerText = eded + "! = " + faktorial;
}