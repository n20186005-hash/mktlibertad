import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({site:'https://mktlibertad.com',trailingSlash:'always',output:'static',build:{inlineStylesheets:'never'},integrations:[sitemap({filter:(page)=>['/', '/en/'].includes(new URL(page).pathname) || /^\/(?:que-ver|en\/nearby)\//.test(new URL(page).pathname)})],vite:{plugins:[tailwindcss()]}});
