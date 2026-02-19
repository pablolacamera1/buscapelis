# 🎬 Buscapelis

Aplicación web para buscar y descubrir películas y series, con sistema de favoritos y modo oscuro.

![Buscapelis](https://via.placeholder.com/800x400?text=Screenshot+aqui)

## 🚀 Características

- **Búsqueda inteligente** con debounce para optimizar llamadas a la API
- **Filtros avanzados** por tipo (película/serie) y género
- **Paginación** para explorar miles de resultados
- **Sistema de favoritos** con persistencia en localStorage
- **Modo oscuro** con tema guardado entre sesiones
- **Contenido trending** de la semana al iniciar
- **Diseño responsive** que funciona en móviles, tablets y desktop
- **Animaciones suaves** con Framer Motion
- **Información detallada** de cada título con reparto y sinopsis

## 🛠️ Tecnologías utilizadas

- **React 18** - Librería de UI
- **Vite** - Build tool y dev server
- **React Router** - Navegación entre páginas
- **Tailwind CSS** - Estilos y diseño responsive
- **Framer Motion** - Animaciones
- **TMDB API** - Base de datos de películas y series
- **LocalStorage** - Persistencia de datos

## 📋 Requisitos previos

- Node.js 18 o superior
- npm o yarn
- API Key de TMDB (gratuita)

## ⚙️ Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/buscapelis.git
cd buscapelis
```

2. Instalar dependencias:
```bash
npm install
```

3. Crear archivo `.env` en la raíz con tu API Key de TMDB:
```env
VITE_TMDB_API_KEY=tu_api_key_aqui
```

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

5. Abrir [http://localhost:5173](http://localhost:5173) en el navegador

## 🔑 Obtener API Key de TMDB

1. Crear cuenta en [The Movie Database](https://www.themoviedb.org/)
2. Ir a Settings → API
3. Solicitar una API Key (tipo Developer)
4. Copiar la API Key (v3 auth)

## 📦 Scripts disponibles
```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Crea build de producción
npm run preview  # Preview del build de producción
```

## 🏗️ Estructura del proyecto
```
buscapelis/
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── FilterBar.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieGrid.jsx
│   │   ├── Pagination.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   └── ThemeToggle.jsx
│   ├── context/           # Context API
│   │   └── ThemeContext.jsx
│   ├── hooks/             # Custom hooks
│   │   ├── useDebounce.js
│   │   └── useFavorites.js
│   ├── pages/             # Páginas principales
│   │   ├── Home.jsx
│   │   ├── Detail.jsx
│   │   └── Favorites.jsx
│   ├── services/          # Servicios y API calls
│   │   └── tmdbApi.js
│   ├── App.jsx
│   └── main.jsx
├── .env                   # Variables de entorno (no incluir en git)
├── package.json
└── README.md
```

## 🎨 Características destacadas

### Búsqueda optimizada
Implementa debounce para evitar llamadas excesivas a la API mientras el usuario escribe.

### Sistema de favoritos robusto
Los favoritos se guardan en localStorage y persisten entre sesiones. Funciona tanto desde la página principal como desde la página de detalles.

### Dark Mode
Tema oscuro completamente integrado que se guarda automáticamente y se aplica en toda la aplicación.

### Paginación eficiente
Navega entre miles de resultados con paginación intuitiva que mantiene el contexto de búsqueda.

## 🌐 Deploy

El proyecto está listo para ser deployado en plataformas como:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)

## 📝 Licencia

MIT

## 👤 Autor

Pablo Sebastian La Camera
- GitHub: https://github.com/pablolacamera1
- LinkedIn: https://linkedin.com/in/pablolacamera

## 🙏 Agradecimientos

- [TMDB](https://www.themoviedb.org/) por proveer la API
- [Tailwind CSS](https://tailwindcss.com/) por el sistema de diseño
- [Framer Motion](https://www.framer.com/motion/) por las animaciones