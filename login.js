// Este codigo sirve para validar el inicio de seccion,verificando que el numero de control y la contrasena ingresados coincidan con los datos de un usuariop registrado

//Si los datos son correctos, muestra un mensaje de bienvenida y dirige al usuario a inicio.html; si son incorrectos, muestra una alerta de error.

const formularioLogin = document.getElementById("loginForm");
//tres tristes tigres trgaban trigo en un trigal
formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

  
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {
        alert("¡Bienvenido," + usuarioEncontrado.nombre + "!");

        window.location.href = "inicio.html";
    } else {
        alert("Número de control o contraseña incorrectos.");
    }
});
