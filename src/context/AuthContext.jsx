import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const ADMIN_EMAIL = 'admin@govintegrity.com';
const ADMIN_PASSWORD = 'Admin@1234';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('govPortalUser');
        if (storedUser) {
            try { setUser(JSON.parse(storedUser)); } catch (e) { /* ignore */ }
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Admin account check
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            const adminSession = { id: 'admin', name: 'Administrator', email: ADMIN_EMAIL, isAdmin: true };
            setUser(adminSession);
            localStorage.setItem('govPortalUser', JSON.stringify(adminSession));
            return { success: true };
        }

        const users = JSON.parse(localStorage.getItem('govPortalUsers') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const { password: _, ...sessionUser } = foundUser;
            setUser(sessionUser);
            localStorage.setItem('govPortalUser', JSON.stringify(sessionUser));
            return { success: true };
        }

        return { success: false, error: 'Invalid credentials. Please try again.' };
    };

    const register = (userData) => {
        if (userData.email === ADMIN_EMAIL) {
            return { success: false, error: 'This email is reserved.' };
        }

        const users = JSON.parse(localStorage.getItem('govPortalUsers') || '[]');

        if (users.some(u => u.email === userData.email)) {
            return { success: false, error: 'Email already registered.' };
        }

        const newUser = {
            ...userData,
            id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`
        };

        users.push(newUser);
        localStorage.setItem('govPortalUsers', JSON.stringify(users));

        const { password: _, ...sessionUser } = newUser;
        setUser(sessionUser);
        localStorage.setItem('govPortalUser', JSON.stringify(sessionUser));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('govPortalUser');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
