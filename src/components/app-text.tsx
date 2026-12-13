import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '@/lib/cn';

/**
 * The app's Text. React Native does not inherit fonts, so every piece of copy has to name
 * the typeface itself; this wrapper makes Lora the default and keeps text-foreground as the
 * base color. Pass a text-* color or font-sans-* weight class to override.
 */
export function Text({ className, ...rest }: TextProps) {
  return <RNText className={cn('font-sans text-foreground', className)} {...rest} />;
}
