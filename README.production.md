# 🚀 Deployment Automático - Hostinger

Esta rama está configurada para deployment estático en Hostinger.

## 📦 Compilar para Producción

```bash
npm install
npm run build
```

Esto generará una carpeta `out/` con tu sitio estático listo para subir.

## 📤 Subir a Hostinger

### Opción 1: Via FTP/SFTP
1. Conecta a tu servidor Hostinger via FTP
2. Navega a `public_html` (o la carpeta de tu dominio)
3. Sube **todo el contenido** de la carpeta `out/`

### Opción 2: Via File Manager de Hostinger
1. Accede al panel de Hostinger
2. Ve a "File Manager"
3. Navega a `public_html`
4. Sube el contenido de `out/`

### Opción 3: Via Git (Avanzado)
Si tu Hostinger tiene acceso SSH:

```bash
# Conectar via SSH
ssh tu_usuario@tu_dominio.com

# Clonar el repositorio
git clone -b production https://github.com/Alpizar28/LandingSpiegel.git

# Instalar y compilar
cd LandingSpiegel
npm install
npm run build

# Copiar archivos al directorio web
cp -r out/* ../public_html/
```

## ✅ Verificación Post-Deployment

Después de subir, verifica:
- [ ] La página principal carga correctamente
- [ ] Las imágenes se ven bien
- [ ] Los links de WhatsApp funcionan
- [ ] El mapa de Google Maps aparece
- [ ] La navegación móvil funciona
- [ ] Los botones de CTA redirigen a WhatsApp

## 🔄 Actualizar el Sitio

Para futuras actualizaciones:

1. Haz cambios en la rama `main`
2. Merge a `production`:
```bash
git checkout production
git merge main
```
3. Compila de nuevo: `npm run build`
4. Sube la nueva carpeta `out/`

## 📞 Contacto WhatsApp

Número configurado: **+507 777-3521**

Si necesitas cambiarlo, edita:
- `src/components/Navbar.tsx`
- `src/components/Hero.tsx`
- `src/components/WhatsAppButton.tsx`

---

**Desarrollado por [Jokem Technologies](https://jokem.tech/)** ❤️
