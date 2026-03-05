import { motion } from 'framer-motion';
import { Sparkles, ThumbsUp, ThumbsDown, MinusSquare } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SentimentProps {
    sentiment: {
        classification: 'Positive' | 'Mixed' | 'Negative';
        summary: string;
    } | null;
}

export function SentimentCard({ sentiment }: SentimentProps) {
    if (!sentiment) return null;

    const isPositive = sentiment.classification === 'Positive';
    const isMixed = sentiment.classification === 'Mixed';
    const isNegative = sentiment.classification === 'Negative';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className={cn(
                "glass-panel rounded-2xl p-6 relative overflow-hidden h-full group",
                isPositive && "border-green-500/30",
                isMixed && "border-yellow-500/30",
                isNegative && "border-red-500/30"
            )}
        >
            <div className={cn(
                "absolute -right-20 -top-20 w-40 h-40 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500",
                isPositive && "bg-green-500",
                isMixed && "bg-yellow-500",
                isNegative && "bg-red-500"
            )} />

            <div className="flex items-center justify-between gap-4 mb-6 relative z-10 flex-col sm:flex-row sm:items-start">
                <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-purple-400 animate-pulse drop-shadow-[0_0_15px_rgba(192,132,252,0.8)]" />
                    <h3 className="text-3xl font-extrabold text-white bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 drop-shadow-md">AI Sentiment</h3>
                </div>

                <div className={cn(
                    "flex items-center gap-2.5 px-6 py-2 rounded-full text-xl font-bold border-2 shadow-lg",
                    isPositive && "bg-green-500/20 border-green-500/40 text-green-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]",
                    isMixed && "bg-yellow-500/20 border-yellow-500/40 text-yellow-300 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]",
                    isNegative && "bg-red-500/20 border-red-500/40 text-red-300 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                )}>
                    {isPositive && <ThumbsUp className="w-6 h-6" />}
                    {isMixed && <MinusSquare className="w-6 h-6" />}
                    {isNegative && <ThumbsDown className="w-6 h-6" />}
                    {sentiment.classification}
                </div>
            </div>

            <div className="relative z-10 mt-6 bg-black/20 p-6 rounded-xl border border-white/5">
                <p className="text-gray-100 leading-relaxed text-xl md:text-2xl font-medium tracking-wide">
                    {sentiment.summary}
                </p>
            </div>
        </motion.div>
    );
}
