# 🎬 Galería de Películas Interactiva (jQuery + AJAX + PHP)

Aplicación web interactiva que simula una cartelera de cine dinámica. El proyecto consume datos de un backend en PHP de forma asíncrona y renderiza interfaces fluidas mediante componentes dinámicos y animaciones avanzadas en CSS.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3 (Metodología BEM, transiciones, transformaciones y animaciones nativas).
* **Lógica e Interactividad:** JavaScript, jQuery 3.7.1, AJAX (peticiones asíncronas vía `$.getJSON`).
* **Backend:** PHP 8 (Estructuración de datos en arrays asociativos y codificación a formato JSON con cabeceras nativas).

---

## 🚀 Funcionalidades Destacadas

* **Carga Asíncrona (AJAX):** Consumo de datos JSON desde el servidor local con simulación de tiempo de carga (`usleep`).
* **Efectos Visuales e Interfaz Fluida:** Loader animado integrado con estados CSS, efectos parallax dinámicos basados en el *scroll* del usuario y delays progresivos de entrada para las tarjetas (*cards*).
* **Diseño UI/UX Avanzado (BEM):** Botones de filtrado interactivos con máscaras vectoriales (`clip-path`) dinámicas en hover.
* **Sistema de Filtros en Tiempo Real:** Segmentación instantánea por géneros (Acción, Drama, Comedia, Sci-Fi) gestionada dinámicamente mediante manipulación del DOM con jQuery.
* **Ventana Modal de Detalle:** Renderizado dinámico de fichas técnicas completas (Director, Año, Duración, Puntuación) al hacer clic en las tarjetas, aislando el scroll de la página principal.

---

## ⚙️ Instalación Local

1. Clona este repositorio dentro de la carpeta `htdocs` de tu servidor local (XAMPP/WAMPP).
2. Asegúrate de encender el módulo **Apache** desde el panel de control de tu servidor.
3. Abre tu navegador web y accede a la siguiente dirección:
   ```text
   http://localhost/ACTIVIDAD-JQUERY-AJAX/
