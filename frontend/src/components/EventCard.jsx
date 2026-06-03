import { useNavigate } from "react-router-dom"

function EventCard({ event }) {
    const navigate = useNavigate()

    return (
        <div className="card h-100 shadow-sm">
            <img
                src={event.image
                    ? `${import.meta.env.VITE_API_URL}/uploads/${event.image}`
                    : 'https://placehold.co/300x200'}
                className="card-img-top"
                alt={event.title}
                style={{ height: '200px', objectFit: 'cover' }}
            />
            <div className="card-body">
                <p className="text-muted">👤 {event.username}</p>
                <h5 className="card-title">{event.title}</h5>
                <p className="card-text">{event.short_description}</p>
            </div>
            <div className="card-footer">
                <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/events/${event.id}`)}
                >
                    Details anzeigen
                </button>
            </div>
        </div>
    )
}

export default EventCard