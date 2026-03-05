import { Star, Calendar, Film } from 'lucide-react';
import { motion } from 'framer-motion';

interface MovieDetailsProps {
    movie: {
        title: string;
        poster: string;
        year: number | null;
        rating: number | null;
        plot: string;
    };
}

export function MovieDetails({ movie }: MovieDetailsProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-2xl overflow-hidden flex flex-col md:flex-row gap-8 p-8"
        >
            <div className="w-full md:w-1/4 lg:w-1/5 flex-shrink-0 relative group">
                <div className="aspect-[2/3] w-full rounded-xl overflow-hidden relative shadow-2xl">
                    {movie.poster ? (
                        <img
                            src={movie.poster}
                            alt={movie.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                            <Film className="w-16 h-16 text-muted-foreground opacity-50" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            </div>

            <div className="flex-1 flex flex-col justify-center space-y-6">
                <div>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 mb-4 drop-shadow-lg">
                        {movie.title}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-lg text-muted-foreground font-semibold">
                        {movie.year && (
                            <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 shadow-inner">
                                <Calendar className="w-5 h-5 text-blue-400" />
                                {movie.year}
                            </span>
                        )}
                        {movie.rating && (
                            <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 shadow-inner">
                                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
                                {movie.rating.toFixed(1)} <span className="text-gray-400">/ 10</span>
                            </span>
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-white mb-3 border-b-2 border-white/20 pb-2 inline-block">Storyline</h3>
                    <p className="text-gray-300 leading-relaxed text-xl md:text-2xl font-light">
                        {movie.plot || "No plot summary available for this title."}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
