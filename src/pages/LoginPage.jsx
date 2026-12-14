import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './LoginPage.module.css';

function LoginPage() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');
    const [isLoggingOn, setIsLoggingOn] = useState(false);

    const from = location.state?.from?.pathname || '/todos';

    useEffect(() => {
        if (isAuthenticated) {
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, from]);

    async function handleSubmit(event) {
        event.preventDefault();
        setIsLoggingOn(true);
        setAuthError('');

        const result = await login(email, password);

        if (!result.success) {
            setAuthError(result.error);
            setIsLoggingOn(false);
        }
    }

    return (
        <section className={`card ${styles.login}`}>
            <h2>Log in</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                {authError && <p className="alert" role="alert">{authError}</p>}

                <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        maxLength={254}
                        required
                    />
                </div>

                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="current-password"
                        maxLength={128}
                        required
                    />
                </div>

                <button type="submit" disabled={isLoggingOn}>
                    {isLoggingOn ? 'Logging in...' : 'Log In'}
                </button>
            </form>
        </section>
    );
}

export default LoginPage;