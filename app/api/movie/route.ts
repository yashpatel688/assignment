import { NextResponse } from 'next/server';
import { scrapeMovieDetails, scrapeMovieReviews } from '@/lib/imdb';
import { analyzeSentiment } from '@/lib/gemini';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || !/^tt\d{7,8}$/.test(id)) {
        return NextResponse.json(
            { error: 'Invalid or missing IMDb ID. Expected format: tt0133093' },
            { status: 400 }
        );
    }

    try {
        // Step 1: Scrape Movie Details
        const movieDetails = await scrapeMovieDetails(id);

        if (!movieDetails) {
            return NextResponse.json(
                { error: 'Movie details not found on IMDb or failed to parse data.' },
                { status: 404 }
            );
        }

        // Step 2: Scrape Top Reviews
        const reviews = await scrapeMovieReviews(id);

        // Step 3: Analyze Sentiment with Gemini
        const sentiment = await analyzeSentiment(reviews);

        // Step 4: Return Aggregated Response
        return NextResponse.json({
            ...movieDetails,
            sentiment
        });

    } catch (error: any) {
        console.error(`API Route Error (${id}):`, error);
        return NextResponse.json(
            { error: error.message || 'An unexpected error occurred while fetching movie data.' },
            { status: 500 }
        );
    }
}
