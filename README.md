
# React Performance Demo (Memoization & Profiling)

This project showcases **React performance optimization** patterns: `useMemo`, `useCallback`, `React.memo`, and the **React Profiler**.

## Features
- Expensive computation (Nth prime) wrapped with **useMemo**
- Large list rendering with memoized rows (**React.memo**) and memoized map
- Debounced search input to reduce re-renders
- Inline **Profiler** callbacks logging commit durations to the console

## Getting Started
```bash
npm i
npm run dev
```

Open http://localhost:5173 and try:
- Increase `N` to stress the CPU; typing in the search box remains responsive because of memoization.
- Type in search; only affected components re-render.

## Notes
- Use a **production build** for more realistic perf numbers: `npm run build && npm run preview`.
- The prime calculation is intentionally naive to simulate heavy work.
