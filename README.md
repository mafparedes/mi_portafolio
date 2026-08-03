# 🌐 Mi Portafolio Profesional

Proyecto personal desarrollado con **HTML5, CSS3 y JavaScript** diseñado para mostrar mi perfil académico, habilidades tecnológicas, pasatiempos y proyectos de manera organizada, estética y responsiva.

---

## 📋 Descripción
Soy estudiante de la carrera de Computación e Informática en el **I.E.S.T.P. Jose Maria Arguedas** de Puquio.  
Me apasiona el desarrollo de aplicaciones web y la lógica de programación, buscando siempre un equilibrio óptimo entre la estética visual (interfaces responsivas con temática neón) y la estabilidad técnica en el backend.

---

## 🚀 Proyectos Destacados

*   🏟️ **CanchasGo**  
    Plataforma web integral para la gestión y reserva de espacios deportivos en tiempo real con control de horarios y tarifas.  
    🔗 [Ver en GitHub](https://github.com/mafparedes/canchasgo_projectmi)

*   🛒 **Arkit System (POS)**  
    Sistema de Punto de Venta optimizado para el control transaccional, facturación y reportes de inventarios para pequeños negocios.  
    🔗 [Ver en GitHub](https://github.com/mafparedes/InventarioPOS)

---

## 🛠️ Tecnologías y Stack de Aprendizaje

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white" alt="Django">
  <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/Android_Studio-3DDC84?style=for-the-badge&logo=android-studio&logoColor=white" alt="Android Studio">
  <img src="https://img.shields.io/badge/CorelDRAW-000000?style=for-the-badge&logo=coreldraw&logoColor=white" alt="CorelDraw">
  <img src="https://img.shields.io/badge/Git_Bash-000000?style=for-the-badge&logo=git&logoColor=white" alt="Git Bash">
  <img src="https://img.shields.io/badge/Finale-005A9C?style=for-the-badge&logo=finale&logoColor=white" alt="Finale">
  <img src="https://img.shields.io/badge/VirtualBox-21416b?style=for-the-badge&logo=virtualbox&logoColor=white" alt="VirtualBox">
</p>   

*   **Frontend:** HTML5, CSS3, JavaScript (ES6) y maquetación móvil en Android Studio.
*   **Backend & Servidores:** Python, Django, Docker, GitBash y VirtualBox.
*   **Diseño & Notación:** CorelDraw (diseño vectorial) y Finale (notación y transcripción musical).

---

## 📂 Estructura del Proyecto

El código está estructurado bajo las mejores prácticas de separación de responsabilidades:

```text
mi-portafolio/
├── index.html                  # Estructura semántica base
├── static/                     # Carpeta de recursos estáticos del sitio
│   ├── css/
│   │   ├── style.css           # Estilos personalizados (Tema oscuro y neón morado)
│   │   ├── lightbox.min.css    # Estilos del visor de imágenes modal de Lightbox
│   │   └── style.css.map       # Mapa fuente para depurar CSS directamente en desarrollo
│   │
│   ├── js/
│   │   ├── main.js             # Lógica interactiva y llamadas de inicio
│   │   ├── jquery.min.js       # Librería base para la manipulación simplificada del DOM
│   │   ├── t.min.js            # Plugin para simulación de escritura mecánica
│   │   ├── baffle.min.js       # Efecto de texto descifrado digital para títulos
│   │   └── lightbox-plus-jquery.min.js # Visor que unifica Lightbox y jQuery optimizado
│   │
│   └── img/
│       ├── habilidades/        # Iconos de tecnologías y software
│       ├── proyectos/          # Capturas de pantalla de los desarrollos
│       ├── foto.jpg            # Imagen de perfil (Cuadrada suavizada)
│       └── prism1.png          # Textura para el fondo de pantalla
└── README.md                   # Documentación técnica e informativa
```
---
# ⚙️ Arquitectura Técnica del Proyecto
## 🎨 Capa de Presentación (CSS)
* **`style.css`**: Hoja de estilos personalizada. Gestiona la identidad visual, maquetación, paleta cromática, tipografías y el diseño responsivo (*Media Queries*).
* **`lightbox.min.css`**: Estilos del plugin *Lightbox*. Controla la interfaz visual, transiciones y contenedores de la galería de imágenes en formato modal.
* **`style.css.map`**: Mapa de fuente (*Source Map*). Vincula el CSS compilado con el código de origen para optimizar el proceso de depuración técnica en las herramientas del navegador.

---

## ⚡ Capa de Comportamiento (JavaScript)
* **`main.js`**: Script principal de la aplicación. Centraliza la lógica propia del proyecto, como el scroll automatizado (*botón ir arriba*) y la inicialización de funciones personalizadas.
* **`jquery.min.js`**: Librería externa orientada a la manipulación del DOM, gestión de eventos y optimización de la compatibilidad entre diferentes navegadores.
* **`lightbox-plus-jquery.min.js`**: Extensión de *Lightbox* empaquetada con jQuery. Controla la lógica interactiva, apertura, transiciones y navegación de la galería modal.
* **`baffle.min.js`**: Librería especializada para la animación, cifrado y ofuscación temporal de cadenas de texto mediante JavaScript.
* **`t.min.js`**: Plugin tipográfico que simula el efecto de escritura mecánica (*typewriter effect*) de forma asíncrona sobre los elementos del DOM.



# ⚙️ Uso con VS Code
No requiere instalación de dependencias, es un sitio **100% estático**.

### 1️⃣ Clona el repositorio

```bash
git clone https://github.com/mafparedes/mi_portafolio.git
```

### 2️⃣ Entra al proyecto

```bash
cd mi-portafolio
```

### 3️⃣ Abre el sitio

Puedes abrir directamente el archivo:

```text
index.html
```

o iniciar un servidor local:

```bash
python -m http.server 5500
```

Luego visita:

```text
http://localhost:5500
```

También puedes utilizar la extensión **Live Server** de Visual Studio Code.

---

# 📬 Contacto Directo

Si deseas comunicarte conmigo, puedes utilizar el formulario de contacto
integrado en el sitio o escribirme de forma directa en las siguientes
plataformas:

# 📄 Licencia

Este proyecto está bajo la Licencia MIT. Eres libre de utilizarlo, modificarlo y
adaptarlo como referencia para tus propios proyectos, siempre que atribuyas los
créditos correspondientes al autor original.

# ⭐ Agradecimientos
Si el contenido de este repositorio te ha resultado de utilidad, considera dejar
una ⭐ para apoyar mi trabajo. ¡Cualquier sugerencia técnica es siempre
bienvenida! 🚀

