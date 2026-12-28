import type { APIRoute } from 'astro';

export const ALL: APIRoute = () => new Response('Not Found', { status: 404 });
