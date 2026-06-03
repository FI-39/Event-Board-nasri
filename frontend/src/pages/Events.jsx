import { useState, useEffect } from "react"
import axios from 'axios'
import EventCard from '../components/EventCard'
import eventsBg from '../assets/events.png'

function Events() {
    const [events, setEvents] = useState([])

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/api/events`)
            .then(responce => setEvents(responce.data))
            .catch(error => console.error(error))
    }, [])

    return (
        <div>
            <div style={{
                backgroundImage: `url(${eventsBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '300px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ backgroundColor: 'rgba(0,0,0,0.5)', width: '100%', padding: '40px' }}>
                    <h1 className="text-white text-center">Veranstaltungen</h1>
                    <p className="text-white text-center">Entdecke alle verfügbaren Veranstaltungen</p>
                </div>
            </div>

            {/* Events */}
            <div className="container mt-4">
                {events.length === 0 ? (
                    <div className="text-center mt-5">
                        <h3>Keine Veranstaltungen verfügbar</h3>
                        <p className="text-muted">Es gibt momentan keine veröffentlichten Veranstaltungen!</p>
                    </div>
                ) : (
                    <div className="row">
                        {events.map(event => (
                            <div className="col-md-4 mb-4" key={event.id}>
                                <EventCard event={event} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Events