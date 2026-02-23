# ADR-001: BehaviorSubject over NgRx

- Date: 2026-02-23
- Status: Accepted

## Context

Le projet a besoin d'un etat global reactif mais avec une charge de boilerplate faible pour un solo dev.

## Decision

Utiliser `BehaviorSubject` + reducer custom (Redux-like) au lieu de NgRx.

## Consequences

- Complexite initiale reduite.
- Transition vers NgRx possible plus tard si la taille du projet l'exige.
