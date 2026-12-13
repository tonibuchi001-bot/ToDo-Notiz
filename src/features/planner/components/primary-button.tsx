import { Text, View } from 'react-native';

import { Pressable } from '@/components/pressable';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Secondary style: paper field instead of honey. */
  tone?: 'honey' | 'quiet' | 'danger';
};

/** The sheet's main action — the honey block from the design's add control. */
export function PrimaryButton({ label, onPress, disabled, tone = 'honey' }: PrimaryButtonProps) {
  const surface =
    tone === 'honey' ? 'bg-honey-deep' : tone === 'danger' ? 'bg-field-background' : 'bg-field-background';
  const ink =
    tone === 'honey' ? 'text-accent-foreground' : tone === 'danger' ? 'text-danger' : 'text-foreground';

  return (
    <Pressable
      accessibilityRole="button"
      isDisabled={disabled}
      onPress={onPress}
      className={`h-12 items-center justify-center rounded-xl ${surface} ${disabled ? 'opacity-40' : ''}`}>
      <View className="flex-row items-center gap-2">
        <Text className={`font-sans-semibold text-sm ${ink}`}>{label}</Text>
      </View>
    </Pressable>
  );
}
