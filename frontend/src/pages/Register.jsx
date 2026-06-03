import { useState } from "react"
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import draw1 from '../assets/draw1.png'

function Register() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showRepeatPassword, setShowRepeatPassword] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')    

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setSuccessMessage('')

        // Passwort Regeln prüfen
        const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/

        if (!passwordRegex.test(password)) {
            setError('Passwort muss mindestens 8 Zeichen, einen Großbuchstaben, eine Zahl und ein Sonderzeichen enthalten!')

            setTimeout(() => {
                setError('')
            }, 5000)

            return
        }

        // Passwörter übereinstimmen
        if (password !== repeatPassword) {
            setError("Passwörter stimmen nicht überein");

            setTimeout(() => {
                setError('')
            }, 5000)

            return;
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/register`,
                {
                    username,
                    email, 
                    password,
                    repeatPassword
                }
            )
            console.log(response.data)
            navigate('/login')

            setSuccessMessage('Registration successful. Your account has been saved.')

            setUsername('')
            setEmail('')
            setPassword('')
            setRepeatPassword('')

            setTimeout(() =>{
                setSuccessMessage('')
            }, 5000)

        } catch (error) {
            setError(error.response.data.message || 'Registration failed. Please try again.')

            setTimeout(() => {
                setError('')
            }, 5000)
        }

        console.log(username, email, password, repeatPassword)
    }

    return (
        <section className="vh-100" style={{
            backgroundImage: `url(${draw1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            <div className="container h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col-lg-12 col-xl-11">
                        <div className="card text-black" style={{ borderRadius: "25px" }}>
                            <div className="card-body p-md-5">
                                <div className="row justify-content-center">
                                    <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">
                                        <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">
                                            Sign up
                                        </p>

                                        <form className="mx-1 mx-md-4" onSubmit={handleSubmit}>
                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-user fa-lg me-3 fa-fw"></i>

                                                <div
                                                    data-mdb-input-init=""
                                                    className="form-outline flex-fill mb-0"
                                                >
                                                    <input
                                                        type="text"
                                                        value={username}
                                                        id="form3Example1c"
                                                        className="form-control"
                                                        onChange={(e) => setUsername(e.target.value)}
                                                    />
                                                    <label
                                                        className="form-label"
                                                        htmlFor="form3Example1c"
                                                    >
                                                        Your Name
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>

                                                <div
                                                    data-mdb-input-init=""
                                                    className="form-outline flex-fill mb-0"
                                                >
                                                    <input
                                                        type="email"
                                                        value={email}
                                                        id="form3Example3c"
                                                        className="form-control"
                                                        onChange={(e) => setEmail(e.target.value)}
                                                    />
                                                    <label
                                                        className="form-label"
                                                        htmlFor="form3Example3c"
                                                    >
                                                        Your Email
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-lock fa-lg me-3 fa-fw"></i>

                                                <div
                                                    data-mdb-input-init=""
                                                    className="form-outline flex-fill mb-0 passwordWrapper"
                                                >
                                                    <input
                                                        type={showPassword ? "text" : "password"}
                                                        value={password}
                                                        id="form3Example4c"
                                                        className="form-control passwordInput"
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
                                                        htmlFor="form3Example4c"
                                                    >
                                                        Password
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="d-flex flex-row align-items-center mb-4">
                                                <i className="fas fa-key fa-lg me-3 fa-fw"></i>

                                                <div
                                                    data-mdb-input-init=""
                                                    className="form-outline flex-fill mb-0 passwordWrapper"
                                                >
                                                    <input
                                                        type={showRepeatPassword ? "text" : "password"}
                                                        value={repeatPassword}
                                                        id="form3Example4cd"
                                                        className="form-control passwordInput"
                                                        onChange={(e) => setRepeatPassword(e.target.value)}
                                                    />

                                                    <button
                                                        type="button"
                                                        className="eyeButton"
                                                        onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                                                    >
                                                        {showRepeatPassword ? <FaEyeSlash /> : <FaEye />}
                                                    </button>
                                                    <label
                                                        className="form-label"
                                                        htmlFor="form3Example4cd"
                                                    >
                                                        Repeat your password
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="form-check d-flex justify-content-center mb-5">
                                                <input
                                                    className="form-check-input me-2"
                                                    type="checkbox"
                                                    value=""
                                                    id="form2Example3c"
                                                />
                                                <label
                                                    className="form-check-label"
                                                    htmlFor="form2Example3c"
                                                >
                                                    I agree all statements in{" "}
                                                    <a href="#!">Terms of service</a>
                                                </label>
                                            </div>

                                            {error && (
                                                <div className="alert alert-danger">
                                                    {error}
                                                </div>
                                            )}

                                            {successMessage && (
                                                <div className="alert alert-success">
                                                    {successMessage}
                                                </div>
                                            )}

                                            <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                                                <button
                                                    type="submit"
                                                    data-mdb-button-init=""
                                                    data-mdb-ripple-init=""
                                                    className="btn btn-primary btn-lg"
                                                >
                                                    Register
                                                </button>
                                            </div>
                                        </form>
                                    </div>

                                    <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">
                                        <img
                                            src={draw1}
                                            className="img-fluid"
                                            alt="Sample"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Register