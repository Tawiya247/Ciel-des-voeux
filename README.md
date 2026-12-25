# Un ciel de vœux

Une carte de vœux interactive à explorer librement : cinq étoiles ouvrent chacune un message, sur un ciel d’hiver animé. Le Père Noël traverse le ciel et des clochettes accompagnent les interactions lorsque le son est activé.

## Stack

- Astro + TypeScript pour le site statique
- React + Motion pour les étoiles et les transitions
- SVG/CSS pour le décor, Canvas pour la neige
- Effets de clochettes CC0 conservés dans `public/sounds/`
- Vitest + Testing Library pour les tests d’interaction

## Démarrer

```sh
npm install
npm run dev
```

Ouvre ensuite http://localhost:4321.

## Vérifier et construire

```sh
npm test
npm run build
npm run preview
```

La version prête à publier est générée dans `dist/`.
