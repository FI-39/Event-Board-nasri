import { Link, useNavigate } from 'react-router-dom'

function Navbar({ isLoggedIn, onLogout }) {
    const navigate = useNavigate()

    const handleLogout = () => {
        onLogout()
        navigate('/login')
    }
    
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className='container'>
                <Link className='navbar-brand' to="/">Event Board</Link>
                <ul className='navbar-nav'>
                    <li className='nav-item'>
                        <Link className='nav-link' to="/">Home</Link>
                    </li>
                    <li className='nav-item'>
                        <Link className='nav-link' to="/events">Events</Link>
                    </li>
                    {isLoggedIn ? (
                        <>
                            <li className='nav-item'>
                                <Link className='nav-link' to="/my-events">Meine Events</Link>
                            </li>
                            <li className='nav-item'>
                                <button className='btn btn-link nav-link' onClick={onLogout}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className='nav-item'>
                                <Link className='nav-link' to="/login">Login</Link>
                            </li>
                            <li className='nav-item'>
                                <Link className='nav-link' to="/register">Regsiter</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar