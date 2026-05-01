# Portafolio Personal

Este es el repositorio de mi portafolio web profesional, diseñado como una carta de presentación interactiva para el ámbito tecnológico.

## Capturas de Pantalla

### Imagen de la pantalla de inicio 
![Captura de Pantalla 1](src\assets\Portfolio1.png)

### Imagen de la pantalla de tecnologías
![Captura de Pantalla 2](src\assets\Portfolio2.png)

## Estructura del proyecto

```
├── src/
│   ├── layouts/               #Layouts base de las páginas donde se define la estructura
│   ├── pages/               #Páginas del sitio (index.astro, about.astro, etc.)
│   ├── components/          #Componentes
│      - About.astro             #Componente de la sección "Sobre Mí"
│      - Contact.astro             #Componente de la sección "Contacto"
│      - Development.astro         #Componente de la sección "Desarrollo"
│      - Experience.astro          #Componente de la sección "Experiencia"
│      - Header.astro              #Componente de la cabecera
│      - Hero.astro                #Componente de la sección "Inicio"
│      - Proyect.astro        #Componente de la sección "Proyectos"
│      - Technologies.astro   #Componente de la sección "Tecnologías"
│      - ThemeToggle.astro    #Componente del interruptor de tema
│   ├── styles/             #Estilos globales
│      - global.css           #Estilos globales
│   └── assets/             #Recursos estáticos (imagenes)
├── public/              # Archivos públicos (favicon, robots.txt, etc.)
└──astro.config.mjs    # Configuración del proyecto Astro
```

## Tecnologías Utilizadas

- **[Astro](https://astro.build/)**
- **HTML5 & CSS3** 
- **JavaScript (ES6+)**

## Ejecución Local

1. Clona el repositorio:
   ```bash
   git clone <https://github.com/C0vid666/Portfolio.git>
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

## Comandos de Astro

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia el servidor de desarrollo local a `localhost:4321` |
| `npm run build`           | Construye tu sitio para producción dentro de `./dist/` |
| `npm run astro ...`       | Corre comandos CLI de Astro como `astro add`, `astro check` |

---

## Despliegue en Vercel

Se ha usado vercel para el despliegue y la conexión con github. Cuando hacemos push a la rama main, se ejecuta un pipeline automaticamente que construye y despliega el sitio en production.

Enlace: https://daniel-portfolio-daw.vercel.app/