"use strict";


/* ==========================================
   CONFIGURACIÓN DEL PROTOTIPO
========================================== */

/*
   Cambia este código únicamente por un código
   autorizado para tu entorno de pruebas.
*/

const CODIGO_PRUEBA = "1023038700-17";


/*
   Datos que se muestran después de la consulta.
   Para producción, estos datos deberían venir
   de un servidor/base de datos autorizado.
*/

const registro = {

    nombre: "Angi Katerine Garcia Castellanos",

    documento: "T.I. 1.023.038.700 de Bogotá D.C.",

    programa: "Educación Media Académica",

    titulo: "Bachiller Académico",

    fecha: "14 de diciembre de 2017",

    acta: "042"

};


/* ==========================================
   ARCHIVOS
========================================== */

const documentos = {

    acta: {
        archivo: "acta.png",
        titulo: "Acta individual de grado",
        descarga: "Acta_individual_de_grado.png"
    },

    diploma: {
        archivo: "diploma.png",
        titulo: "Diploma de grado",
        descarga: "Diploma_de_grado.png"
    }

};


/* ==========================================
   ELEMENTOS
========================================== */

const inputCodigo =
    document.getElementById("codigo");

const botonConsultar =
    document.getElementById("btnConsultar");

const mensaje =
    document.getElementById("mensaje");

const contenidoResultado =
    document.getElementById(
        "contenidoResultado"
    );

const visor =
    document.getElementById(
        "visorDocumento"
    );

const imagenDocumento =
    document.getElementById(
        "imagenDocumento"
    );

const tituloDocumento =
    document.getElementById(
        "tituloDocumento"
    );

const botonCerrar =
    document.getElementById(
        "btnCerrar"
    );


/* ==========================================
   DATOS
========================================== */

function cargarDatos() {

    document.getElementById(
        "datoNombre"
    ).textContent = registro.nombre;


    document.getElementById(
        "datoDocumento"
    ).textContent = registro.documento;


    document.getElementById(
        "datoPrograma"
    ).textContent = registro.programa;


    document.getElementById(
        "datoTitulo"
    ).textContent = registro.titulo;


    document.getElementById(
        "datoFecha"
    ).textContent = registro.fecha;


    document.getElementById(
        "datoActa"
    ).textContent = registro.acta;
}


/* ==========================================
   MOSTRAR ERROR
========================================== */

function mostrarError(texto) {

    mensaje.textContent = texto;

    mensaje.style.display = "block";
}


/* ==========================================
   LIMPIAR ERROR
========================================== */

function limpiarMensaje() {

    mensaje.textContent = "";

    mensaje.style.display = "none";
}


/* ==========================================
   CONSULTAR
========================================== */

function consultar() {

    const codigo =
        inputCodigo.value
            .trim()
            .toUpperCase();


    limpiarMensaje();


    /*
       Ocultar siempre los resultados antes
       de realizar una nueva consulta.
    */

    contenidoResultado.classList.remove(
        "mostrar"
    );


    if (codigo === "") {

        mostrarError(
            "Ingrese un código para realizar la consulta."
        );

        inputCodigo.focus();

        return;
    }


    /*
       Comparación exacta
    */

    if (codigo !== CODIGO_PRUEBA) {

        mostrarError(
            "El código ingresado no es válido."
        );

        inputCodigo.focus();

        return;
    }


    /*
       Código correcto
    */

    cargarDatos();


    contenidoResultado.classList.add(
        "mostrar"
    );


    setTimeout(() => {

        contenidoResultado.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 150);
}


/* ==========================================
   ABRIR VISOR
========================================== */

function abrirDocumento(tipo) {

    const documento =
        documentos[tipo];

    if (!documento) {
        return;
    }


    tituloDocumento.textContent =
        documento.titulo;

    imagenDocumento.src =
        documento.archivo;

    imagenDocumento.alt =
        documento.titulo;


    visor.classList.add("mostrar");

    visor.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";
}


/* ==========================================
   CERRAR VISOR
========================================== */

function cerrarDocumento() {

    visor.classList.remove(
        "mostrar"
    );

    visor.setAttribute(
        "aria-hidden",
        "true"
    );

    imagenDocumento.src = "";

    document.body.style.overflow =
        "";
}


/* ==========================================
   DESCARGAR
========================================== */

function descargarDocumento(tipo) {

    const documento =
        documentos[tipo];

    if (!documento) {
        return;
    }


    const enlace =
        document.createElement("a");


    enlace.href =
        documento.archivo;

    enlace.download =
        documento.descarga;


    document.body.appendChild(
        enlace
    );


    enlace.click();


    document.body.removeChild(
        enlace
    );
}


/* ==========================================
   IMPRIMIR
========================================== */

function imprimirDocumento(tipo) {

    const documento =
        documentos[tipo];

    if (!documento) {
        return;
    }


    const ventana =
        window.open(
            "",
            "_blank",
            "width=900,height=700"
        );


    if (!ventana) {

        alert(
            "No se pudo abrir la ventana de impresión. Permita las ventanas emergentes."
        );

        return;
    }


    ventana.document.write(`

        <!DOCTYPE html>

        <html lang="es">

        <head>

            <meta charset="UTF-8">

            <title>
                ${documento.titulo}
            </title>

            <style>

                * {
                    box-sizing: border-box;
                }

                html,
                body {

                    margin: 0;

                    padding: 0;

                    background: white;

                }

                body {

                    text-align: center;

                }

                .documento {

                    width: 100%;

                    padding: 15px;

                }

                img {

                    display: block;

                    width: auto;

                    max-width: 100%;

                    height: auto;

                    max-height: 95vh;

                    margin: auto;

                }

                @media print {

                    .documento {

                        padding: 0;

                    }

                    img {

                        width: 100%;

                        max-height: none;

                    }

                }

            </style>

        </head>

        <body>

            <div class="documento">

                <img
                    src="${documento.archivo}"
                    alt="${documento.titulo}"
                    onload="window.print();"
                >

            </div>

        </body>

        </html>

    `);


    ventana.document.close();
}


/* ==========================================
   EVENTOS
========================================== */

botonConsultar.addEventListener(
    "click",
    consultar
);


inputCodigo.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            consultar();

        }

    }
);


/* ==========================================
   DOCUMENTOS
========================================== */

document
    .getElementById("btnVerActa")
    .addEventListener(
        "click",
        () => abrirDocumento("acta")
    );


document
    .getElementById("btnVerDiploma")
    .addEventListener(
        "click",
        () => abrirDocumento("diploma")
    );


document
    .getElementById("btnDescargarActa")
    .addEventListener(
        "click",
        () => descargarDocumento("acta")
    );


document
    .getElementById("btnDescargarDiploma")
    .addEventListener(
        "click",
        () => descargarDocumento("diploma")
    );


document
    .getElementById("btnImprimirActa")
    .addEventListener(
        "click",
        () => imprimirDocumento("acta")
    );


document
    .getElementById("btnImprimirDiploma")
    .addEventListener(
        "click",
        () => imprimirDocumento("diploma")
    );


/* ==========================================
   CERRAR VISOR
========================================== */

botonCerrar.addEventListener(
    "click",
    cerrarDocumento
);


visor.addEventListener(
    "click",
    function(event) {

        if (event.target === visor) {

            cerrarDocumento();

        }

    }
);


document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            cerrarDocumento();

        }

    }
);