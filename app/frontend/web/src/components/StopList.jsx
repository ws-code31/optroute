const PRESETS = [["Matin", "08:00", "12:00"], ["Après-midi", "13:00", "17:00"], ["Journée", "08:00", "17:00"]];

export default function StopList({ stops, onRemove, onUpdate }) {
  if (stops.length === 0) {
    return (
      <div className="empty-stops">
        <span className="empty-icon">🧭</span>
        <p>Aucun arrêt pour l'instant</p>
        <small>Utilisez la recherche ci-dessus pour ajouter des lieux de livraison.</small>
      </div>
    );
  }

  return (
    <ul className="stop-list">
      {stops.map((stop, i) => {
        const name = stop.address.split(",")[0];
        const incomplete =
          !(parseInt(stop.demand, 10) >= 1) || !stop.timeWindowStart || !stop.timeWindowEnd;

        return (
          <li key={stop.id} className={`stop-item ${incomplete ? "incomplete" : ""}`}>
            <div className="stop-main">
              <span className="stop-badge">{i + 1}</span>
              <span className="stop-name" title={stop.address}>{name}</span>
              <button
                type="button"
                className="icon-btn danger"
                onClick={() => onRemove(stop.id)}
                aria-label="Supprimer l'arrêt"
              >
                ×
              </button>
            </div>

            <div className="stop-fields">
              <div className="field">
                <label>Nombre de produits à livrer <span className="req">*</span></label>
                <div className="stepper">
                  <button type="button" aria-label="Moins" onClick={() => onUpdate(stop.id, { demand: String(Math.max(1, (parseInt(stop.demand, 10) || 1) - 5)) })}>−</button>
                  <input
                    type="number"
                    min="1"
                    placeholder="ex. 5"
                    value={stop.demand}
                    onChange={(e) => onUpdate(stop.id, { demand: e.target.value })}
                  />
                  <button type="button" aria-label="Plus" onClick={() => onUpdate(stop.id, { demand: String((parseInt(stop.demand, 10) || 0) + 5) })}>+</button>
                </div>
              </div>
              <div className="field">
                <label>Créneau de livraison <span className="req">*</span></label>
                <div className="time-range small">
                  <input
                    type="time"
                    value={stop.timeWindowStart}
                    onChange={(e) => onUpdate(stop.id, { timeWindowStart: e.target.value })}
                    aria-label="Livrer après"
                  />
                  <span>–</span>
                  <input
                    type="time"
                    value={stop.timeWindowEnd}
                    onChange={(e) => onUpdate(stop.id, { timeWindowEnd: e.target.value })}
                    aria-label="Livrer avant"
                  />
                </div>
                <div className="chips presets">
                  {PRESETS.map(([label, a, b]) => (
                    <button type="button" key={label} className="chip" onClick={() => onUpdate(stop.id, { timeWindowStart: a, timeWindowEnd: b })}>{label}</button>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
