# Démarrage audio fiable — Plan d’implémentation

> **Pour les agents d’implémentation :** suivre les tâches dans l’ordre et appliquer le cycle TDD.

**Goal :** Jouer le rire du Père Noël au démarrage audio puis rarement pendant la visite, et garder une boucle douce de clochettes en continu.

**Architecture :** Un gestionnaire audio dans `MessageSky` attend le premier clic, toucher ou appui clavier, puis démarre la boucle et le rire. En cas de rejet de lecture, il retente au prochain geste. Après activation, le rire revient à intervalle variable de 90 à 120 secondes; les interactions ordinaires ne le déclenchent pas.

**Tech Stack :** Astro, React, TypeScript, Vitest, Testing Library, éléments HTML Audio.

**Spec :** Choix validés dans la conversation du 24 décembre 2026.

## Contraintes globales
- Audio souhaité actif par défaut, sans bouton d’activation/désactivation.
- Ne pas contourner les politiques autoplay des navigateurs.
- Utiliser des fichiers audio locaux et documenter source/licence.
- Le rire est joué une fois; les clochettes bouclent à faible volume.
- Après le rire initial, le rire revient environ toutes les 1 min 30 à 2 minutes, avec délai variable.
- Aucun nouvel asset visuel sans validation distincte.

## Review Focus
- Autoplay refusé avant interaction : aucune exception non gérée; démarrage au geste suivant.
- Répétition de gestes : ne déclenche pas de rire supplémentaire.
- Temporisation : le rire périodique est rare et son timer est nettoyé au démontage.
- Re-render ou ouverture de carte : ne pas créer de boucles audio concurrentes.
- Montage/démontage du composant : retirer les listeners.

---

### Task 1: Ajouter les ressources audio locales

**Files:**
- Create: `public/sounds/santa-laugh.mp3`
- Create: `public/sounds/sleigh-loop.mp3`
- Modify: `public/sounds/SOURCES.md`

- [ ] Télécharger l’effet « Classic Ho Ho Ho Santa Laugh 05 » et la boucle « Steady Trotting Sleigh Bells » depuis les sources SFXMint validées, en MP3.
- [ ] Documenter les URLs sources, les titres et la licence CC0 1.0 dans `SOURCES.md`.
- [ ] Vérifier que les deux fichiers sont lisibles et présents dans le build public.

### Task 2: Démarrer l’audio de façon sûre après interaction

**Files:**
- Modify: `src/components/MessageSky.tsx`
- Test: `src/components/MessageSky.test.tsx`

- [ ] Ajouter un test vérifiant qu’aucune lecture n’est tentée avant le premier geste, puis que rire et clochettes sont lancés après le geste.
- [ ] Ajouter un test de rejet de `play()` suivi d’une nouvelle tentative au geste suivant.
- [ ] Ajouter un test que les gestes suivants ne relancent pas le rire, que les clochettes bouclent et qu’un rire périodique rare est planifié.
- [ ] Exécuter le fichier de test et vérifier l’échec attendu avant d’implémenter.
- [ ] Remplacer l’état/bouton de son par deux pistes audio référencées; installer des listeners `pointerdown` et `keydown` temporaires, retirer ces listeners après démarrage réussi, et reprendre uniquement les pistes non démarrées après un rejet.
- [ ] Planifier les rires suivants à des intervalles aléatoires de 90 à 120 secondes et nettoyer le timer au démontage.
- [ ] Exécuter les tests ciblés puis toute la suite Vitest.

### Task 3: Vérification de production

**Files:**
- Aucun changement prévu.

- [ ] Lancer `npm run build`.
- [ ] Vérifier que le build contient les deux nouveaux fichiers sous `dist/sounds/`.
- [ ] Signaler les limites navigateur restantes : le son ne peut pas démarrer avant un geste si l’autoplay audible est bloqué.
