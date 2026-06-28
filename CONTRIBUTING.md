# Cómo contribuir

Gracias por querer ayudar. Este mapa existe porque la gente aporta datos y código.

## Regla de oro

**Todo dato lleva fuente y timestamp. Nada se publica como confirmado sin eso.**

---

## Correr localmente

```bash
cd app
cp .env.example .env      # completar las variables si las tenés
npm install
npm run dev               # abre en http://localhost:5173
```

El mapa carga `damage.sample.geojson` si no hay dato real — siempre hay algo visible.

---

## Aportar un dato de respuesta (equipo / acopio / médico)

Por ahora (Fase 0/1) el flujo es manual:

1. Abrí un Issue con el título `[dato] <descripción breve>`.
2. Pegá el link del post/tweet/boletín donde aparece el dato.
3. Incluí: tipo (equipo de rescate / acopio / médico / habitabilidad), organización, ubicación, fecha/hora de publicación.
4. Un moderador lo revisa y lo agrega a la base de datos.

En Fase 2 habrá un form en la app para enviar datos directamente.

---

## Contribuir código

1. Fork del repo + branch descriptivo (`feat/popup-detalle`, `fix/fallback-geojson`).
2. Cambios en `app/src/` o `supabase/`.
3. PR con descripción clara de qué hace y por qué.
4. Los PRs que tocan datos o la capa de daño deben incluir captura del mapa antes/después.

---

## Datos geoespaciales

Ver [`data-pipeline/DATA_SOURCES.md`](data-pipeline/DATA_SOURCES.md) para cómo convertir
y normalizar datos de Copernicus EMS y HOT.

---

## Código de conducta

Este es un proyecto humanitario. Se espera respeto, foco en el impacto y honestidad
sobre la incertidumbre de los datos.
