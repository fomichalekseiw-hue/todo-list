import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';

function Logoff() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [logoffError, setLogoffError] = useState('');
    const [isLoggingOff, setIsLoggingOff] = useState(false);

    async function handleLogoff() {
        setIsLoggingOff(true);
        setLogoffError('');

        const result = await logout();

        if (result.success) {
            navigate('/login');
        } else {
            setLogoffError(result.error);
            setIsLoggingOff(false);
        }
    }

    return (
        <div>
            <button
                type="button"
                className="button-secondary"
                onClick={handleLogoff}
                disabled={isLoggingOff}
            >
                {isLoggingOff ? 'Logging off...' : 'Log Off'}
            </button>
            {logoffError && <p className="alert" role="alert">{logoffError}</p>}
        </div>
    );
}

export default Logoff;
