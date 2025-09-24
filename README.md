# Proyecto Micro-Frontend con Module Federation

Este proyecto implementa una arquitectura de micro-frontends usando Webpack Module Federation con:

- **shared-lib**: Librería común en TypeScript con servicios de autenticación y utilidades
- **login-app**: Aplicación de login desarrollada en Angular (puerto 4200)
- **dashboard-app**: Aplicación de dashboard desarrollada en React (puerto 3000)

## Estructura del Proyecto

```
microfrontend-workspace/
├── shared-lib/          # Librería compartida en TypeScript
│   ├── src/
│   │   ├── auth.ts      # Servicio de autenticación
│   │   ├── types.ts     # Tipos TypeScript compartidos
│   │   ├── utils.ts     # Utilidades comunes
│   │   └── index.ts     # Exportaciones principales
│   └── package.json
├── login-app/           # Aplicación Angular (Login)
│   ├── src/
│   │   └── app/
│   │       └── login/   # Módulo de login
│   ├── webpack.config.js # Configuración Module Federation
│   └── package.json
├── dashboard-app/       # Aplicación React (Dashboard)
│   ├── src/
│   │   └── components/
│   │       └── Dashboard.tsx
│   ├── webpack.config.js # Configuración Module Federation
│   └── package.json
└── package.json         # Scripts del workspace
```

## Instalación

### Opción 1: Instalación automática
```bash
# En Linux/Mac
npm run setup

# En Windows
npm run setup:win
```

### Opción 2: Instalación manual (recomendada si hay problemas)
```bash
# 1. Instalar dependencias del workspace
npm install

# 2. Compilar la librería compartida
cd shared-lib
npm install
npm run build
cd ..

# 3. Instalar dependencias del login
cd login-app
npm install
cd ..

# 4. Instalar dependencias del dashboard
cd dashboard-app
npm install
cd ..
```

Este proceso:
- Instala dependencias en todos los proyectos
- Compila la librería compartida
- Las aplicaciones usan la librería a través de rutas relativas

## Desarrollo

### Opción 1: Ejecutar todo automáticamente
```bash
npm run dev
```

### Opción 2: Ejecutar manualmente cada aplicación

1. **Compilar la librería compartida** (en una terminal):
```bash
npm run start:shared
```

2. **Ejecutar la aplicación de login** (en otra terminal):
```bash
npm run start:login
```

3. **Ejecutar la aplicación de dashboard** (en otra terminal):
```bash
npm run start:dashboard
```

## URLs de Acceso

- **Login App (Angular)**: http://localhost:4200
- **Dashboard App (React)**: http://localhost:3001

## Usuarios de Prueba

- **Admin**: admin@test.com / password123
- **Usuario**: user@test.com / password123

## Flujo de la Aplicación

1. Accede a http://localhost:4200 para el login
2. Usa las credenciales de prueba para autenticarte
3. Serás redirigido automáticamente al dashboard en http://localhost:3001
4. En el dashboard puedes ver estadísticas y cerrar sesión

## Características Técnicas

### Module Federation
- **dashboard-app** implementa Module Federation y expone el componente `Dashboard`
- **login-app** es una aplicación Angular estándar
- Ambas aplicaciones comparten la librería común a través de npm link

### Librería Compartida (shared-lib)
- **AuthService**: Manejo de autenticación con localStorage
- **Tipos TypeScript**: Interfaces compartidas (User, LoginCredentials, etc.)
- **Utilidades**: Validación de email, formateo de fechas, etc.

### Tecnologías Utilizadas
- **Angular 17** con Reactive Forms
- **React 18** con TypeScript
- **Webpack 5** con Module Federation
- **TypeScript** para tipado estático
- **CSS3** para estilos responsivos

## Comandos Disponibles

```bash
# Configurar el proyecto completo
npm run setup

# Instalar todas las dependencias (alternativo)
npm run install:all

# Compilar todos los proyectos
npm run build:all

# Desarrollo (ejecuta login y dashboard)
npm run dev

# Ejecutar proyectos individuales
npm run start:shared    # Librería compartida
npm run start:login     # Aplicación de login
npm run start:dashboard # Aplicación de dashboard
```

## Notas de Desarrollo

- La librería compartida debe estar compilada antes de ejecutar las aplicaciones
- Las aplicaciones se comunican a través de localStorage para el estado de autenticación
- El proyecto usa redirecciones simples entre aplicaciones (en producción se recomendaría un router más sofisticado)
- Los estilos están diseñados para ser responsivos y modernos