# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application bootstrapped with `create-next-app`. It uses modern React 19, TypeScript, and Tailwind CSS v4.

## Commands

### Development
- `npm run dev` - Start development server with Turbopack at http://localhost:3000
- `npm run build` - Build for production with Turbopack
- `npm start` - Run production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Next.js 15.5.4** with App Router
- **React 19.1.0**
- **TypeScript 5** with strict mode enabled
- **Tailwind CSS v4** with PostCSS
- **Turbopack** (enabled for both dev and build)
- **ESLint 9** with flat config format

## Project Structure

```
app/
├── layout.tsx       # Root layout with Geist fonts
├── page.tsx         # Homepage component
├── globals.css      # Global Tailwind styles
└── favicon.ico      # Site icon

public/              # Static assets (SVGs, images)
```

## TypeScript Configuration

- Path alias: `@/*` maps to root directory
- Target: ES2017
- Strict mode enabled
- Module resolution: bundler

## Font Setup

The project uses Geist Sans and Geist Mono fonts from `next/font/google`, configured in `app/layout.tsx` with CSS variables:
- `--font-geist-sans`
- `--font-geist-mono`

## App Router Conventions

- All components in `app/` are Server Components by default
- Add `'use client'` directive only when client-side interactivity is needed
- Use `app/layout.tsx` for shared layouts
- Pages auto-update during development
