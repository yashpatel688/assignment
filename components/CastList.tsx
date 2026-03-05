import { Users } from 'lucide-react';
import { motion } from 'framer-motion';

export function CastList({ cast }: { cast: string[] }) {
    if (!cast || cast.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel rounded-2xl p-6 h-full"
        >
            <div className="flex items-center gap-4 mb-8">
                <Users className="w-8 h-8 text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                <h3 className="text-3xl font-extrabold text-white tracking-wide">Top Cast</h3>
            </div>
            <div className="flex flex-wrap gap-3 text-lg font-medium text-white">
                {cast.map((actor, idx) => (
                    <span key={idx} className="bg-white/10 border border-white/20 shadow-lg px-5 py-2.5 rounded-full hover:bg-white/20 transition-all cursor-default transform hover:scale-105">
                        {actor}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
