import axios from 'axios';
import * as cheerio from 'cheerio';

export interface MovieDetails {
  id: string;
  title: string;
  poster: string;
  cast: string[];
  year: number | null;
  rating: number | null;
  plot: string;
  error?: string;
}

export async function scrapeMovieDetails(id: string): Promise<MovieDetails | null> {
  try {
    const url = `https://www.imdb.com/title/${id}/`;
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    });

    const $ = cheerio.load(response.data);

    // Extract LD-JSON snippet which contains structured data
    const scriptText = $('script[type="application/ld+json"]').text();
    if (!scriptText) return null;

    const metadata = JSON.parse(scriptText);

    const title = metadata.name || '';
    const poster = metadata.image || '';

    // Cast can be an array of Person or a single Person
    let cast: string[] = [];
    if (metadata.actor && Array.isArray(metadata.actor)) {
      cast = metadata.actor.map((a: any) => a.name).filter(Boolean).slice(0, 10);
    } else if (metadata.actor && metadata.actor.name) {
      cast = [metadata.actor.name];
    }

    const year = metadata.datePublished ? parseInt(metadata.datePublished.substring(0, 4)) : null;
    const rating = metadata.aggregateRating ? Number(metadata.aggregateRating.ratingValue) : null;
    let plot = metadata.description || '';
    // Replace HTML entities in plot
    plot = plot.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

    return { id, title, poster, cast, year, rating, plot };
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Movie not found on IMDb');
    }
    console.error('Error fetching movie details:', error.message);
    throw new Error('Failed to scrape movie details');
  }
}

export async function scrapeMovieReviews(id: string): Promise<string[]> {
  try {
    const url = `https://www.imdb.com/title/${id}/reviews?sort=helpfulnessScore&dir=desc&ratingFilter=0`;
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    });

    const $ = cheerio.load(response.data);
    const reviews: string[] = [];

    // Select the review text containers
    $('.text.show-more__control').each((_, el) => {
      reviews.push($(el).text().trim());
    });

    // Take top 15 most helpful reviews for summarization
    return reviews.slice(0, 15);
  } catch (error: any) {
    console.error('Error fetching reviews:', error.message);
    return [];
  }
}
