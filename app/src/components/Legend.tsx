const LEVELS = [
  { key: "destroyed", label: "Destruido", color: "#7f1d1d" },
  { key: "severe", label: "Daño severo", color: "#dc2626" },
  { key: "moderate", label: "Daño moderado", color: "#f59e0b" },
  { key: "possible", label: "Daño posible", color: "#fde047" },
  { key: "none", label: "Sin daño visible", color: "#9ca3af" },
];

export function Legend() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 32,
        left: 12,
        zIndex: 10,
        background: "rgba(17,24,39,0.88)",
        color: "#f9fafb",
        borderRadius: 6,
        padding: "10px 14px",
        fontSize: 12,
        lineHeight: 1.5,
        minWidth: 210,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 13 }}>
        Nivel de daño estimado
      </div>
      <div style={{ color: "#9ca3af", marginBottom: 8, fontSize: 11 }}>
        Copernicus EMS / HOT
      </div>
      {LEVELS.map(({ key, label, color }) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 2,
              background: color,
              flexShrink: 0,
              opacity: 0.85,
            }}
          />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
