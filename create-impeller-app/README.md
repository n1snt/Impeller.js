# create-impeller-app

Create a new Impeller framework project with router, local state, and global state examples.

## Usage

```bash
npx create-impeller-app my-app
```

This will:
1. Create a new directory called `my-app`
2. Set up a complete Impeller project with:
   - Router setup with example pages
   - Local state management example (Counter component)
   - Global state management example (GlobalCounter component)
   - TypeScript configuration
   - Vite build setup
3. Prompt you to install dependencies
4. Optionally initialize a git repository

## What Gets Created

The generated project includes:

- **Router**: Client-side routing with route parameters and query strings
- **Local State**: Example using `LocalState` for component-level state
- **Global State**: Example using `Store` for shared application state
- **TypeScript**: Full TypeScript support with proper configuration
- **Vite**: Fast development server and production builds

## Project Structure

```
my-app/
├── src/
│   ├── components/          # React components
│   │   ├── Counter.tsx      # Component with local state
│   │   ├── GlobalCounter.tsx # Component using global store
│   │   ├── StaticComponent.tsx
│   │   └── index.ts
│   ├── pages/               # Page components for routing
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Counters.tsx
│   │   ├── User.tsx
│   │   ├── NotFound.tsx
│   │   └── index.ts
│   ├── stores/              # Global state stores
│   │   ├── appStore.ts      # Application store (global state)
│   │   └── counterStore.ts  # Counter store (local state example)
│   ├── App.tsx              # Root App component
│   └── main.tsx             # Application entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Development

After creating your project:

```bash
cd my-app
npm install  # if you skipped installation
npm run dev  # start development server
```

## Building

```bash
npm run build    # build for production
npm run preview  # preview production build
```

## Learn More

- [Impeller Framework](https://github.com/your-org/impeller)
