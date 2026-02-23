# ADR-003: Jest over Karma/Jasmine

- Date: 2026-02-23
- Status: Accepted

## Context

Le projet impose TDD et execution rapide de la suite de tests.

## Decision

Utiliser Jest (`jest-preset-angular`) pour les tests unitaires et integration.

## Consequences

- Feedback plus rapide en local/CI.
- Setup initial plus explicite (config Jest et bootstrap test).
