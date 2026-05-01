# Protocolo de Subida - Ferreti Hats Theme

## Theme ID: `182557770001`
## Tienda: `minerva-jeans.myshopify.com`

---

## ✅ Comando Correcto para Subir

```bash
shopify theme push --theme 182557770001 --force
```

> **IMPORTANTE:** Ejecutar desde la raíz del proyecto: `ferreti-hats/`

---

## ⚠️ Antes de Subir

1. **Cerrar terminales anteriores** — No dejes múltiples `theme push` corriendo a la vez. Cancela los anteriores con `Ctrl+C`.
2. **Guardar todos los archivos** — `Ctrl+S` en todos los archivos abiertos.
3. **Verificar que no haya errores de sintaxis** — Revisa que VS Code no marque errores rojos en los archivos `.liquid`.

---

## 🚫 NO Hacer

| ❌ No hacer | ✅ Hacer en su lugar |
|---|---|
| Ejecutar varios `theme push` simultáneos | Esperar a que termine uno antes de lanzar otro |
| Editar archivos en el Admin de Shopify mientras subes | Hacer todos los cambios localmente |
| Usar `shopify theme dev` para producción | Usar `theme dev` solo para previsualizar |
| Borrar archivos del tema sin backup | Hacer backup antes de borrar |

---

## 📂 Archivos Clave del Proyecto

| Archivo | Función |
|---|---|
| `assets/ferreti-product-page.css` | Estilos del producto (grid, botones, galería) |
| `sections/main-product.liquid` | Layout principal del producto |
| `snippets/product-media-gallery.liquid` | Galería de imágenes |
| `templates/product.json` | Configuración de bloques del producto |
| `.theme-check.yml` | Reglas de linting |

---

## 🔄 Flujo de Trabajo

```
1. Editar archivo(s) localmente
2. Guardar (Ctrl+S)
3. Abrir terminal en ferreti-hats/
4. Ejecutar: shopify theme push --theme 182557770001 --force
5. Esperar mensaje "Theme upload complete"
6. Verificar en navegador con Ctrl+F5
```

---

## 🧪 Para Previsualizar Sin Afectar la Tienda

```bash
shopify theme dev --theme 182557770001
```

Esto abre un servidor local temporal. Los cambios NO se publican hasta que hagas `theme push`.

---

## 🔧 Resolver Problemas Comunes

### "Command not found: shopify"
```bash
npm install -g @shopify/cli @shopify/theme
```

### Push tarda demasiado
- Cancela con `Ctrl+C`
- Verifica tu conexión a internet
- Reintenta

### Errores de linting en VS Code
- Revisa `.theme-check.yml` para desactivar reglas innecesarias
- Usa `shopify theme check` para ver todos los warnings
