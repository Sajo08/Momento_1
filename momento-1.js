// Desafío Momento 1 

//Credenciales quemadas
const USUARIO_CORRECTO = "admin";
const CONTRASENA_CORRECTA = "1234";

//Función principal que encapsula toda la lógica
const validarAcceso = () => {
  const MAX_INTENTOS = 3;   
  let intentos = 0;       

  // Ciclo
  while (intentos < MAX_INTENTOS) {
    intentos++;

    const usuarioIngresado = prompt(`Intento ${intentos} de ${MAX_INTENTOS} - Usuario:`) || "";
    const contrasenaIngresada = prompt(`Intento ${intentos} de ${MAX_INTENTOS} - Contraseña:`) || "";
    const usuario = usuarioIngresado;
    const contrasena = contrasenaIngresada;

    
    if (usuario === USUARIO_CORRECTO && contrasena === CONTRASENA_CORRECTA) {
      console.log(`¡Bienvenido al sistema, ${usuario}!`);
      return; 
    } else {
      
      if (intentos < MAX_INTENTOS) {
        console.log(`Datos incorrectos. Intento ${intentos} de ${MAX_INTENTOS}.`);
      } else {
        
        console.log("Usuario bloqueado. Ha superado el número de intentos.");
      }
    }
  }
};

validarAcceso();
