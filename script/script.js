document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const errorMsg = document.getElementById("errorMessage");

  loginForm.addEventListener("submit", (e) => {
    // Evita que la página se recargue por defecto
    e.preventDefault();

    const user = usernameInput.value.trim();
    const pass = passwordInput.value.trim();

    // Enlace al que quieres mandar al usuario
    const redirectURL = "https://youtu.be/OeRIoWmQA6k?si=SSisPwWqGjVOfdQ3";

    // Si ambos campos tienen algún texto ingresado
    if (user !== "" && pass !== "") {
      errorMsg.style.display = "none";
      // Redirección
      window.location.href = redirectURL;
    } else {
      errorMsg.textContent = "Por favor, escribe un usuario y contraseña.";
      errorMsg.style.display = "block";
    }
  });
});
