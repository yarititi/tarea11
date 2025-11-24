// Mostrar popup si no se ha aceptado antes
if (!localStorage.getItem("cookieAccepted")) {
    document.getElementById("cookie-popup").style.display = "block";
}

// Botón aceptar cookies
document.getElementById("accept-btn").addEventListener("click", function () {
    localStorage.setItem("cookieAccepted", "true");
    document.getElementById("cookie-popup").style.display = "none";
});

// Botón para restablecer cookies
document.getElementById("reset-cookies").addEventListener("click", () => {
    localStorage.removeItem("cookieAccepted");
    location.reload(); // recarga para mostrar el popup otra vez
});
