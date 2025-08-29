// Definir la función calcularResultado fuera del evento DOMContentLoaded
function calcularResultadoRifle() {
    // Obtener los valores ingresados por el usuario
    var BaseCrit = document.getElementById('BaseCrit').value ?? 0;
        if (BaseCrit=== ""){
        BaseCrit= 0;
    }
    if (BaseCrit === null || isNaN(BaseCrit)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        BaseCrit = parseFloat(BaseCrit) / 100;
    }
    var Pointstrike = document.getElementById('Pointstrike').checked ? 1.5 : 0;
    var CriticalDelay = document.getElementById('CriticalDelay').checked ? 2.0 : 0;
    var Argonscope = document.getElementById('Argonscope').checked ? 1.35 : 0;
    var Galvanizedscope = document.getElementById('Galvanizedscope').checked ? 3.2 : 0;
    var Protonjet = document.getElementById('Protonjet').checked ? 1.2 : 0;

    var AddBuffR = document.getElementById('AddBuffR').value ?? 0;
        if (AddBuffR === ""){
        AddBuffR = 0;
    }
    if (AddBuffR === null || isNaN(AddBuffR)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        AddBuffR = parseFloat(AddBuffR) / 100;
    }
    var FlatCritR = document.getElementById('FlatCritR').value ?? 0;
        if (FlatCritR === ""){
        FlatCritR = 0;
    }
    if (FlatCritR === null || isNaN(FlatCritR)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        FlatCritR = parseFloat(FlatCritR) / 100;
    }
    // Realizar los cálculos
    const resultadoR = BaseCrit * (1 + Pointstrike + CriticalDelay + Argonscope + Galvanizedscope + Protonjet + AddBuffR /* + Agregar otros MODs */) + FlatCritR;

    // Mostrar el resultado en la página web
    document.getElementById('resultadoR').textContent = (resultadoR * 100).toFixed(2);
}
;
function calcularResultadoPistol() {
    // Obtener los valores ingresados por el usuario
    // Mods arma secundaria

    var BaseCritP = document.getElementById('BaseCritP').value ?? 0;
        if (BaseCritP === ""){
        BaseCritP = 0;
    }
    if (BaseCritP === null || isNaN(BaseCritP)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        BaseCritP = parseFloat(BaseCritP) / 100;
    }
    var Pistolgambit = document.getElementById('Pistolgambit').checked ? 1.2 : 0;
    var Primedpistolgambit = document.getElementById('Primedpistolgambit').checked ? 1.87 : 0;
    var Hydrauliccrosshairs = document.getElementById('Hydrauliccrosshairs').checked ? 1.35 : 0;
    var Galvanizedcrosshairs = document.getElementById('Galvanizedcrosshairs').checked ? 3.2 : 0;
    var Creepingbulleye = document.getElementById('Creepingbulleye').checked ? 2.0 : 0;

    var AddBuffP = document.getElementById('AddBuffP').value ?? 0;
        if (AddBuffP === ""){
        AddBuffP = 0;
    }
    if (AddBuffP === null || isNaN(AddBuffP)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        AddBuffP = parseFloat(AddBuffP) / 100;
    }

    var FlatCritP = document.getElementById('FlatCritP').value ?? 0;
        if (FlatCritP === ""){
        FlatCritP = 0;
    }
    if (FlatCritP === null || isNaN(FlatCritP)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        FlatCritP = parseFloat(FlatCritP) / 100;
    }

    // Realizar los cálculos
    const resultadoP = BaseCritP * (1 + Pistolgambit + Primedpistolgambit + Hydrauliccrosshairs + Galvanizedcrosshairs + Creepingbulleye + AddBuffP /* + Agregar otros MODs */) + FlatCritP;

    // Mostrar el resultado en la página web
    document.getElementById('resultadoP').textContent = (resultadoP * 100).toFixed(2);
}
;
function calcularResultadoShotgun() {
    // Obtener los valores ingresados por el usuario

    var BaseCritS = document.getElementById('BaseCritS').value ?? 0;
        if (BaseCritS === ""){
        BaseCritS = 0;
    }
    if (BaseCritS === null || isNaN(BaseCritS)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        BaseCritS = parseFloat(BaseCritS) / 100;
    }

    var Blunderbuss = document.getElementById('Blunderbuss').checked ? 0.9 : 0;
    var CriticalDeceleration = document.getElementById('CriticalDeceleration').checked ? 2.0 : 0;
    var Motussetup = document.getElementById('Motussetup').checked ? 1.0 : 0;
    var Lasersight = document.getElementById('Lasersight').checked ? 1.2 : 0;

    var AddBuffS = document.getElementById('AddBuffS').value ?? 0;
        if (AddBuffS === ""){
        AddBuffS = 0;
    }
    if (AddBuffS === null || isNaN(AddBuffS)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        AddBuffS = parseFloat(AddBuffS) / 100;
    }

    var FlatCritS = document.getElementById('FlatCritS').value ?? 0;
        if (FlatCritS === ""){
        FlatCritS = 0;
    }
    if (FlatCritS === null || isNaN(FlatCritS)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        FlatCritS = parseFloat(FlatCritS) / 100;
    }

    // Realizar los cálculos
    const resultadoS = BaseCritS * (1 + Blunderbuss + CriticalDeceleration + Motussetup + Lasersight + AddBuffS /* + Agregar otros MODs */) + FlatCritS;

    // Mostrar el resultado en la página web
    document.getElementById('resultadoS').textContent = (resultadoS * 100).toFixed(2);
}
function calcularResultadoMelee() {
    // Obtener los valores ingresados por el usuario
    
    var BaseCritM = document.getElementById('BaseCritM').value ?? 0;
        if (BaseCritM === ""){
        BaseCritM = 0;
    }
    if (BaseCritM === null || isNaN(BaseCritM)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        BaseCritM = parseFloat(BaseCritM) / 100;
    }

    var truesteel = document.getElementById('truesteel').checked ? 1.2 : 0;
    var bloodrush = document.getElementById('bloodrush').checked ? 4.4 : 0;  //sugerencia: pedir al usuario un valor que indique el contador de combo
    var maimingstrike = document.getElementById('maimingstrike').checked ? 1.5 : 0;
    var markofthebeast = document.getElementById('markofthebeast').checked ? 1.2 : 0;
   
    
    var valorX = document.getElementById('sacrificialsteel').checked ? 1 : 0;
    var valorY = document.getElementById('gladiatorset').checked ? 1 : 0;   //ERROR: recalcular el valor critico total en base al contador de combo maximo (actualmente se esta usando el minimo)
    var valorC = document.getElementById('variableC').value;   
    var valorD = document.getElementById('variableD').value;

    var AddBuffM = document.getElementById('AddBuffM').value ?? 0;
        if (AddBuffM === ""){
        AddBuffM = 0;
    }

    if (AddBuffM === null || isNaN(AddBuffM)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        AddBuffM = parseFloat(AddBuffM) / 100;
    }

    var FlatCritM = document.getElementById('FlatCritM').value ?? 0;
        if (FlatCritM === ""){
        FlatCritM = 0;
    }
    if (FlatCritM === null || isNaN(FlatCritM)) {
        alert("Por favor ingrese un valor numérico válido.");
    } else {
        FlatCritM = parseFloat(FlatCritM) / 100;
    }
    
    // calcula el critico total                                                     //valorC=gladiatorBonusSet              valorD=sacrificialBonusSet
    const resultadoM = BaseCritM * (1 + truesteel + bloodrush + 4*((valorY * (parseFloat(valorC)))) + (valorX * (parseFloat(valorD))) + maimingstrike + markofthebeast + AddBuffM /* + Agregar otros MODs */) + FlatCritM ;
                                                    //crear una variable combo para calcular los valores exactos de bloodrush/gladiatorSet
    // Mostrar el resultado en la página web
    document.getElementById('resultadoM').textContent = (resultadoM * 100).toFixed(2);
}
function mostrarSteelSet() {
    var sacrificial = document.getElementById("sacrificial");
    
    if (document.getElementById("sacrificialsteel").checked) {
        sacrificial.style.display = "block";
    } 
        else {
        sacrificial.style.display = "none";
    }
}
function mostrarGladiatorSet() {
    var gladiator = document.getElementById("gladiator");
    
    if (document.getElementById("gladiatorset").checked) {
        gladiator.style.display = "block";
    } 
        else {
            gladiator.style.display = "none";
    }
}