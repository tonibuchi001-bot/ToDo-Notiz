import { useFonts } from 'expo-font';

/** Loads the bundled Lora faces. The root layout renders nothing until they are ready. */
export function useAppFonts(): boolean {
  const [loaded] = useFonts({
    'Lora-Regular': require('../../assets/fonts/Lora-Regular.ttf'),
    'Lora-Medium': require('../../assets/fonts/Lora-Medium.ttf'),
    'Lora-SemiBold': require('../../assets/fonts/Lora-SemiBold.ttf'),
    'Lora-Italic': require('../../assets/fonts/Lora-Italic.ttf'),
  });
  return loaded;
}
