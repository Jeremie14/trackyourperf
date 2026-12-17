/*
* \brief Login page for the user
* */

import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
    const navigate = useNavigate()

    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setError('')

        if (!isLogin && password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        console.log(isLogin ? 'Login submitted' : 'Signup submitted')
    }

    function switchMode(loginMode: boolean) {
        if (loginMode === isLogin) return

        setIsLogin(loginMode)
        setPassword('')
        setConfirmPassword('')
        setShowPassword(false)
        setError('')
    }

    function goToHome() {
        navigate('/')
    }

    return (
        <div className="auth-page">

            <div className="auth-background-grid" />
            <div className="auth-background-glow" />

            <header className="auth-navbar">

                <button
                    className="auth-brand"
                    type="button"
                    onClick={goToHome}
                >
                    Conquer<span>X</span>
                </button>

                <button
                    className="auth-back-button"
                    type="button"
                    onClick={goToHome}
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                    </svg>

                    Back to home
                </button>

            </header>

            <main className="auth-main">

                <div className="auth-card">

                    <div className="auth-heading">

                        <div className="auth-heading-icon">
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                            </svg>
                        </div>

                        <span className="auth-eyebrow">
                            YOUR NEXT LEVEL AWAITS
                        </span>

                        <h1>
                            {isLogin
                                ? 'Welcome back.'
                                : 'Create your account.'}
                        </h1>

                        <p className="auth-subtitle">
                            {isLogin
                                ? 'Continue your journey to greatness.'
                                : 'Start building a better version of yourself.'}
                        </p>

                    </div>

                    <div
                        className="auth-mode-selector"
                        role="group"
                        aria-label="Authentication mode"
                    >

                        <button
                            type="button"
                            className={isLogin ? 'active' : ''}
                            aria-pressed={isLogin}
                            onClick={() => switchMode(true)}
                        >
                            Log in
                        </button>

                        <button
                            type="button"
                            className={!isLogin ? 'active' : ''}
                            aria-pressed={!isLogin}
                            onClick={() => switchMode(false)}
                        >
                            Sign up
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="auth-form-group">

                            <label htmlFor="email">
                                Email address
                            </label>

                            <div className="auth-input-wrapper">

                                <svg
                                    className="auth-input-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="14"
                                        rx="2"
                                    />
                                    <path d="m3 7 9 6 9-6" />
                                </svg>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />

                            </div>

                        </div>

                        <div className="auth-form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="auth-input-wrapper">

                                <svg
                                    className="auth-input-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="4"
                                        y="10"
                                        width="16"
                                        height="11"
                                        rx="2"
                                    />
                                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                </svg>

                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete={
                                        isLogin
                                            ? 'current-password'
                                            : 'new-password'
                                    }
                                    minLength={8}
                                    required
                                />

                                <button
                                    className="auth-password-toggle"
                                    type="button"
                                    aria-label={
                                        showPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <svg
                                        width="19"
                                        height="19"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        {showPassword ? (
                                            <>
                                                <path d="m3 3 18 18" />
                                                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                <path d="M9.9 5.2A10.9 10.9 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-3.1 3.8" />
                                                <path d="M6.5 6.5C3.6 8.3 2 12 2 12s4 7 10 7a10 10 0 0 0 5.5-1.5" />
                                            </>
                                        ) : (
                                            <>
                                                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </>
                                        )}
                                    </svg>
                                </button>

                            </div>

                            {!isLogin && (
                                <span className="auth-input-hint">
                                    Must contain at least 8 characters.
                                </span>
                            )}

                        </div>

                        {!isLogin && (
                            <div className="auth-form-group">

                                <label htmlFor="confirmPassword">
                                    Confirm password
                                </label>

                                <div className="auth-input-wrapper">

                                    <svg
                                        className="auth-input-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <rect
                                            x="4"
                                            y="10"
                                            width="16"
                                            height="11"
                                            rx="2"
                                        />
                                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                    </svg>

                                    <input
                                        id="confirmPassword"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                    />

                                </div>

                            </div>
                        )}

                        {error && (
                            <div className="auth-error" role="alert">

                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M12 8v4" />
                                    <path d="M12 16h.01" />
                                </svg>

                                <span>{error}</span>

                            </div>
                        )}

                        <button className="auth-submit" type="submit">

                            {isLogin ? 'Log in' : 'Create account'}

                            <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>

                        </button>

                    </form>

                    <p className="auth-switch">

                        {isLogin
                            ? "Don't have an account?"
                            : 'Already have an account?'}

                        <button
                            type="button"
                            onClick={() => switchMode(!isLogin)}
                        >
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>

                    </p>

                </div>

                <div className="auth-bottom-content">

                    <span className="auth-bottom-slogan">
                        MEASURE. IMPROVE. CONQUER.
                    </span>

                    <p>
                        © {new Date().getFullYear()} ConquerX.
                        All rights reserved.
                    </p>

                </div>

            </main>

        </div>
    )
}

export default Login