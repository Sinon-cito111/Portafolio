# Portafolio Personal — Simón Bedoya

Portafolio web personal donde presento mis habilidades, proyectos y formación como desarrollador web en formación.

🔗 **Demo en vivo:** https://sinon-cito111.github.io/Portafolio/

## 🛠 Tecnologías

- HTML5 semántico
- Tailwind CSS v3
- JavaScript (Vanilla)

## ✨ Características

- Diseño responsive (mobile-first) con menú hamburguesa en móviles.
- Animaciones de aparición al hacer scroll con `IntersectionObserver`.
- Resaltado de la sección activa en la barra de navegación.
- Respeta la preferencia del sistema `prefers-reduced-motion`.

## 🚀 Desarrollo local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Sinon-cito111/Portafolio.git
   cd Portafolio
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Compila el CSS de Tailwind en modo observación mientras editas:
   ```bash
   npm run dev
   ```
4. Abre `index.html` en el navegador (o usa la extensión Live Server de VS Code).

Antes de publicar, genera el CSS minificado:

```bash
npm run build
```

## 📁 Estructura

```text
├── index.html            # Página principal
├── assets/css/style.css  # CSS generado por Tailwind (no editar a mano)
├── src/input.css         # CSS fuente de Tailwind
├── js/main.js            # Menú móvil, animaciones y navegación
└── tailwind.config.js    # Colores y configuración de Tailwind
```
