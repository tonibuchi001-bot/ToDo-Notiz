import { View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Pressable } from '@/components/pressable';
import { cn } from '@/lib/cn';

import { usePlannerColors } from '../hooks/use-planner-colors';
import { addDays, dayNumber, monthName, parseDay, weekdayShort } from '../utils/dates';

type WeekStripProps = {
  /** Monday of the week being shown. */
  weekStart: string;
  selected: string;
  /** How many appointments each day of the strip holds, by day key (0 = no dot). */
  counts: Record<string, number>;
  onSelect: (day: string) => void;
  onShift: (weeks: number) => void;
};

/**
 * The month card from the design: the month's name and year, the two arrows that page a
 * week at a time, and one week of days with a dot under every day that has an appointment.
 * Picking a day shows that day's appointments below it.
 */
export function WeekStrip({ weekStart, selected, counts, onSelect, onShift }: WeekStripProps) {
  const colors = usePlannerColors();
  const first = parseDay(weekStart);
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <Card className="gap-3">
      <View className="flex-row items-center justify-between">
        <Text className="font-sans-semibold text-[19px] text-foreground">
          {monthName(first.getMonth())} {first.getFullYear()}
        </Text>
        <View className="flex-row gap-1">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Vorige Woche"
            hitSlop={8}
            onPress={() => onShift(-1)}
            className="size-8 items-center justify-center rounded-full">
            <Text className="text-[20px] leading-6 text-muted">‹</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Nächste Woche"
            hitSlop={8}
            onPress={() => onShift(1)}
            className="size-8 items-center justify-center rounded-full">
            <Text className="text-[20px] leading-6 text-muted">›</Text>
          </Pressable>
        </View>
      </View>

      <View className="flex-row">
        {days.map((day) => {
          const active = day === selected;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityLabel={`${weekdayShort(day)}, ${dayNumber(day)}.`}
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(day)}
              className="flex-1 items-center gap-1.5 py-1">
              <Text className="text-xs text-muted">{weekdayShort(day)}</Text>
              <View
                className={cn(
                  'size-9 items-center justify-center rounded-full',
                  active ? 'bg-accent' : 'bg-transparent',
                )}>
                <Text
                  className={cn(
                    'text-[17px]',
                    active ? 'font-sans-semibold text-accent-foreground' : 'text-foreground',
                  )}>
                  {dayNumber(day)}
                </Text>
              </View>
              <View
                className={cn('size-1.5 rounded-full', counts[day] ? 'bg-sage-soft' : 'bg-transparent')}
              />
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}
