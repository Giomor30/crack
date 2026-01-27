# 📘 README ACADÉMICO  
## Proyecto Backend – CRUD de Alumnos con Node.js y Firebase

---

## 📌 Información General

**Asignatura:** Lenguajes de Programación Modernos / Ingeniería de Software  
**Proyecto:** API REST – Gestión de Alumnos  
**Tecnologías:** Node.js, Express, Firebase Firestore, JWT, GitFlow  
**Periodo:** Enero – Junio 2026  
**Tipo de trabajo:** Práctica integradora / Proyecto académico  

---

## 🎯 Objetivo del Proyecto

Desarrollar una **API REST profesional** utilizando **Node.js** y **Firebase Firestore**, aplicando **buenas prácticas de arquitectura**, **seguridad**, **control de versiones con GitFlow** y **separación por capas**, que permita la **gestión de alumnos** mediante un CRUD completo con autenticación segura.

---

## 🧠 Competencias Desarrolladas

Al finalizar este proyecto, el alumno es capaz de:

- Crear un backend moderno con Node.js y Express  
- Implementar una arquitectura modular y escalable  
- Conectar Firebase Firestore usando Firebase Admin SDK  
- Gestionar variables de entorno de forma segura  
- Implementar autenticación basada en JWT  
- Encriptar contraseñas con bcrypt  
- Aplicar baja lógica en lugar de eliminación física  
- Manejar errores de forma centralizada  
- Aplicar correctamente el flujo de trabajo GitFlow  

---

## 🧩 Arquitectura del Proyecto

El proyecto sigue una **arquitectura modular por dominio**, separando responsabilidades claramente.

```
src/
 ├── index.js
 ├── routes/
 │   └── index.js
 ├── config/
 │   ├── env.js
 │   └── firebase.js
 ├── modules/
 │   ├── auth/
 │   └── alumnos/
 └── shared/
     ├── middleware/
     └── utils/
```

---

## 🔐 Seguridad Implementada

- Contraseñas encriptadas con bcrypt  
- Autenticación con JWT  
- Protección de rutas mediante middleware  
- Variables de entorno (.env) para datos sensibles  
- Firebase Admin SDK sin archivos JSON en el código  

---

## 🔀 Control de Versiones – GitFlow

Ramas utilizadas:

- `main`: Producción  
- `develop`: Integración  
- `feature/*`: Desarrollo  
- `release/*`: Versiones  
- `hotfix/*`: Correcciones  

Ejemplo de versión:
```
v1.0.0
```

---

## 🚀 Ejecución del Proyecto

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Ejecutar servidor:
```bash
npm run dev
```

4. Verificar:
```
http://localhost:3000/health
```

---

## 📦 Entregables Académicos

- Repositorio Git con GitFlow  
- Tag de versión v1.0.0  
- Evidencia de endpoints funcionando  
- Este README.md  

---

**Alumno:** ___________________________  
**Grupo:** ___________________________  
**Fecha:** ___________________________
