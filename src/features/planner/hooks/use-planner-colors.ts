import { useCSSVariable } from 'uniwind';

/** The design's palette as plain color strings, for the few props that take a real
 *  color instead of a className (SF Symbols, the calendar dots, the check mark). */
export function usePlannerColors() {
  const [
    foreground,
    muted,
    accent,
    accentForeground,
    success,
    note,
    sage,
    honeyDeep,
    honeySoft,
    surfaceSecondary,
    surface,
    ring,
  ] = useCSSVariable([
      '--color-foreground',
      '--color-muted',
      '--color-accent',
      '--color-accent-foreground',
      '--color-success',
      '--color-note',
      '--color-sage-soft',
      '--color-honey-deep',
      '--color-honey-soft',
      '--color-surface-secondary',
      '--color-surface',
      '--color-ring',
    ]) as [string, string, string, string, string, string, string, string, string, string, string, string];

  return {
    foreground,
    muted,
    accent,
    accentForeground,
    success,
    note,
    sage,
    honeyDeep,
    honeySoft,
    surfaceSecondary,
    surface,
    ring,
  };
}
