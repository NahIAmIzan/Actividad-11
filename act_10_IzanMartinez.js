function calcular_fn ()
{
  
  const fechaA = document.getElementById("fecha").value;//prompt("Introduce tu fecha de nacimiento (formato: A-M-D):");
  const fechaDeNacimiento = new Date("fechaA");
  if (Number.isNaN(fechaDeNacimiento)) {
    alert("Fecha no válida. Asegúrate de usar el formato A-M-D.");
  } 
  else {
    const hoy = new Date();
  
    let edad = parseInt(hoy.getFullYear() - fechaDeNacimiento.getFullYear());

    const haCumplidoEsteAño =     hoy.getMonth() > fechaDeNacimiento.getMonth() ||
      (hoy.getMonth() === fechaDeNacimiento.getMonth() && hoy.getDate() >= fechaDeNacimiento.getDate());
  
    if (!haCumplidoEsteAño) {
    edad--;
    }
    console.log("edad: ", edad);

  const mayorEdad = edad >= 18 ? "Eres mayor de edad." : "Eres menor de edad.";

  const ahora = new Date(Date.now());
  let proxCumple = new Date(ahora.getFullYear(), fechaDeNacimiento.getMonth(), fechaDeNacimiento.getDate());
  if (proxCumple < ahora) {
    proxCumple.setFullYear(ahora.getFullYear() + 1);
  }

  const dif = proxCumple.getTime() - ahora.getTime();
  const diasRestantes = Math.ceil(dif / (1000 * 60 * 60 * 24));

  alert("Tienes" + edad + "años.\n" + mayorEdad + "\nFaltan" + diasRestantes + "días para tu próximo cumpleaños");
}

}