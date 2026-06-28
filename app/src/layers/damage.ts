import maplibregl, { type Map } from "maplibre-gl";

const COLORS: Record<string, string> = {
  destroyed: "#7f1d1d",
  severe: "#dc2626",
  moderate: "#f59e0b",
  possible: "#fde047",
  none: "#9ca3af",
};

export async function addDamageLayer(map: Map) {
  let url = "/data/damage.geojson";
  try {
    const head = await fetch(url, { method: "HEAD" });
    if (!head.ok) url = "/data/damage.sample.geojson";
  } catch {
    url = "/data/damage.sample.geojson";
  }

  map.addSource("damage", { type: "geojson", data: url });

  map.addLayer({
    id: "damage-fill",
    type: "fill",
    source: "damage",
    paint: {
      "fill-color": [
        "match",
        ["get", "damage_level"],
        "destroyed", COLORS.destroyed,
        "severe", COLORS.severe,
        "moderate", COLORS.moderate,
        "possible", COLORS.possible,
        COLORS.none,
      ],
      "fill-opacity": 0.55,
    },
  });

  map.addLayer({
    id: "damage-outline",
    type: "line",
    source: "damage",
    paint: { "line-color": "#1f2937", "line-width": 0.5 },
  });

  map.on("click", "damage-fill", (e) => {
    if (!e.features?.length) return;
    const props = e.features[0].properties as Record<string, string>;
    const level = props.damage_level ?? "desconocido";
    const name = props.name ?? "";
    new maplibregl.Popup()
      .setLngLat(e.lngLat)
      .setHTML(
        `<div style="font-family:system-ui;font-size:13px">
          ${name ? `<strong>${name}</strong><br/>` : ""}
          Daño: <strong>${level}</strong>
        </div>`
      )
      .addTo(map);
  });

  map.on("mouseenter", "damage-fill", () => {
    map.getCanvas().style.cursor = "pointer";
  });
  map.on("mouseleave", "damage-fill", () => {
    map.getCanvas().style.cursor = "";
  });
}
