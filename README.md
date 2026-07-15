# StickyFlow Studio (MERN + GraphQL Sticky Notes Application)

StickyFlow Studio is a state-of-the-art, dynamic, and visually stunning Sticky Notes web application built with the **MERN Stack** and **GraphQL**.

## Features
- **GraphQL API (`@apollo/server` v4 + Express + Mongoose)**: Full CRUD queries and mutations, real-time analytics aggregations (`getNoteStats`), and optimistic cache updates.
- **Zero-Config Database Fallback**: Automatically spins up an in-memory MongoDB daemon (`mongodb-memory-server`) seeded with sample notes if no cloud `MONGODB_URI` is provided in `.env`!
- **Rich Aesthetic Design & Themes**: 6 HSL glassmorphic color themes (*Sunset Glow*, *Cyber Neon*, *Mint Glass*, *Lavender Haze*, *Midnight Obsidian*, *Amber Gold*).
- **Dual View Modes**: Switch between a structured **Masonry Grid View** and a free-form draggable **Corkboard Canvas View**.
- **Live GraphQL Analytics**: Built-in statistics modal analyzing total notes, pinned breakdown, and category distribution.
- **Search & Category Filtering**: Instant client + server filtering across title, content, tags, and categories.

## Quick Start

1. **Install root dependencies**:
   ```bash
   npm install
   ```
2. **Install server & client dependencies**:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. **Run both Backend (Port 5001) & Frontend (Port 5180) concurrently**:
   ```bash
   npm run dev
   ```

Visit `http://localhost:5180` to experience StickyFlow Studio!
GraphQL Playground is accessible at `http://localhost:5001/graphql`.
