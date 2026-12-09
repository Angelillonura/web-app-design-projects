# SYSTEM ARCHITECTURE & DATA FLOW SCHEMA (SCROLL SPECIFICATION)

```
========================================================================================
                                SCROLL ARCHITECTURE MAP
========================================================================================

 [ CLIENT / USER BROWSER ]
           │
           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  NEXT.JS APP ROUTER ENGINE (React 19 / TypeScript)                                 │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │  [Page Routes]                                                                     │
 │   ├── /                  ─> Home Landing, Agency Hero, Service Highlights          │
 │   ├── /catalog           ─> Interactive Service Catalog & Filter Grid              │
 │   ├── /quote             ─> Calculator Form & Dynamic Quote Engine                 │
 │   └── /admin             ─> Auth Portal & Submission Management                    │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  STATE MANAGEMENT & PRICING ENGINE (`src/lib/calculator.ts`)                       │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   Input Parameters: Service Tiers, Scope Multiplier, Delivery Speed, Add-ons       │
 │   Output Formula:   Base Cost * Tier Multiplier + Addons * Tax Rate                 │
 └─────────────────────────┬──────────────────────────────────────────────────────────┘
                           │
                           ▼
 ┌────────────────────────────────────────────────────────────────────────────────────┐
 │  SUPABASE BACKEND & DATABASE LAYER (`supabase_schema.sql`)                         │
 ├────────────────────────────────────────────────────────────────────────────────────┤
 │   Tables: `services`, `quotes`, `inquiries`, `admin_users`                         │
 │   Security: Row Level Security (RLS) Policies & Auth Token Validation              │
 └────────────────────────────────────────────────────────────────────────────────────┘
========================================================================================
```

## Component Scroll Stack
1. `Header.tsx` / `Footer.tsx` -> Global shell navigation & brand anchor.
2. `LogoBubbles.tsx` -> Canvas/SVG interactive logo particle renderer.
3. `calculator.ts` -> Pure functional price computation pipeline.
4. `supabase.ts` / `db.ts` -> Client/Server data connection interfaces.
5. `RegisterSW.tsx` -> Progressive Web App offline worker mounting.
