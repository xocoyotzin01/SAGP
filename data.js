// data.js - BASE UNIFICADA SADE
// Ingresos (Histórico) + Gasto (Muestra 2026)

// 1. INGRESOS (Tu base histórica)
const datosHacendarios = [
    {id:0, concepto:"Total", nivel:1, datos:{"2025":{obs:9302015}, "2026":{prog:9302015}}}
    // ... (Pega aquí tu base histórica completa)
];
const datosDeflactores = {"2025":128.5, "2026":133.4};

// 2. GASTO 2026 (Muestra Generada)
const datosGasto = {
    meta: { anio: 2026, inflacion: 3.8 },
    items: [
        // RAMOS
        {id:"R01", t:"Ramo", c:"01", n:"Poder Legislativo", v:17529076499, v_ant:16760629404, d:{c:17100910167, i:428166332, p:0}},
        {id:"R07", t:"Ramo", c:"07", n:"Defensa Nacional", v:259433800000, v_ant:240000000000, d:{c:180000000000, i:20000000000, p:59433800000}},
        {id:"R12", t:"Ramo", c:"12", n:"Salud", v:198000000000, v_ant:140000000000, d:{c:150000000000, i:48000000000, p:0}},
        {id:"R50", t:"Ramo", c:"50", n:"IMSS", v:1590309000000, v_ant:1480920417260, d:{c:800000000000, i:5000000000, p:785000000000}},
        
        // PROGRAMAS CLAVE
        {id:"R50-E010", t:"Programa", c:"E010", n:"Servicios de atención a la salud (IMSS)", sub:"Ramo 50", v:593043800000, v_ant:550000000000, d:{c:590000000000, i:3043800000, p:0}},
        {id:"R20-P001", t:"Programa", c:"P001", n:"Pensión Adultos Mayores", sub:"Bienestar", v:480000000000, v_ant:465048000000, d:{c:0, i:0, p:480000000000}},
        
        // UNIDADES
        {id:"R01-UR100", t:"Unidad", c:"100", n:"H. Cámara de Diputados", sub:"Poder Legislativo", v:9298861809, v_ant:9066000000, d:{c:5998386550, i:111589840, p:0}}
    ]
};