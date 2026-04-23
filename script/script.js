function generar(){
    return Math.floor(Math.random() * 50)
}

function disparadorUsuario(){
    let numeroUsuario = generar()
    document.getElementById("marcadorUsuario").innerHTML = numeroUsuario
    return numeroUsuario  
}

function disparadorPc(){
    let numeroUsuario = disparadorUsuario() 
    let numeroPc = generar()
    document.getElementById("marcadorPc").innerHTML = numeroPc

    if(numeroUsuario > numeroPc){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es mayor que ${numeroPc}`
    } else if(numeroPc > numeroUsuario){
        document.getElementById("resultado").innerHTML = `${numeroUsuario} es menor que ${numeroPc}`
    } else {
        document.getElementById("resultado").innerHTML = `Empate: ${numeroUsuario} = ${numeroPc}`
    }
}

