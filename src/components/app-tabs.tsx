import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useThemeColor } from 'heroui-native';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

/**
 * The app's three sections. The bar is the native liquid-glass tab bar, tinted with the
 * app's honey accent; the icons are the ones the design pictures use (check circle, note
 * sheet, calendar).
 */
export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];
  const accent = useThemeColor('accent');

  return (
    <NativeTabs backgroundColor={colors.background} tintColor={accent}>
      <NativeTabs.Trigger name="index" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Heute</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="checkmark.circle.fill" md="check_circle" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="notizen" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Notizen</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="doc.text.fill" md="description" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="termine" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Termine</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
