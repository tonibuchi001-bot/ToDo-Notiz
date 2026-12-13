import { View } from 'react-native';

import { Text } from '@/components/app-text';
import { cn } from '@/lib/cn';

import { dayNumber, monthShort, weekdayShort } from '../utils/dates';

type DateBlockProps = {
  day: string;
  /** "sage" on the warm appointment card, "plain" stands on its own. */
  tone?: 'sage' | 'plain';
};

/** The small weekday / big day / month block that leads an appointment row. */
export function DateBlock({ day, tone = 'sage' }: DateBlockProps) {
  return (
    <View
      className={cn(
        'w-14 items-center justify-center rounded-xl py-2',
        tone === 'sage' ? 'bg-sage-soft/35' : 'bg-field-background',
      )}>
      <Text className="text-xs text-muted">{weekdayShort(day)}</Text>
      <Text className="font-sans-semibold text-2xl leading-7 text-foreground">{dayNumber(day)}</Text>
      <Text className="text-xs text-muted">{monthShort(day)}</Text>
    </View>
  );
}
