/*
* \brief Welcome page of the user
* */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './WelcomePage.css'

function WelcomePage() {
    const navigate = useNavigate()

    const [performance, setPerformance] = useState(0)
    const [consistency, setConsistency] = useState(0)
    const [progression, setProgression] = useState(0)
    const [objectives, setObjectives] = useState(0)
    const [streak, setStreak] = useState(0)

    const radius = 105
    const circumference = 2 * Math.PI * radius

    const strokeDashoffset =
        circumference - (performance / 100) * circumference


    useEffect(() => {
        const duration = 1800
        let startTime: number | null = null
        let animationFrame: number

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        if (reducedMotion) {
            setPerformance(86)
            setConsistency(92)
            setProgression(18)
            setObjectives(12)
            setStreak(24)
            return
        }

        function animate(timestamp: number) {
            if (startTime === null) {
                startTime = timestamp
            }

            const elapsed = timestamp - startTime
            const progress = Math.min(elapsed / duration, 1)


            const easedProgress = 1 - Math.pow(1 - progress, 3)

            setPerformance(Math.round(86 * easedProgress))
            setConsistency(Math.round(92 * easedProgress))
            setProgression(Math.round(18 * easedProgress))
            setObjectives(Math.round(12 * easedProgress))
            setStreak(Math.round(24 * easedProgress))

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationFrame)
    }, [])

    function goToLogin() {
        navigate('/login')
    }

    function goToAbout() {
        document.getElementById('conquer-about')?.scrollIntoView({
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'
        })
    }

    return (
        <div className="conquer-app">


            <header className="conquer-navbar">
                <div className="conquer-navbar-top">

                    <div className="conquer-brand">
                        Conquer<span>X</span>
                    </div>

                    <nav
                        className="conquer-nav-actions"
                        aria-label="Main navigation"
                    >
                        <button
                            className="conquer-about-button"
                            type="button"
                            onClick={goToAbout}
                        >
                            About
                        </button>

                        <button
                            className="conquer-profile-button"
                            type="button"
                            aria-label="Sign in"
                            onClick={goToLogin}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                            </svg>
                        </button>
                    </nav>

                </div>
            </header>

            <main>

                <section className="conquer-hero">

                    <div
                        className="conquer-background-grid"
                        aria-hidden="true"
                    />
                    <div
                        className="conquer-background-glow"
                        aria-hidden="true"
                    />

                    <div className="conquer-hero-content">

                        <div className="conquer-eyebrow">
                            <span className="conquer-status-dot" />
                            REDEFINE YOUR POTENTIAL
                        </div>

                        <h1 className="conquer-hero-title">
                            Greatness is not given.
                            <span>It's built.</span>
                        </h1>

                        <p className="conquer-hero-description">
                            Your personal performance. Reimagined.
                            <br />
                            Track your progress, master your habits
                            and conquer your limits.
                        </p>

                    </div>

                    <div className="conquer-performance-demo">

                        <div className="conquer-performance-stage">

                            <div
                                className="conquer-orbit orbit-one"
                                aria-hidden="true"
                            />

                            <div
                                className="conquer-orbit orbit-two"
                                aria-hidden="true"
                            />

                            <div
                                className="conquer-orbit orbit-three"
                                aria-hidden="true"
                            />

                            <div
                                className="conquer-particle particle-one"
                                aria-hidden="true"
                            />
                            <div
                                className="conquer-particle particle-two"
                                aria-hidden="true"
                            />
                            <div
                                className="conquer-particle particle-three"
                                aria-hidden="true"
                            />

                            <div className="conquer-performance-core">

                                <svg
                                    className="conquer-performance-ring"
                                    viewBox="0 0 250 250"
                                    aria-hidden="true"
                                >
                                    <defs>
                                        <linearGradient
                                            id="conquerRingGradient"
                                            x1="0%"
                                            y1="0%"
                                            x2="100%"
                                            y2="100%"
                                        >
                                            <stop
                                                offset="0%"
                                                stopColor="#6542f5"
                                            />
                                            <stop
                                                offset="50%"
                                                stopColor="#9b7cff"
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#ded0ff"
                                            />
                                        </linearGradient>
                                    </defs>

                                    <circle
                                        className="conquer-ring-track"
                                        cx="125"
                                        cy="125"
                                        r={radius}
                                        fill="none"
                                        strokeWidth="10"
                                    />

                                    <circle
                                        className="conquer-ring-progress"
                                        cx="125"
                                        cy="125"
                                        r={radius}
                                        fill="none"
                                        stroke="url(#conquerRingGradient)"
                                        strokeWidth="10"
                                        strokeLinecap="round"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                        transform="rotate(-90 125 125)"
                                    />
                                </svg>

                                <div className="conquer-score-content">
                                    <span className="conquer-score-label">
                                        PERFORMANCE
                                    </span>

                                    <span className="conquer-score-value">
                                        {performance}
                                        <span>%</span>
                                    </span>

                                    <span className="conquer-score-caption">
                                        YOUR POTENTIAL
                                    </span>
                                </div>

                            </div>

                            <div className="conquer-stat-card stat-consistency">

                                <div className="conquer-stat-header">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M3 12h4l3-8 4 16 3-8h4" />
                                    </svg>

                                    <span>CONSISTENCY</span>
                                </div>

                                <div className="conquer-stat-value">
                                    {consistency}%
                                </div>

                                <div className="conquer-stat-caption">
                                    Stay consistent
                                </div>

                                <div className="conquer-stat-progress">
                                    <div
                                        style={{
                                            width: `${consistency}%`
                                        }}
                                    />
                                </div>

                            </div>

                            <div className="conquer-stat-card stat-progression">

                                <div className="conquer-stat-header">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m3 17 6-6 4 4 8-8" />
                                        <path d="M15 7h6v6" />
                                    </svg>

                                    <span>PROGRESSION</span>
                                </div>

                                <div className="conquer-stat-value positive">
                                    +{progression}%
                                </div>

                                <div className="conquer-stat-caption">
                                    Compared to last week
                                </div>

                                <svg
                                    className="conquer-mini-chart"
                                    viewBox="0 0 150 28"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2 25 L20 19 L38 22 L56 13
                                           L74 17 L92 8 L110 12
                                           L128 5 L148 2"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </div>

                            <div className="conquer-stat-card stat-objectives">

                                <div className="conquer-stat-header">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="9" />
                                        <circle cx="12" cy="12" r="5" />
                                        <circle cx="12" cy="12" r="1" />
                                    </svg>

                                    <span>OBJECTIVES</span>
                                </div>

                                <div className="conquer-stat-value">
                                    {objectives}
                                    <span className="conquer-stat-total">
                                        / 15
                                    </span>
                                </div>

                                <div className="conquer-stat-caption">
                                    Goals completed
                                </div>

                                <div className="conquer-stat-progress">
                                    <div
                                        style={{
                                            width: `${objectives / 15 * 100}%`
                                        }}
                                    />
                                </div>

                            </div>

                            <div className="conquer-stat-card stat-personal-best">

                                <div className="conquer-stat-header">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M8 21h8" />
                                        <path d="M12 17v4" />
                                        <path d="M7 4h10v7a5 5 0 0 1-10 0z" />
                                        <path d="M7 6H3v2a4 4 0 0 0 4 4" />
                                        <path d="M17 6h4v2a4 4 0 0 1-4 4" />
                                    </svg>

                                    <span>PERSONAL BEST</span>
                                </div>

                                <div className="conquer-stat-value">
                                    {streak}
                                    <span className="conquer-stat-unit">
                                        days
                                    </span>
                                </div>

                                <div className="conquer-stat-caption">
                                    Longest streak
                                </div>

                                <div className="conquer-streak-indicators">
                                    {Array.from({ length: 7 }, (_, index) => (
                                        <span key={index} />
                                    ))}
                                </div>

                            </div>

                        </div>

                        <p className="conquer-demo-label">
                            Interactive preview · Sample data
                        </p>

                    </div>

                    <div className="conquer-cta">

                        <button
                            className="conquer-primary-button"
                            type="button"
                            onClick={goToLogin}
                        >
                            Unlock your potential

                            <svg
                                width="20"
                                height="20"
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

                        <p className="conquer-cta-caption">
                            Measure what matters.
                            Become who you want to be.
                        </p>

                    </div>

                    <button
                        className="conquer-scroll-button"
                        type="button"
                        onClick={goToAbout}
                        aria-label="Discover ConquerX"
                    >
                        <span>DISCOVER CONQUERX</span>

                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>

                </section>

                <section
                    id="conquer-about"
                    className="conquer-about-section"
                >

                    <div className="conquer-section-heading">
                        <span className="conquer-section-label">
                            WHY CONQUERX?
                        </span>

                        <h2>
                            Built for those who
                            <span> refuse to stand still.</span>
                        </h2>

                        <p>
                            Turn your ambitions into measurable progress.
                            One goal, one effort, one day at a time.
                        </p>
                    </div>

                    <div className="conquer-features">

                        <article className="conquer-feature-card">
                            <span className="conquer-feature-number">
                                01
                            </span>

                            <h3>Track your performance</h3>

                            <p>
                                Visualize your evolution and understand
                                how your daily efforts contribute to
                                your long-term progress.
                            </p>
                        </article>

                        <article className="conquer-feature-card">
                            <span className="conquer-feature-number">
                                02
                            </span>

                            <h3>Master your discipline</h3>

                            <p>
                                Build consistency, establish meaningful
                                habits and stay focused on the goals
                                that matter to you.
                            </p>
                        </article>

                        <article className="conquer-feature-card">
                            <span className="conquer-feature-number">
                                03
                            </span>

                            <h3>Conquer your limits</h3>

                            <p>
                                Challenge yourself, celebrate your
                                achievements and strive to become
                                better than you were yesterday.
                            </p>
                        </article>

                    </div>

                    <div className="conquer-final-cta">
                        <h2>Your next level starts here.</h2>

                        <button
                            className="conquer-primary-button"
                            type="button"
                            onClick={goToLogin}
                        >
                            Start your journey
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>

                </section>

            </main>

            <footer className="conquer-footer">
                <div className="conquer-brand">
                    Conquer<span>X</span>
                </div>

                <p>
                    © {new Date().getFullYear()} ConquerX.
                    All rights reserved.
                </p>

                <span className="conquer-footer-slogan">
                    Built for greatness.
                </span>
            </footer>

        </div>
    )
}

export default WelcomePage
