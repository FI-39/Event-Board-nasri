import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function EventDetail() {
    const { id } = useParams()
    const [event, setEvent] = useState(null)

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/api/events/${id}`)
            .then(response => setEvent(response.data))
            .catch(error => console.error(error))
    }, [id])

    if (!event) return <div className="container mt-4">Loading...</div>

    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-md-6">
                    <img
                        src={event.image
                            ? `${import.meta.env.VITE_API_URL}/uploads/${event.image}`
                            : 'https://placehold.co/600x400'}
                        className="img-fluid rounded"
                        alt={event.title}
                    />
                </div>
                <div className="col-md-6">
                    <h1>{event.title}</h1>
                    <p className="text-muted">👤 {event.username}</p>
                    <hr />
                    <p>{event.long_description}</p>
                </div>
            </div>
        </div>
    )
}

export default EventDetail