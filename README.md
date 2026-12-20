# LifeSkills

Panel privado para planificar, enseñar y registrar **habilidades para la vida** de un niño de 3.º básico.

- 5 áreas · 25 ramos · 100 unidades, cada una con objetivo, 2 actividades, ideas, clase guiada y evaluación.
- Calendario flexible con recomendador de la siguiente unidad.
- Evaluación por criterios, estadísticas y mapa de habilidades.
- Ramos propios (generados por plantilla o con IA) y ramos ocultables.
- Instalable en el teléfono y funciona sin internet.

## Publicación (Netlify)

Netlify publica automáticamente cada cambio en `main`. La configuración está en `netlify.toml`
(comando `npm run build`, carpeta `dist`).

## Instalar en el teléfono

- **Android (Chrome):** abrir la URL → menú ⋮ → *Instalar app*.
- **iPhone (Safari):** abrir la URL → Compartir → *Agregar a pantalla de inicio*.

## Datos

Se guardan en el navegador de cada dispositivo. Para pasarlos de uno a otro: **Ajustes → Descargar respaldo**
y luego **Restaurar respaldo** en el otro dispositivo.

## Desarrollo

```bash
npm install
npm run dev       # servidor local
npm run validar   # revisa que el currículo esté completo
npm run build     # compila a dist/
```

El contenido del currículo está en `src/data/areas/` (un archivo por área).
