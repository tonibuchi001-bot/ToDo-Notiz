import { TextInput, View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Pressable, pressHaptic } from '@/components/pressable';
import { cn } from '@/lib/cn';

import { usePlannerColors } from '../hooks/use-planner-colors';

type QuickNoteProps = {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
  canSave: boolean;
};

/**
 * The one-line note field: type a thought, tap the honey arrow, it is saved — no sheet,
 * no title field, nothing in the way of a thought that is about to leave.
 */
export function QuickNote({ value, onChangeText, onSubmit, canSave }: QuickNoteProps) {
  const colors = usePlannerColors();

  return (
    <Card>
      <View className="flex-row items-center gap-2.5">
        <Icon sf="note.text" ion="document-text-outline" size={19} color={colors.muted} />
        <Text className="font-sans-semibold text-[17px] text-foreground">Schnelle Notiz</Text>
      </View>

      <View className="flex-row items-center gap-2">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          placeholder="Etwas notieren …"
          returnKeyType="done"
          className="h-11 flex-1 rounded-xl bg-field-background px-3.5 font-sans text-sm leading-none text-foreground"
          placeholderTextColorClassName="accent-field-placeholder"
          selectionColorClassName="accent-honey-deep"
          cursorColorClassName="accent-honey-deep"
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notiz speichern"
          isDisabled={!canSave}
          onPress={() => {
            pressHaptic();
            onSubmit();
          }}
          className={cn(
            'size-11 items-center justify-center rounded-xl bg-accent',
            canSave ? '' : 'opacity-40',
          )}>
          <Icon sf="arrow.right" ion="arrow-forward" size={18} color={colors.accentForeground} />
        </Pressable>
      </View>
    </Card>
  );
}
