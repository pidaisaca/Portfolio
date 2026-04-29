# Portafolio Personal 🚀

Este es el repositorio de mi portafolio web profesional, diseñado como una carta de presentación interactiva para el ámbito tecnológico. Está construido con un enfoque en rendimiento, SEO y un diseño moderno (UI/UX).

## 🌟 Características Principales

- **Diseño Premium:** Interfaz oscura ("Dark Mode") elegante con efectos de "Glassmorphism" (cristal esmerilado).
- **Altamente Optimizado:** Construido con Astro, que por defecto envía cero JavaScript al cliente, logrando tiempos de carga instantáneos.
- **Totalmente Responsivo:** Se adapta perfectamente a dispositivos móviles, tablets y pantallas de escritorio.
- **Tipografía Moderna:** Integración con Google Fonts (`Outfit` e `Inter`).
- **Secciones Completas:** Inicio, Sobre Mí, Experiencia, Desarrollo, Tecnologías, Proyectos y Contacto.

## 🛠️ Tecnologías Utilizadas

- **[Astro](https://astro.build/)** - Framework web moderno.
- **HTML5 & CSS3** - Estructura semántica y estilos nativos sin dependencias externas pesadas.
- **JavaScript (ES6+)** - Para micro-interacciones (si son necesarias).

## 🚀 Ejecución Local

Sigue estos pasos para correr el proyecto en tu máquina local:

1. Clona el repositorio:
   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd Portfolio
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:4321`.

## 🌐 Despliegue (Deploy)

Este proyecto está listo para ser desplegado fácilmente en plataformas como **Vercel**, **Netlify** o **GitHub Pages**.

### Despliegue en Vercel (Recomendado)
Vercel es la opción más rápida para proyectos Astro:
1. Sube tu código a un repositorio en GitHub.
2. Inicia sesión en [Vercel](https://vercel.com/) y haz clic en "Add New Project".
3. Importa tu repositorio de GitHub.
4. Vercel detectará automáticamente que es un proyecto de Astro y configurará los comandos de build (`npm run build`).
5. Haz clic en "Deploy" y ¡listo!

## 🧞 Comandos de Astro

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia el servidor de desarrollo local a `localhost:4321` |
| `npm run build`           | Construye tu sitio para producción dentro de `./dist/` |
| `npm run preview`         | Sirve tu sitio construido localmente para probarlo antes de desplegar |
| `npm run astro ...`       | Corre comandos CLI de Astro como `astro add`, `astro check` |

---
*Creado con ❤️ y Astro.*
