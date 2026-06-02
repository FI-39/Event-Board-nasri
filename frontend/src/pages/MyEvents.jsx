import { useState, useEffect} from 'react'
import axios from 'axios'

function MyEvents() {
    const [events, setEvents] = useState([])
    const token = localStorage.getItem('token')

    useEffect(() => {
        axios.get('http://meinprojekt.local:5000/api/events/my', {
            headers: {
                Authorization: token
            }
        })
        .then(responce => setEvents(responce.data))
        .catch(error => console.error(error))
    }, [])
    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between mb-4">
                <h1>Meine Events</h1>
                <button className="btn btn-primary">
                    + Neues Event
                </button>
            </div>
            <div className="row">
                {events.length === 0 ? (
                    <p>Noch keine Events erstellt!</p>
                ) : (
                    events.map(event => (
                        <div className="col-md-4 mb-4" key={event.id}>
                            <div className="card">
                                <div className="card-body">
                                    <h5>{event.title}</h5>
                                    <p>{event.short_description}</p>
                                    <p>Status: {event.is_published ? '✅ Veröffentlicht' : '⏳ Entwurf'}</p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default MyEvents