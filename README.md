# React GitHub Pages App

React application built with Vite and deployed to GitHub Pages through GitHub Actions.

The NPRU Smart Tram page is a frontend demo with sample stops and tram locations. Ride requests are simulated; live GPS and backend services are not connected.

## Development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The workflow builds the app on pushes and pull requests targeting `main`. It deploys the generated `dist` directory when changes are pushed to `main`.

In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. The app will be available at `https://natthasit007.github.io/simple_cicd/`.
