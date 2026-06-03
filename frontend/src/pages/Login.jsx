import { useState } from "react"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import {
    FaFacebookF,
    FaGoogle,
    FaTwitter,
    FaGithub
} from "react-icons/fa"
import loginBg from '../assets/login.jpg'

function Login ({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/login`, {
                email, 
                password
            })
            localStorage.setItem('token', response.data.token)
            localStorage.setItem('userId', response.data.userId)

            // App.jsx informierern 
            onLogin(response.data.userId)
            navigate('/')

        } catch (error) {
            setError(error.response.data.message)
        }
    }

    return (
        <section className="min-vh-100 d-flex align-items-center" style={{
            backgroundImage: `url(${loginBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card shadow-sm border-0 rounded-4">
                            <div className="card-body p-4">

                                <h2 className="text-center mb-4">Sign in</h2>

                                <form onSubmit={handleSubmit}>
                                    <div
                                        data-mdb-input-init=""
                                        className="form-outline mb-4"
                                    >
                                        <input
                                            type="email"
                                            id="form2Example1"
                                            className="form-control"
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                        <label
                                            className="form-label"
                                            htmlFor="form2Example1"
                                        >
                                            Email address
                                        </label>
                                    </div>

                                    <div
                                        data-mdb-input-init=""
                                        className="form-outline flex-fill mb-0 passwordWrapper"
                                    >
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            id="form2Example2"
                                            className="form-control"
                                            onChange={(e) => setPassword(e.target.value)}
                                        />

                                        <button
                                            type="button"
                                            className="eyeButton"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                                        
                                        <label
                                            className="form-label"
                                            htmlFor="form2Example2"
                                        >
                                            Password
                                        </label>
                                    </div>

                                    <div className="row mb-4">
                                        <div className="col d-flex justify-content-center">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    value=""
                                                    id="form2Example31"
                                                    defaultChecked
                                                />
                                                <label
                                                    className="form-check-label"
                                                    htmlFor="form2Example31"
                                                >
                                                    Remember me
                                                </label>
                                            </div>
                                        </div>

                                        <div className="col text-end">
                                            <a href="#!">Forgot password?</a>
                                        </div>
                                    </div>

                                    {error && (
                                        <div className="alert alert-danger">{error}</div>
                                    )}

                                    <button
                                        type="submit"
                                        data-mdb-button-init=""
                                        data-mdb-ripple-init=""
                                        className="btn btn-primary btn-block w-100 mb-4"
                                    >
                                        Sign in
                                    </button>

                                    <div className="text-center">
                                        <p>
                                            Not a member? <a href="#!">Register</a>
                                        </p>

                                        <p>or sign up with:</p>

                                        <button
                                            type="button"
                                            data-mdb-button-init=""
                                            data-mdb-ripple-init=""
                                            className="btn btn-link btn-floating mx-1"
                                        >
                                            <FaFacebookF />
                                        </button>

                                        <button
                                            type="button"
                                            data-mdb-button-init=""
                                            data-mdb-ripple-init=""
                                            className="btn btn-link btn-floating mx-1"
                                        >
                                            <FaGoogle />
                                        </button>

                                        <button
                                            type="button"
                                            data-mdb-button-init=""
                                            data-mdb-ripple-init=""
                                            className="btn btn-link btn-floating mx-1"
                                        >
                                            <FaTwitter />
                                        </button>

                                        <button
                                            type="button"
                                            data-mdb-button-init=""
                                            data-mdb-ripple-init=""
                                            className="btn btn-link btn-floating mx-1"
                                        >
                                            <FaGithub />
                                        </button>
                                    </div>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Login