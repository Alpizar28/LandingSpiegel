# 🚀 Instrucciones de Deployment para Hostinger

## Paso 1: Crear Repositorio en GitHub

1. Ve a [GitHub](https://github.com/new)
2. Nombre del repositorio: `LandingDentistas`
3. Descripción: `Landing page profesional para la clínica dental del Dr. Juan Ramón Spiegel T.`
4. Selecciona **Público**
5. **NO** inicialices con README, .gitignore ni licencia (ya los tenemos)
6. Click en "Create repository"

## Paso 2: Conectar y Subir el Código

Ejecuta estos comandos en tu terminal (PowerShell):

```powershell
# Agregar el repositorio remoto (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/LandingDentistas.git

# Renombrar la rama principal a 'main' (si es necesario)
git branch -M main

# Subir el código
git push -u origin main
```

## Paso 3: Preparar para Hostinger

### Opción A: Deployment Estático (Más Simple)

1. **Compilar el proyecto:**
```powershell
npm run build
```

2. **Exportar como sitio estático:**
   - Abre `next.config.ts`
   - Cambia el contenido a:
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

3. **Volver a compilar:**
```powershell
npm run build
```

4. **Subir a Hostinger:**
   - La carpeta `out/` contendrá tu sitio estático
   - Sube todo el contenido de `out/` a la carpeta `public_html` de Hostinger vía FTP o File Manager

### Opción B: Deployment con Node.js (Si tu plan lo soporta)

1. **En Hostinger:**
   - Ve a tu panel de control
   - Busca "Node.js" o "Application Manager"
   - Crea una nueva aplicación Node.js
   - Versión de Node: 18.x o superior

2. **Configuración:**
   - Application root: `/home/tu_usuario/LandingDentistas`
   - Application URL: tu dominio
   - Application startup file: `npm start`

3. **Comandos de instalación:**
```bash
npm install
npm run build
```

## Paso 4: Configurar Dominio

1. En Hostinger, ve a "Dominios"
2. Apunta tu dominio a la carpeta donde está el proyecto
3. Espera la propagación DNS (puede tomar hasta 24 horas)

## 📝 Notas Importantes

- **WhatsApp**: Verifica que el número de WhatsApp (5077773521) sea correcto
- **Google Maps**: La ubicación del mapa está configurada para David, Chiriquí
- **Imágenes**: Las imágenes están en `public/images/` y se subirán automáticamente

## 🆘 Soporte

Si tienes problemas con el deployment, contacta a:
- Soporte de Hostinger
- [Jokem Technologies](https://jokem.tech/)

---

**¡Tu landing page está lista para brillar! 🦷✨**
