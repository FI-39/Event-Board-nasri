import { useState, useEffect } from 'react'
import axios from 'axios'

function MyEvents() {
    const [events, setEvents] = useState([])
    const token = localStorage.getItem('token')

    const [showModal, setShowModal] = useState(false)
    const [title, setTitle] = useState('')
    const [shortDescription, setShortDescription] = useState('')
    const [longDescription, setLongDescription] = useState('')

    const [showEditModal, setShowEditModal] = useState(false)
    const [editEvent, setEditEvent] = useState(null)

    useEffect(() => {
        axios.get('http://meinprojekt.local:5000/api/events/my', {
            headers: {
                Authorization: token
            }
        })
            .then(responce => setEvents(responce.data))
            .catch(error => console.error(error))
    }, [])

    const handleCreate = async (e) => {
        e.preventDefault()
        try {
            await axios.post('http://meinprojekt.local:5000/api/events', {
                title,
                short_description: shortDescription,
                long_description: longDescription
            }, {
                headers: { Authorization: token }
            })
            setShowModal(false)

            // Events new laden
            const responce = await axios.get('http://meinprojekt.local:5000/api/events/my', {
                headers: { Authorization: token }
            })
            setEvents(responce.data)
        } catch (error) {
            console.error(error)
        }
    }

    const handleDelete = async (eventId) => {
        if (!window.confirm('Event wirklich löschen?')) return

        try {
            await axios.delete(`http://meinprojekt.local:5000/api/events/${eventId}`, {
                headers: { Authorization: token }
            })
            setEvents(events.filter(event => event.id !== eventId))
        } catch (error) {
            console.error(error)
        }
    }

    const handlePublish = async (eventId) => {
        try {
            await axios.put(`http://meinprojekt.local:5000/api/events/${eventId}/publish`, {}, {
                headers: { Authorization: token }
            })
            setEvents(events.map(event =>
                event.id === eventId
                    ? { ...event, is_published: 1 }
                    : event
            ))
        } catch (error) {
            console.error(error)
        }
    }

    const handleEdit = (event) => {
        setEditEvent(event)
        setShowEditModal(true)
    }

    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            await axios.put(`http://meinprojekt.local:5000/api/events/${editEvent.id}`, {
                title: editEvent.title,
                short_description: editEvent.short_description,
                long_description: editEvent.long_description
            }, {
                headers: { Authorization: token }
            })
            setShowEditModal(false)
            setEvents(events.map(event =>
                event.id === editEvent.id ? editEvent : event
            ))
        } catch (error) {
            console.error(error)
        }
    }


    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between mb-4">
                <h1>Meine Events</h1>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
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
                                    <div className='d-flex gap-2'>
                                        {!event.is_published && (
                                            <button 
                                                className='btn btn-success btn-sm'
                                                onClick={() => handlePublish(event.id)}
                                            >
                                                Veröffentlichen
                                            </button>
                                        )}
                                        <button 
                                            className='btn btn-warning btn-sm'
                                            onClick={() => handleEdit(event)}
                                        >
                                            Bearbeiten
                                        </button>
                                        <button
                                            className='btn btn-danger btn-sm'
                                            onClick={() => handleDelete(event.id)}
                                        >
                                            Löschen
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}

                {showEditModal && editEvent && (
                    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Event bearbeiten</h5>
                                    <button className="btn-close" onClick={() => setShowEditModal(false)}></button>
                                </div>
                                <form onSubmit={handleUpdate}>
                                    <div className="modal-body">
                                        <div className="mb-3">
                                            <label>Titel</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editEvent.title}
                                                onChange={(e) => setEditEvent({ ...editEvent, title: e.target.value })}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label>Kurzbeschreibung</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editEvent.short_description}
                                                onChange={(e) => setEditEvent({ ...editEvent, short_description: e.target.value })}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label>Langbeschreibung</label>
                                            <textarea
                                                className="form-control"
                                                value={editEvent.long_description}
                                                onChange={(e) => setEditEvent({ ...editEvent, long_description: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>
                                            Abbrechen
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Speichern
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyEvents