import type { ReactNode } from 'react';
import { Modal, Pressable as RNPressable, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { Text } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { Pressable } from '@/components/pressable';

import { usePlannerColors } from '../hooks/use-planner-colors';

type SheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** The primary action row at the bottom (save/delete). */
  footer: ReactNode;
};

/**
 * The add/edit panel. It rises from the bottom over a dimmed page, the way the design's
 * warm paper look expects: a cream sheet with the app's serif heading, a close control in
 * the corner, and the form scrolled above the primary action.
 */
export function Sheet({ visible, title, onClose, children, footer }: SheetProps) {
  const colors = usePlannerColors();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior="padding" className="flex-1 justify-end">
        <RNPressable
          accessibilityLabel="Schließen"
          className="absolute inset-0 bg-backdrop"
          onPress={onClose}
        />
        <View className="rounded-t-3xl bg-overlay px-5 pt-4 pb-safe-offset-4 gap-5">
          <View className="flex-row items-center justify-between">
            <Text className="font-sans-semibold text-xl text-foreground">{title}</Text>
            <Pressable accessibilityLabel="Schließen" onPress={onClose} className="p-1">
              <Icon sf="xmark" ion="close" size={18} color={colors.muted} />
            </Pressable>
          </View>
          {children}
          {footer}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
