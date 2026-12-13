import { ScrollView, Text, View } from 'react-native';

import { Pressable } from '@/components/pressable';
import { cn } from '@/lib/cn';

export type ChipOption = {
  value: string;
  label: string;
  /** Small second line, e.g. the day number under the weekday. */
  hint?: string;
};

type ChipRowProps = {
  options: ChipOption[];
  value: string;
  onChange: (value: string) => void;
  /** Scroll horizontally (a week of days) instead of wrapping. */
  scroll?: boolean;
};

/** The pick-one row used for days and times in the sheets. */
export function ChipRow({ options, value, onChange, scroll }: ChipRowProps) {
  const chips = options.map((option) => {
    const active = option.value === value;
    return (
      <Pressable
        key={option.value}
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        onPress={() => onChange(option.value)}
        className={cn(
          'items-center justify-center gap-0.5 rounded-xl px-3 py-2',
          active ? 'bg-accent' : 'bg-field-background',
        )}>
        <Text className={cn('text-sm', active ? 'text-accent-foreground' : 'text-foreground')}>
          {option.label}
        </Text>
        {option.hint ? (
          <Text className={cn('text-xs', active ? 'text-accent-foreground' : 'text-muted')}>
            {option.hint}
          </Text>
        ) : null}
      </Pressable>
    );
  });

  if (scroll) {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
        {chips}
      </ScrollView>
    );
  }
  return <View className="flex-row flex-wrap gap-2">{chips}</View>;
}
