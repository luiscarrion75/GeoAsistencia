# Proyecto GeoAsistencia (Monorepo)

Este directorio contiene los tres componentes principales del sistema GeoAsistencia, organizados bajo una arquitectura de microservicios/componentes independientes.

## Estructura de Carpetas

### 1. `geoasistencia-backend/` (Backend)
*   **Tecnología**: NestJS + Firebase Admin.
*   **Puerto por defecto**: 3000.
*   **Responsabilidad**: Lógica de negocio, conexión a base de datos, validación de geocercas y autenticación.

### 2. `mobile/` (Aplicación Móvil)
*   **Tecnología**: Flutter.
*   **Responsabilidad**: Aplicación cliente para marcar asistencia (Android/iOS).
*   **Ejecución**: `cd mobile` -> `flutter run`.

### 3. `web_panel/` (Panel Administrativo)
*   **Tecnología**: Next.js (React) + TailwindCSS.
*   **Puerto por defecto**: 3000 (Conflictivo con NestJS, se sugiere usar 3001).
*   **Responsabilidad**: Dashboard para RRHH, gestión de empleados y reportes.

## Cómo Iniciar

1.  **Backend**:
    ```bash
    cd geoasistencia-backend
    npm install
    npm run start:dev
    ```

2.  **Móvil**:
    ```bash
    cd mobile
    flutter pub get
    flutter run
    ```

3.  **Web**:
    ```bash
    cd web_panel
    npm install
    npm run dev
    ```
