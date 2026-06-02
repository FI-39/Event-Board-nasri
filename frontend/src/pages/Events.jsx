import { useState, useEffect } from "react"
import axios from 'axios'
import EventCard from '../components/EventCard.jsx'

function Events() {
    const [events, setEvents] = useState([])

    useEffect(() => {
        axios.get('http://meinprojekt.local:5000/api/events')
        .then(responce => setEvents(responce.data))
        .catch(error => console.error(error))
    }, [])

    return (
        <div className="container mt-4">
            <h1>Events</h1>
            <div className="row">
                {events.map(event => (
                    <div className="col-md-4 mb-4" key={event.id}>
                        <EventCard event={event} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Events