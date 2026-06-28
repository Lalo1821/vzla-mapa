# Fuentes de datos — Mapa de Daño Venezuela 2026

## Resumen

El archivo `app/public/data/damage.geojson` es el dato que consume la app.
Si no existe, la app cae automáticamente a `damage.sample.geojson` (polígonos de muestra).

---

## Fuentes primarias

### 1. Copernicus EMS Rapid Mapping — EMSR884

- **URL de activación**: https://mapping.emergency.copernicus.eu/activations/EMSR884
- **Productos a descargar**: "Grading" y/o "Delineation" para los AOI de La Guaira y Caracas.
- **Formato**: Shapefile o GeoPackage, con nivel de daño por edificio.
- **Campo de daño original**: varía por versión del producto (p.ej. `dmg_lvl`, `Damage_Lvl`).

### 2. HOT — 2026 Venezuela Earthquake Response

- **Proyecto**: https://hotosm.org/projects/2026-venezuela-earthquake-response/
- **Export Tool**: https://export.hotosm.org — buscar el proyecto y exportar como GeoJSON.
- **Útil para**: footprints de edificios con atributos de daño levantados por voluntarios.

### 3. Fuentes de contraste (opcionales)

- **Sentinel-1 proxy** (Oregon State / Conflict Ecology Lab): diferencia SAR pre/post evento.
- **Microsoft AI for Good**: mapa 3D de daño estructural via imágenes ópticas.

---

## Pipeline de conversión

```bash
# 1. Shapefile/GeoPackage → GeoJSON WGS84
ogr2ogr -f GeoJSON damage.raw.geojson EMSR884_grading.shp -t_srs EPSG:4326

# 2. Simplificar para web (ajustar porcentaje según tamaño resultante)
npx mapshaper damage.raw.geojson -simplify 15% keep-shapes \
  -o format=geojson app/public/data/damage.geojson
```

## Normalización de propiedades

Todos los GeoJSON deben tener la propiedad `damage_level` con uno de estos valores:

| Valor        | Descripción                              |
|--------------|------------------------------------------|
| `destroyed`  | Colapso total o inhabitabilidad grave    |
| `severe`     | Daño estructural mayor                   |
| `moderate`   | Daño significativo pero reparable        |
| `possible`   | Daño leve o no confirmado                |
| `none`       | Sin daño visible                         |

Script de normalización (ejemplo para Copernicus):

```bash
# Si el campo original es "dmg_lvl" con valores 1–4
npx mapshaper damage.raw.geojson \
  -each 'damage_level = (dmg_lvl === "4" ? "destroyed" : dmg_lvl === "3" ? "severe" : dmg_lvl === "2" ? "moderate" : dmg_lvl === "1" ? "possible" : "none")' \
  -o format=geojson app/public/data/damage.geojson
```

---

## Cómo refrescar el dato

1. Descargar el producto actualizado de Copernicus/HOT.
2. Correr el pipeline de conversión y normalización.
3. Reemplazar `app/public/data/damage.geojson`.
4. Hacer commit con el timestamp del dato: `git commit -m "data: actualizar daño EMSR884 YYYY-MM-DD"`.
5. El deploy en Vercel sirve el archivo actualizado automáticamente.

---

## Licencia de los datos

- Copernicus EMS: CC-BY 4.0 — requiere atribución "© Copernicus EMS EMSR884".
- HOT / OpenStreetMap: ODbL — requiere "© OpenStreetMap contributors".
- Los datos derivados de este proyecto se publican bajo **CC-BY 4.0**.
