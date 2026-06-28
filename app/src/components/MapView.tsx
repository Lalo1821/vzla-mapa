import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { addDamageLayer } from "../layers/damage";
import { Disclaimer } from "./Disclaimer";
import { Legend } from "./Legend";

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

export function MapView() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: STYLE_URL,
      center: [-66.93, 10.6],
      zoom: 12,
    });
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    map.on("load", () => {
      addDamageLayer(map);
    });
    return () => map.remove();
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100dvh" }}>
      <div ref={ref} style={{ position: "absolute", inset: 0 }} />
      <Disclaimer />
      <Legend />
    </div>
  );
}
