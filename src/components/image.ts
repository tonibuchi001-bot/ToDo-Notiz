import { Image as ExpoImage } from 'expo-image';
import { withUniwind } from 'uniwind';

/** expo-image with Uniwind className support (its own Image drops className). */
export const Image = withUniwind(ExpoImage);
