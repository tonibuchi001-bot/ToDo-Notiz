import { Text } from '@/components/app-text';

/**
 * The thin disclosure mark the design uses at the end of rows that open something.
 * Drawn as a glyph rather than an icon so it stays the same hairline weight as the
 * reference at every size.
 */
export function Disclosure() {
  return (
    <Text className="text-[20px] leading-6 text-muted" allowFontScaling={false}>
      ›
    </Text>
  );
}
