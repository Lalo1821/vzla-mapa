# Mapa de Daño — Venezuela Terremoto 24 jun 2026

> **Estimación viva.** Estos datos cambian minuto a minuto y son solo un estimado
> de lo que se conoce hasta ahora. No reemplaza a Protección Civil ni a los cuerpos
> de rescate. **En emergencia llamá al 911 o 171.**

Herramienta web pública y open source para visualizar el impacto del doble terremoto
de Venezuela (24 jun 2026) en La Guaira / Caracas, y en fases siguientes mapear la
presencia de equipos de respuesta para identificar zonas desatendidas.

**Demo**: https://vzla-mapa.vercel.app *(actualizar con la URL real)*

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18 + Vite + TypeScript |
| Mapa | MapLibre GL JS |
| Basemap | OpenFreeMap (vector, sin API key) |
| Backend/DB | Supabase (Postgres + PostGIS) |
| Deploy | Vercel |

---

## Correr localmente

```bash
cd app
cp .env.example .env   # completar variables (en Fase 0 pueden quedar vacías)
npm install
npm run dev            # http://localhost:5173
```

El mapa carga `app/public/data/damage.geojson` si existe; si no, usa
`damage.sample.geojson` como fallback (siempre hay algo visible).

---

## Reemplazar el dato de muestra por el dato real

Ver [`data-pipeline/DATA_SOURCES.md`](data-pipeline/DATA_SOURCES.md) para el pipeline
completo (descarga Copernicus/HOT → conversión → normalización → deploy).

Resumen rápido:

```bash
# Descargar de Copernicus EMSR884 y convertir
ogr2ogr -f GeoJSON damage.raw.geojson EMSR884_grading.shp -t_srs EPSG:4326
npx mapshaper damage.raw.geojson -simplify 15% keep-shapes \
  -o format=geojson app/public/data/damage.geojson
```

---

## Schema de base de datos

La migración en `supabase/migrations/0000_init.sql` crea:

- `response_points` — equipos de rescate, acopios, centros médicos, evaluaciones de habitabilidad.
- `submissions` — cola de moderación para datos aportados por la comunidad (Fase 1).
- `mark_stale_points()` — función que marca puntos desactualizados (Fase 3).

Para aplicarla:

```bash
npx supabase db push   # con Supabase CLI configurado
# o ejecutar el SQL directamente en el dashboard de Supabase
```

---

## Deploy en Vercel

1. Importar el repo en Vercel.
2. **Root Directory: `app`** (Settings → General → Root Directory).
3. Framework preset: Vite. Build: `npm run build`. Output: `dist`.
4. Agregar las variables de `.env.example` en Settings → Environment Variables.

---

## Fases del proyecto

| Fase | Estado | Descripción |
|------|--------|-------------|
| 0 | ✅ Done | Mapa público read-only con capa de daño (Copernicus/HOT) |
| 1 | Pendiente | Form de auto-carga + cola de moderación |
| 2 | Pendiente | Extractor automático (link/texto → JSON estructurado) |
| 3 | Pendiente | Capa gap (daño × población × sin presencia) + cron de decay |
| 4 | Pendiente | Export GeoJSON versionado + kit de difusión |

---

## Licencia

Código: **MIT**. Datos derivados: **CC-BY 4.0**.  
Ver [`LICENSE`](LICENSE).

---

## Contribuir

Ver [`CONTRIBUTING.md`](CONTRIBUTING.md).
