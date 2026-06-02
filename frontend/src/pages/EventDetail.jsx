import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function EventDetail() {
    const { id } = useParams()
    const [event, setEvent] = useState(null)

    useEffect(() => {
        axios.get(`http://meinprojekt.local:5000/api/events/${id}`)
            .then(response => setEvent(response.data))
            .catch(error => console.error(error))
    }, [id])

    if (!event) return <div className="container mt-4">Loading...</div>

    return (
        <div className="container mt-4">
            <h1>{event.title}</h1>
            <p>{event.long_description}</p>
        </div>
    )
}

export default EventDetail