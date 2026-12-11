# Alto Porte · Prototipo web

Aplicación responsive en Angular 21 con inicio, catálogo de propiedades y fichas individuales. Los componentes usan plantillas Angular y estilos Tailwind CSS.

## Ejecutar en local

Requiere Node.js 24 LTS y npm. Abre la carpeta donde está `package.json` y ejecuta:

```bash
npm ci
npm start
```

Abre <http://localhost:4200>. Las rutas del catálogo y de las fichas se conservan al compartir sus enlaces.

## Compilar y ejecutar las pruebas

```bash
npm run build
npm test
```

El build genera los archivos estáticos en `dist/alto-porte/browser`. El prototipo usa rutas con hash y está configurado para servirse desde la raíz del dominio.

## Código y alcance del prototipo

- `src/app` contiene las pantallas y componentes de la interfaz.
- `src/data.ts` contiene el catálogo de demostración. Las reglas de búsqueda y cálculo están en `src/search.ts` y `src/finance.ts`.
- `public/img` contiene el logotipo, las fotografías y los iconos.
- El mapa es ilustrativo. El formulario permite copiar una solicitud y la conexión de WhatsApp y de la agenda está pendiente de configuración.
- El prototipo incluye la configuración de no indexación para entornos de revisión.
