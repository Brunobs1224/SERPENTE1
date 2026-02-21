let historico = [];
let cabeca1 = document.querySelector(".cabeca1");
let cabeca2 = document.querySelector(".cabeca2");
let cabeca3 = document.querySelector(".cabeca3");
let cabeca4 = document.querySelector(".cabeca4");
let historicocabeca3 =[];

document.addEventListener("mousemove", (e) => {
    let mousex = e.clientX;
    let mousey = e.clientY;   


    historico.push({x: mousex, y: mousey});

    if (historico.length > 10) {
        cabeca1.style.left = `${historico[historico.length-5].x}px`;
        cabeca1.style.top = `${historico[historico.length-5].y}px`;
    }

    if (historico.length > 40) {
        cabeca2.style.left = `${historico[historico.length-8].x}px`;
        cabeca2.style.top = `${historico[historico.length-8].y}px`;
    }
    if (historico.length > 70) {
        cabeca3.style.left = `${historico[historico.length-11].x}px`;
        cabeca3.style.top = `${historico[historico.length-11].y}px`;
    }
    if (historico.length > 300) {
        historico.shift();
    }
    let c3 = cabeca3.getBoundingClientRect();
    historicocabeca3.push({x: c3.x, y: c3.y});
    
    cabeca4.style.left = `${historicocabeca3[historicocabeca3.length - 3].x}px`;
    cabeca4.style.top = `${historicocabeca3[historicocabeca3.length - 3].y}px`;



});


