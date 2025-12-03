import './App.css'

function App() {
  const eventDate = new Date('2025-12-18T19:30:00');
  const mapsLink = 'https://maps.app.goo.gl/SjFHz1oreM1uC3ww7';

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="invitation-container">
      <div className="invitation-card">
        <div className="header">
          <div className="graduation-cap">🎓</div>
          <h1 className="title">Convite de Formatura</h1>
        </div>

        <div className="content">
          <p className="subtitle">Convido você para a cerimônia de formatura</p>
          
          <div className="course-info">
            <h2>Curso</h2>
            <h3>Sistemas de Informação</h3>
          </div>

          <div className="divider"></div>

          <div className="event-details">
            <div className="detail-item">
              <span className="icon">📅</span>
              <div>
                <p className="label">Data</p>
                <p className="value">{formatDate(eventDate)}</p>
              </div>
            </div>

            <div className="detail-item">
              <span className="icon">🕐</span>
              <div>
                <p className="label">Horário</p>
                <p className="value">{formatTime(eventDate)}</p>
              </div>
            </div>

            <div className="detail-item">
              <span className="icon">📍</span>
              <div>
                <p className="label">Local</p>
                <a 
                  href={mapsLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="location-link"
                >
                  Ver no Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <p className="message">
            Sua presença será uma honra.
          </p>
        </div>

        <div className="footer">
          <p>Aguardo sua presença</p>
        </div>
      </div>
    </div>
  )
}

export default App
