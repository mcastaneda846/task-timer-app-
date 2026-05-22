# Task Timer

## Descripción del proyecto

Task Timer es una aplicación desarrollada con React y TypeScript enfocada en la gestión de tareas mediante tarjetas dinámicas.

El objetivo principal del proyecto es practicar y aplicar conceptos fundamentales de desarrollo frontend moderno, tales como:

* manejo de estado con React Hooks
* tipado estricto con TypeScript
* separación de responsabilidades
* arquitectura basada en componentes
* renderizado dinámico de listas
* reutilización de componentes
* manipulación de eventos e inputs

Cada tarea estará representada mediante una card con información específica como:

* título de la tarea
* estado actual
* tiempo asociado

La aplicación está diseñada para escalar progresivamente, permitiendo agregar futuras funcionalidades como:

* temporizadores individuales
* cambio de estados
* persistencia de datos
* filtros
* drag and drop
* almacenamiento local
* integración con APIs

---

# Tecnologías utilizadas

```txt
React
TypeScript
Vite
CSS
```

---

# Estructura base del proyecto

```txt
src/
 ├── components/
 │    ├── Card.tsx
 │    ├── TaskForm.tsx
 │    └── TaskList.tsx
 │
 ├── types/
 │    └── task.ts
 │
 ├── App.tsx
 └── main.tsx
```

---

# Levantar el proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/mcastaneda846/task-timer-app-.git
```

---

## 2. Entrar al proyecto

```bash
cd task-timer-app-
```

---

## 3. Instalar dependencias

```bash
pnpm install
```

o

```bash
npm install
```

---

## 4. Ejecutar el proyecto

```bash
pnpm dev
```

o

```bash
npm run dev
```

---

# Servidor local

La aplicación estará disponible en:

```txt
http://localhost:5173
```

---

# Objetivo técnico

El proyecto busca implementar buenas prácticas de desarrollo frontend moderno mediante:

* componentes desacoplados
* tipado fuerte
* control de estados
* arquitectura escalable
* código reutilizable
* mantenibilidad
