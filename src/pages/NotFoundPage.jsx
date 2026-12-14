import { Link } from 'react-router';

function NotFoundPage() {
    return (
        <section className="card">
            <h2>404: Page Not Found</h2>
            <p>The page you are looking for doesn't exist.</p>
            <ul>
                <li><Link to="/">Go to Home</Link></li>
                <li><Link to="/todos">Go to Todos</Link></li>
                <li><Link to="/about">About this app</Link></li>
            </ul>
        </section>
    );
}

export default NotFoundPage;