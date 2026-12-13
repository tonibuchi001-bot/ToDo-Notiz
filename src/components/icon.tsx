import { Ionicons } from '@expo/vector-icons';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Platform } from 'react-native';

type IconProps = {
  /** The SF Symbol used on iOS. */
  sf: SFName;
  /** Ionicons fallback on Android, which has no SF Symbols. */
  ion: IonName;
  size?: number;
  color: string;
};

/** An SF Symbol name, as expo-symbols types it. */
export type SFName = SymbolViewProps['name'];

/** An Ionicons name — the Android side of the same icon. */
export type IonName = keyof typeof Ionicons.glyphMap;

/**
 * One icon, two platforms: the SF Symbol the design pictures use on iOS, an Ionicons
 * equivalent on Android. Everything icon-sized in the app goes through here so a symbol
 * can never be picked out of two different sets on one screen.
 */
export function Icon({ sf, ion, size = 18, color }: IconProps) {
  if (Platform.OS === 'ios') {
    return <SymbolView name={sf} size={size} tintColor={color} type="hierarchical" />;
  }
  return <Ionicons name={ion} size={size} color={color} />;
}
