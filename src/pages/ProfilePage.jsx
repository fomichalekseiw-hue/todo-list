import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './ProfilePage.module.css';

function ProfilePage() {
    const { email, token } = useAuth();
    const [todoStats, setTodoStats] = useState({ total: 0, completed: 0, active: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchTodoStats() {
            if (!token) return;

            try {
                setLoading(true);
                setError('');

                const options = {
                    method: 'GET',
                    headers: { 'X-CSRF-TOKEN': token },
                    credentials: 'include',
                };

                const response = await fetch('/api/tasks?limit=1000', options);

                if (response.status === 401) {
                    throw new Error('Unauthorized');
                }
                if (response.status === 404) {
                    setTodoStats({ total: 0, completed: 0, active: 0 });
                    return;
                }
                if (!response.ok) {
                    throw new Error('Failed to fetch todos');
                }

                const todos = await response.json();

                const total = todos.tasks.length;
                const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
                const active = total - completed;

                setTodoStats({ total, completed, active });
            } catch (err) {
                setError(`Error loading statistics: ${err.message}`);
            } finally {
                setLoading(false);
            }
        }

        fetchTodoStats();
    }, [token]);

    const completionPercent =
        todoStats.total > 0 ? Math.round((todoStats.completed / todoStats.total) * 100) : 0;

    return (
        <>
            <h2>Profile</h2>

            <section className="card">
                <h3>Account</h3>
                <p>Email: <strong>{email}</strong></p>
                <p>Status: {token ? 'Logged in' : 'Logged out'}</p>
            </section>

            <section className="card">
                <h3>Todo Statistics</h3>
                {loading ? (
                    <p className="status-message" aria-live="polite">Loading statistics...</p>
                ) : error ? (
                    <p className="alert" role="alert">{error}</p>
                ) : (
                    <>
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <span className={styles.number}>{todoStats.total}</span>
                                Total
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.number}>{todoStats.completed}</span>
                                Completed
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.number}>{todoStats.active}</span>
                                Active
                            </div>
                        </div>

                        {todoStats.total > 0 && (
                            <>
                                <progress
                                    className={styles.progress}
                                    value={todoStats.completed}
                                    max={todoStats.total}
                                    aria-label="Completion"
                                />
                                <p>{completionPercent}% completed</p>
                            </>
                        )}
                    </>
                )}
            </section>
        </>
    );
}

export default ProfilePage;
