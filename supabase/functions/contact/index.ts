import { contactHandler } from './handler.mjs';

Deno.serve(contactHandler(Deno.env.toObject()));
