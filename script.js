document.addEventListener("DOMContentLoaded", () => {
    const inicio = document.getElementById("inicio");
    const registro = document.getElementById("registro");
    const productos = document.getElementById("productos");
    const carrito = document.getElementById("carrito");
    const resumen = document.getElementById("resumen");
    const totalTexto = document.getElementById("total");

    const linkProductos = document.getElementById("linkProductos");
    const linkCarrito = document.getElementById("linkCarrito");
    const btnIrRegistro = document.getElementById("btnIrRegistro");

    const SECRET_USER = "alumno";
    const SECRET_PASS = "2025";
    const STORAGE_KEY = "tiendaUsuario";
    const CARRITO_KEY = "carritoAnime";

    let sesionActiva = false;
    let carritoActual = [];

    // --- Ir a registro desde bienvenida ---
    btnIrRegistro.addEventListener("click", () => {
        inicio.classList.add("oculto");
        registro.classList.remove("oculto");
    });

    // --- Registro ---
    document.getElementById("formRegistro").addEventListener("submit", (e) => {
        e.preventDefault();
        const usuario = document.getElementById("regUsuario").value.trim();
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const pass = document.getElementById("password").value;
        const passConf = document.getElementById("passwordConfirm").value;

        if (pass !== passConf) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const usuarioObj = { usuario, nombre, email, password: pass };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarioObj));
        alert("Registro exitoso. Ahora inicia sesión.");
        e.target.reset();
    });

    // --- Login ---
    document.getElementById("btnLogin").addEventListener("click", () => {
        const user = document.getElementById("loginUsuario").value.trim();
        const pass = document.getElementById("loginPassword").value.trim();
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if ((user === SECRET_USER && pass === SECRET_PASS) ||
            (stored && user === stored.usuario && pass === stored.password)) {

            sesionActiva = true;
            registro.classList.add("oculto");
            productos.classList.remove("oculto");
            linkProductos.classList.remove("deshabilitado");
            linkCarrito.classList.remove("deshabilitado");
            alert("Bienvenido a AnimeVerse Store 💮");

        } else {
            alert("Usuario o contraseña incorrectos.");
        }
    });

    // --- Agregar productos al carrito ---
    document.querySelectorAll(".agregar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const producto = e.target.parentElement;
            const nombre = producto.querySelector("h3").textContent;
            const precio = parseFloat(producto.querySelector("p").textContent.replace("$", ""));
            carritoActual.push({ nombre, precio });
            localStorage.setItem(CARRITO_KEY, JSON.stringify(carritoActual));
            alert(`${nombre} agregado al carrito 🛒`);
        });
    });

    // --- Finalizar compra ---
    document.getElementById("btnFinalizar").addEventListener("click", () => {
        const guardado = JSON.parse(localStorage.getItem(CARRITO_KEY));
        if (!guardado || guardado.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }
        productos.classList.add("oculto");
        carrito.classList.remove("oculto");
        mostrarCarrito();
    });

    // --- Mostrar carrito ---
    function mostrarCarrito() {
        const guardado = JSON.parse(localStorage.getItem(CARRITO_KEY)) || [];
        if (guardado.length === 0) {
            resumen.innerHTML = "<p>Tu carrito está vacío.</p>";
            totalTexto.textContent = "";
            return;
        }
        let total = 0;
        let lista = "<ul>";
        guardado.forEach(item => {
            lista += `<li>${item.nombre} - $${item.precio.toFixed(2)}</li>`;
            total += item.precio;
        });
        lista += "</ul>";
        resumen.innerHTML = lista;
        totalTexto.textContent = `Total: $${total.toFixed(2)}`;
    }

    // --- Vaciar carrito ---
    document.getElementById("btnVaciar").addEventListener("click", () => {
        localStorage.removeItem(CARRITO_KEY);
        carritoActual = [];
        mostrarCarrito();
        alert("Carrito vaciado 🗑️");
    });

    // --- Volver a productos desde carrito ---
document.getElementById("btnVolverProductos").addEventListener("click", () => {
    carrito.classList.add("oculto");
    productos.classList.remove("oculto");
});

// --- Pago con tarjeta ---
document.getElementById("formPago").addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombreTarjeta").value.trim();
    const numero = document.getElementById("numeroTarjeta").value.trim();
    const exp = document.getElementById("expiracion").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!nombre || numero.length !== 16 || exp.length !== 5 || cvv.length !== 3) {
        alert("Por favor, revisa los datos de la tarjeta.");
        return;
    }

    // Simular pago exitoso
    document.getElementById("formPago").classList.add("oculto");
    document.getElementById("confirmacionPago").classList.remove("oculto");
    localStorage.removeItem(CARRITO_KEY);
    carritoActual = [];
    resumen.innerHTML = "";
    totalTexto.textContent = "";

    alert("Pago realizado con éxito 💳 ¡Gracias por tu compra!");
});


    // --- Salir ---
    document.getElementById("btnSalir").addEventListener("click", () => {
        sesionActiva = false;
        localStorage.removeItem(CARRITO_KEY);
        carrito.classList.add("oculto");
        inicio.classList.remove("oculto");
        linkProductos.classList.add("deshabilitado");
        linkCarrito.classList.add("deshabilitado");
        alert("Has cerrado sesión. ¡Gracias por visitarnos!");
    });

    // --- Navegación protegida ---
    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", (e) => {
            if (e.target.classList.contains("deshabilitado") && !sesionActiva) {
                e.preventDefault();
                alert("Debes iniciar sesión primero.");
            }
        });
    });
});
