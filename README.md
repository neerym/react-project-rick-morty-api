# Rick & Morty App 🚀

Una aplicación web de página única (SPA) desarrollada en React para explorar y gestionar personajes del universo de Rick and Morty. El proyecto implementa operaciones CRUD completas con una interfaz moderna y responsiva.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.9-646CFF?style=flat&logo=vite)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=flat&logo=bootstrap)
![React Router](https://img.shields.io/badge/React_Router-7.9.3-CA4245?style=flat&logo=react-router)

## ✨ Características Principales

- **🔍 Exploración de Personajes**: Navega por todos los personajes de Rick and Morty
- **📝 CRUD Completo**: Crear, leer, actualizar y eliminar personajes
- **🎭 Operaciones Simuladas**: Edición y eliminación simulada para personajes de la API
- **🔎 Búsqueda Inteligente**: Filtrado con debounce para optimizar rendimiento
- **🔔 Sistema de Alertas**: Notificaciones globales persistentes durante navegación
- **📱 Diseño Responsivo**: Interfaz adaptable para todos los dispositivos
- **⚡ Navegación Fluida**: Ruteo dinámico y estático con React Router

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19.2.0** - Biblioteca principal de UI
- **Vite 7.1.9** - Build tool y development server
- **React Router DOM 7.9.3** - Navegación y ruteo
- **React Hook Form 7.63.0** - Gestión de formularios y validaciones
- **React Bootstrap 2.10.10** - Componentes de UI
- **Bootstrap 5.3.8** - Framework CSS

### Utilidades
- **Axios 1.12.2** - Cliente HTTP para API calls
- **React Router Bootstrap 0.26.3** - Integración Router + Bootstrap

### API
- **The Rick and Morty API** - Fuente de datos oficial

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.jsx      # Navegación principal
│   ├── Footer.jsx      # Pie de página
│   ├── Layout.jsx      # Layout wrapper
│   └── GlobalAlert.jsx # Sistema de alertas
├── pages/              # Páginas principales
│   ├── Home.jsx        # Lista de personajes
│   ├── CharacterDetail.jsx # Detalle del personaje
│   └── CreateEditCharacter.jsx # Crear/editar personaje
├── contexts/           # Context providers
│   └── AlertContext.jsx # Contexto de alertas globales
├── hooks/              # Custom hooks
│   ├── useAlert.js     # Hook para alertas
│   └── useDebounce.js  # Hook para debounce
├── api/                # Servicios de API
│   └── rickAndMortyApi.js # Cliente API y localStorage
├── styles/             # Estilos personalizados
│   └── index.css       # CSS principal
└── utils/              # Utilidades generales
```

## 🚀 Instalación y Uso

### Prerequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/react-projecto.git
   cd react-projecto
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Ejecuta el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   Visita `http://localhost:5173`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 🎯 Funcionalidades Detalladas

### 🏠 Página Principal (Home)
- **Lista paginada** de personajes con navegación
- **Búsqueda en tiempo real** con debounce (500ms)
- **Filtrado inteligente** de personajes locales y API
- **Tarjetas responsivas** con información básica
- **Acciones rápidas**: Ver detalle, editar, eliminar

### 👤 Detalle del Personaje
- **Información completa** del personaje seleccionado
- **Diseño responsive** con imagen y datos organizados
- **Acciones disponibles**: Editar y eliminar
- **Diferenciación visual** entre personajes de API y personalizados

### ✏️ Crear/Editar Personaje
- **Formulario validado** con React Hook Form
- **Campos obligatorios** y validaciones personalizadas
- **Modo edición** para personajes personalizados
- **Modo simulado** para personajes de la API
- **Feedback visual** durante operaciones

### 🔔 Sistema de Alertas Global
- **Notificaciones persistentes** durante navegación
- **Múltiples tipos**: success, error, info, warning
- **Auto-dismiss** automático
- **Posición fija** no intrusiva

## 🌐 API y Gestión de Datos

### The Rick and Morty API
- **Endpoint principal**: `https://rickandmortyapi.com/api`
- **Paginación automática** para optimizar carga
- **Búsqueda por nombre** integrada

### Almacenamiento Local
- **localStorage** para personajes personalizados
- **CRUD real** para datos locales
- **Persistencia** entre sesiones

### Operaciones Simuladas
- **Edición simulada** de personajes de API
- **Eliminación simulada** con feedback visual
- **Loading states** realistas (2 segundos)

## 🎨 Diseño y UX

### Responsive Design
- **Mobile-first** approach
- **Breakpoints** de Bootstrap
- **Grid system** flexible

### Interfaz de Usuario
- **Tema Rick and Morty** con colores característicos
- **Animaciones suaves** en hover y transiciones
- **Iconografía clara** para acciones
- **Feedback visual** inmediato

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📋 Requisitos Cumplidos

✅ **Estructura y Componentes**: React con Vite, componentes reutilizables
✅ **Vistas y Ruteo**: 3+ páginas con react-router-dom
✅ **Gestión de Datos**: CRUD con Rick and Morty API
✅ **Formularios**: React Hook Form con validaciones
✅ **Estilos**: Bootstrap + CSS personalizado
✅ **Responsivo**: Diseño adaptable

## 🌟 Características Adicionales

- **Debounce en búsqueda** para optimizar performance
- **Sistema de alertas global** con Context API
- **Operaciones simuladas** para mejor UX
- **Loading states** en todas las operaciones
- **Manejo de errores** robusto

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 🙏 Agradecimientos

- [The Rick and Morty API](https://rickandmortyapi.com/) por proporcionar los datos
- [React Bootstrap](https://react-bootstrap.github.io/) por los componentes
- [React Hook Form](https://react-hook-form.com/) por la gestión de formularios

---

Desarrollado con ❤️ para demostrar habilidades en React y desarrollo frontend moderno.