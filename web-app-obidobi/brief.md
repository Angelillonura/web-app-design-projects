# Web Application: ObiDobi Agency Platform & Quote Engine Brief

## Work description
Develop a full-stack Progressive Web Application (PWA) for creative agency service cataloging, interactive project cost estimation, automated client quote generation, and administrative workflow management. Build a modern React/Next.js application (`src/app/`, `src/components/`, `src/lib/`) backed by Supabase PostgreSQL databases (`supabase_schema.sql`), featuring responsive component architecture, Tailwind CSS styling, dynamic pricing engines, and secure API endpoints.

### Requirements
- **Framework & Stack:** Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS.
- **Backend & Persistence:** Supabase PostgreSQL database integration (`src/lib/supabase.ts`, `src/utils/supabase/`) with schema migrations (`supabase_schema.sql`) for client inquiries, quotes, service catalog, and admin credentials.
- **Client Features:**
  - Dynamic service catalog (`src/app/catalog/`) with interactive project cost calculator (`src/lib/calculator.ts`).
  - Automated quote builder (`src/app/quote/`) with PDF generation triggers.
  - Interactive invitation and demo showcase routes (`src/app/demos/invitation/`).
  - Administrative management portal (`src/app/admin/`) with authentication middleware (`src/middleware.ts`).
- **PWA Integration:** Progressive Web App support with service worker registration (`public/sw.js`, `src/components/RegisterSW.tsx`) and manifest configuration (`public/manifest.json`).

## Provided material
- `inputs/Product_Owner_User_Stories_and_Specs.pdf`: Formal Product Owner requirement specification PDF containing Agile user stories, sprint roadmap, release dates, and Definition of Done.
- `inputs/client_request.txt`: Client requirements brief specifying functional expectations, dynamic pricing engine needs, and agency portal goals.
- `inputs/architecture_scroll_schema.md`: Complete SCROLL architecture schema document defining data flows, React component tree, and database schema mappings.
- `public/logo.png`: Generic transparent brand logo asset.
- `supabase_schema.sql`: Database schema definition containing PostgreSQL table structures, foreign keys, and RLS policies.

## Deliverables
- `src/`: Complete TypeScript / React application source code (App Router pages, components, client utility libraries, middleware).
- `public/`: Static web assets, PWA manifest, service worker scripts, and transparent generic PNG icon assets.
- `inputs/Product_Owner_User_Stories_and_Specs.pdf`: Product Owner backlog and sprint specification PDF document.
- `inputs/client_request.txt`: Client request document detailing project functional specifications.
- `inputs/architecture_scroll_schema.md`: SCROLL architecture map and system component data-flow diagram.
- `supabase_schema.sql`: Full SQL database schema script for database deployment.
- `package.json` & `tsconfig.json`: Project dependencies, script definitions, and TypeScript configuration.
- `brief.md`: Technical project brief and system architecture documentation.

## Original Author Questions
1. **What did the client request?**
   The client requested a modern, responsive web agency platform featuring an automated service pricing calculator, client quote request pipeline, service catalog, PWA offline capability, and admin portal for managing incoming client leads.
2. **What are all the reasons this is a great deliverable?**
   This deliverable represents a production-grade Next.js enterprise web app codebase with full TypeScript coverage, Supabase PostgreSQL database integration, server and client component separation, custom pricing algorithm implementation, Product Owner specification PDFs, SCROLL architecture diagrams, PWA support, and comprehensive documentation.

## Project Timeline
More than 14 days
