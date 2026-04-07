import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { motion } from 'framer-motion';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const result = await login(credentials.username, credentials.password);
        if (result.success) {
            navigate('/admin');
        } else {
            setError(result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#080808] flex items-center justify-center p-6 font-outfit">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-[#0a0a0a] border border-white/5 p-12 space-y-10"
            >
                <div className="text-center">
                    <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-4">RESTRICTED ACCESS</span>
                    <h1 className="text-5xl font-black tracking-tighter uppercase leading-none">
                        IRONMAN <span className="text-primary">ADMIN</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase">COMMANDER ID</label>
                        <input 
                            required
                            type="text"
                            value={credentials.username}
                            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 p-5 text-sm font-bold focus:border-primary outline-none transition-all"
                            placeholder="USERNAME"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-white/40 uppercase">SECURITY PASSCODE</label>
                        <input 
                            required
                            type="password"
                            value={credentials.password}
                            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 p-5 text-sm font-bold focus:border-primary outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-red-500 text-[10px] font-black tracking-widest text-center uppercase"
                        >
                            ⚠️ {error}
                        </motion.div>
                    )}

                    <button 
                        disabled={isLoading}
                        className="w-full bg-primary text-black font-black text-[10px] tracking-[0.3em] py-6 uppercase hover:shadow-[0_0_30px_rgba(255,239,0,0.3)] transition-all disabled:opacity-50"
                    >
                        {isLoading ? 'VERIFYING...' : 'INITIATE LOGIN'}
                    </button>
                    
                    <button 
                        type="button"
                        onClick={() => navigate('/')}
                        className="w-full text-white/20 hover:text-white/40 font-black text-[9px] tracking-[0.2em] py-2 uppercase transition-all"
                    >
                        RETURN TO PUBLIC SECTOR
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
