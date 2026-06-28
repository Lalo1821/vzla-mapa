export function Disclaimer() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        background: "rgba(17,24,39,0.92)",
        color: "#f9fafb",
        padding: "8px 14px",
        fontSize: 13,
        lineHeight: 1.4,
      }}
    >
      <strong>Estimación viva.</strong> Estos datos cambian minuto a minuto y son
      solo un estimado de lo que se conoce hasta ahora. No reemplaza a Protección
      Civil ni a los cuerpos de rescate. En emergencia llamá al{" "}
      <strong>911</strong> o <strong>171</strong>. Proyecto abierto y colaborativo —{" "}
      <a
        href="https://github.com/Lalo1821/vzla-mapa"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#93c5fd" }}
      >
        contribuí acá
      </a>
      .
    </div>
  );
}
