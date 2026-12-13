/**
 * The app's typeface. Lora is bundled in assets/fonts and loaded once at the root,
 * so every screen, sheet and input uses the same serif voice as the design pictures.
 */
export const FontFamilies = {
  regular: 'Lora-Regular',
  medium: 'Lora-Medium',
  semibold: 'Lora-SemiBold',
  italic: 'Lora-Italic',
} as const;

export type FontWeightKey = keyof typeof FontFamilies;
