import { h } from '../libraries/preact-min.js'
import { useEffect, useState } from '../libraries/preact-min-hooks.js'
import htm from '../libraries/htm-min.js'

const html = htm.bind(h)

const UserWelcome = () => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadUserInfo = async () => {
            try {
                const response = await fetch('/api/user');
                if (response.ok) {
                    const data = await response.json();
                    if (data.authenticated && data.username) {
                        setUser(data.username);
                    }
                }
                setIsLoading(false);
            } catch (error) {
                console.error('Error loading user info:', error);
                setIsLoading(false);
            }
        };

        loadUserInfo();
    }, []);

    if (isLoading) {
        return html`<span style="margin-right: 15px; color: #666;">Loading...</span>`;
    }

    if (!user) {
        return null;
    }

    return html`
        <span style="margin-right: 15px; font-weight: bold; color: #007bff;">
            Welcome ${user}!
        </span>
    `;
};

export default UserWelcome;