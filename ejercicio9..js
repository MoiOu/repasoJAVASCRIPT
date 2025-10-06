function pedirContraseña() {
    const contrasenaCorrecta = "hola";
    do {
        contrasenaIngresada = prompt("Introduce una contraseña", "");
        if (contrasenaIngresada === contrasenaCorrecta) {
            console.log("Contraseña correcta: " + contrasenaIngresada);
        } else {
            console.log("Contraseña incorrecta, inténtalo de nuevo.");
        }
    } while (contrasenaIngresada !== contrasenaCorrecta);
}


pedirContraseña();

