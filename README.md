# UI Kit Worktrees

This repository now contains a reusable UI-kit scaffold plus ten isolated git worktrees. Each worktree boots into a different implementation-ready kit and keeps the same reusable component architecture.

## Main Workspace

- Branch: `codex/ui-kit-base`
- Purpose: shared scaffold, preset registry, and comparison manifest
- Default preview: `smart-city-neon-mesh`

## How To Run

From any worktree:

```bash
npm run dev -- --port <port>
```

Suggested ports are listed below so you can compare kits side by side.

## Kit Catalog

| Kit | Topic | Style | Branch | Worktree | Port |
| --- | --- | --- | --- | --- | --- |
| Neon Mesh | Smart City Citizen Platform | Futuristic | `codex/smart-city-neon-mesh` | `.worktrees/smart-city-neon-mesh` | `4100` |
| Civic Calm | Smart City Citizen Platform | Minimalistic | `codex/smart-city-civic-calm` | `.worktrees/smart-city-civic-calm` | `4101` |
| Atlas One | Smart City Citizen Platform | Elegant | `codex/smart-city-atlas-one` | `.worktrees/smart-city-atlas-one` | `4102` |
| City Bloom | Smart City Citizen Platform | Playful | `codex/smart-city-city-bloom` | `.worktrees/smart-city-city-bloom` | `4103` |
| Pulse District | Smart City Citizen Platform | Modern | `codex/smart-city-pulse-district` | `.worktrees/smart-city-pulse-district` | `4104` |
| Climate Orbit | Climate Intelligence Platform | Orbital eco-tech | `codex/free-climate-orbit` | `.worktrees/free-climate-orbit` | `4105` |
| Mobility Studio | Urban Mobility Platform | Editorial mobility | `codex/free-mobility-studio` | `.worktrees/free-mobility-studio` | `4106` |
| Grid Forge | Energy Orchestration Platform | Industrial premium | `codex/free-grid-forge` | `.worktrees/free-grid-forge` | `4107` |
| Care Mesh | Digital Health Coordination | Humane clinical | `codex/free-care-mesh` | `.worktrees/free-care-mesh` | `4108` |
| Campus Wave | Smart Education Platform | Contemporary campus | `codex/free-campus-wave` | `.worktrees/free-campus-wave` | `4109` |

## Shared Structure

Every kit includes a showcase page with these reusable sections:

- Foundations
- Actions
- Forms
- Navigation
- Feedback
- Data display
- Composition examples

The source-of-truth preset registry lives in `lib/kit-presets.ts`, and the worktree comparison list lives in `lib/kit-manifest.ts`.
