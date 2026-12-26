export default function Confirm({ data, onBack, onConfirm }) {
  return (
    <section className="step-screen">
      <div className="step-card">
        <h2 className="step-title">Проверьте данные</h2>

        <div className="data-summary">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="data-row">
              <span className="data-key">{key}</span>
              <span className="data-value">{String(value)}</span>
            </div>
          ))}
        </div>

        <div className="action-row">
          <button onClick={onBack} className="btn btn-secondary">Назад</button>
          <button onClick={onConfirm} className="btn btn-primary">Далее</button>
        </div>
      </div>
    </section>
  )
}
