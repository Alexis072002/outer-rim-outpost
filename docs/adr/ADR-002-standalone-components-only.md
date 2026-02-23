# ADR-002: Standalone Components Only

- Date: 2026-02-23
- Status: Accepted

## Context

Angular 17 privilegie les composants standalone, avec imports explicites et lazy loading direct.

## Decision

Utiliser uniquement des composants standalone pour `features/` et `shared/`.

## Consequences

- Moins de modules et meilleure lisibilite des dependances.
- `Core` reste organise autour des services singleton injectables.
