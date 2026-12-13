import { View } from 'react-native';

import { Text } from '@/components/app-text';
import { Disclosure } from '@/components/disclosure';
import { Icon, type IonName, type SFName } from '@/components/icon';
import { Pressable } from '@/components/pressable';

import { usePlannerColors } from '../hooks/use-planner-colors';

type CardHeaderProps = {
  title: string;
  /** How many things the card holds, shown right-aligned before the disclosure. */
  count: number;
  sf: SFName;
  ion: IonName;
  tone: 'honey' | 'sage' | 'note';
  onPress?: () => void;
};

const TONES = {
  honey: 'bg-accent',
  sage: 'bg-sage-soft',
  note: 'bg-note',
} as const;

/** The heading of a card on the Heute screen: symbol tile, name, count, disclosure. */
export function CardHeader({ title, count, sf, ion, tone, onPress }: CardHeaderProps) {
  const colors = usePlannerColors();
  const ink = tone === 'honey' ? colors.accentForeground : colors.surface;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${count}`}
      onPress={onPress}
      className="flex-row items-center gap-3 py-1">
      <View className={`size-6 items-center justify-center rounded-md ${TONES[tone]}`}>
        <Icon sf={sf} ion={ion} size={14} color={ink} />
      </View>
      <Text className="flex-1 font-sans-semibold text-base text-foreground">{title}</Text>
      <Text className="text-sm text-muted">{count}</Text>
      <Disclosure />
    </Pressable>
  );
}
