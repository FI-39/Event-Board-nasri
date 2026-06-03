import { Link } from 'react-router-dom'
import heroBg from '../assets/home.jpg'

function Home() {
    return (
        <div style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '100vh'
        }}>
            <div style={{
                backgroundColor: 'rgba(0,0,0,0.5)',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div className="text-center text-white py-5">
                    <h1 className="display-4 fw-bold">Willkommen beim Event Board!</h1>
                    <p className="lead mt-3">
                        Hier können Auszubildende Veranstaltungen wie Workshops,
                        Ausflüge oder gemeinsame Aktivitäten planen und verwalten.
                    </p>
                    <hr className="my-4 border-white" />
                    <p>Entdecke aktuelle Veranstaltungen oder erstelle deine eigenen!</p>
                    <div className="d-flex gap-3 justify-content-center mt-4">
                        <Link to="/events" className="btn btn-outline-light btn-lg">
                            Events ansehen
                        </Link>
                        <Link to="/register" className="btn btn-outline-light btn-lg">
                            Jetzt registrieren
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home