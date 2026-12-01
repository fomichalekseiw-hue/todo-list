import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

function Logoff() {
    const { logout } = useAuth();
    const [logoffError, setLogoffError] = useState('');

    async function handleLogoff() {
        setLogoffError('');
        const result = await logout();
        if (!result.success) {
            setLogoffError(result.error);
        }
    }

    return (
        <div>
            <button onClick={handleLogoff}>Log Off</button>
            {logoffError && <p>{logoffError}</p>}
        </div>
    );
}

export default Logoff;