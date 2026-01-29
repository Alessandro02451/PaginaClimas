const form = document.querySelector(".formulario");

form.addEventListener("submit",  function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const direccion = document.getElementById("direccion").value.trim();

    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const numero = document.getElementById("numero").value;
    const inputnumero = document.getElementById("numero");

    const modelo = document.getElementById("modelo").value;

    const tonelaje = document.querySelector('input[name="tonelaje"]:checked');
    const voltaje = document.querySelector('input[name="voltaje"]:checked');

    if (nombre===""){
        document.getElementById("nombre").focus();
        Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa tu nombre"
    }); 
        return;
    }

    if (apellidos==""){
        document.getElementById("apellidos").focus();
           Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa tus apellidos"
    });
        return;
    }

    if (direccion==""){
        document.getElementById("direccion").focus();
        Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa tu direccion"
    });
        return;
    }

    if (!emailRegex.test(email)){
        document.getElementById("email").focus();
        Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: 'Correo no valido falta "@" en tu correo'
    });
         return;
    }

    if(numero == ""){
        document.getElementById("numero");
        Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa tu numero de telefono"
    });
        return;
    }

    inputnumero.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
     })

     if (numero.length < 10){
        document.getElementById("numero").focus();
        Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa numero con 10 digitos"
    });
        
       return;
    }

     if (modelo === "") {
      Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Selecciona modelo de climas"
    });
        return;
    }

     if (!tonelaje) {
       Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa el tonelaje"
    });
    return;
  }

  if (!voltaje) {
       Swal.fire({
        icon: "error",
        title: "A ocurrido un error",
        text: "Ingresa el voltaje"
    });
    return;
    }

     Swal.fire({
        icon: "success",
        title: "Listo",
        text: "Se a enviado correctamente"
    });
  form.submit();
});


        


