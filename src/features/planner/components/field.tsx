import { TextInput, View, type TextInputProps } from 'react-native';

import { Text } from '@/components/app-text';
import { cn } from '@/lib/cn';

type FieldProps = TextInputProps & {
  label: string;
  /** Multi-line input for a note's body. */
  multiline?: boolean;
};

/** A labelled input in the sheet's cream language: soft paper field, serif text. */
export function Field({ label, className, multiline, ...rest }: FieldProps) {
  return (
    <View className="gap-1.5">
      <Text className="text-xs text-muted">{label}</Text>
      <TextInput
        className={cn(
          'rounded-xl bg-field-background px-3.5 font-sans text-sm text-foreground',
          multiline ? 'min-h-28 py-3' : 'h-11 leading-none',
          className,
        )}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        placeholderTextColorClassName="accent-field-placeholder"
        selectionColorClassName="accent-honey-deep"
        cursorColorClassName="accent-honey-deep"
        {...rest}
      />
    </View>
  );
}
