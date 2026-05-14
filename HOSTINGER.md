# Subida a Hostinger para móvil

Este proyecto se publica en Hostinger como web estática responsive. La experiencia esta pensada para abrirse desde el navegador del móvil.

## Archivo listo

Sube el archivo:

```text
hostinger-dist.zip
```

## Pasos

1. Entra en Hostinger hPanel.
2. Ve a `Websites` y abre el dominio.
3. Entra en `File Manager`.
4. Abre `public_html`.
5. Borra o mueve a una copia los archivos anteriores de esa carpeta.
6. Sube `hostinger-dist.zip`.
7. Extrae el ZIP dentro de `public_html`.
8. Comprueba que `index.html`, `_expo/`, `metadata.json` y `.htaccess` queden directamente dentro de `public_html`.
9. Abre el dominio desde el móvil.

La estructura correcta es:

```text
public_html/
  .htaccess
  index.html
  metadata.json
  _expo/
```

## Probar en móvil

- En Android: abre Chrome y entra a tu dominio.
- En iPhone: abre Safari y entra a tu dominio.
- Si no ves cambios, limpia cache del navegador o prueba en modo privado.

## Regenerar el paquete

```bash
npx expo export --platform web --output-dir dist
Copy-Item public\.htaccess dist\.htaccess -Force
Compress-Archive -Path dist\index.html,dist\metadata.json,dist\_expo,dist\.htaccess -DestinationPath hostinger-dist.zip -Force
```
