import { View, type ImageSourcePropType } from 'react-native';

import { Text } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { Pressable } from '@/components/pressable';
import { Image } from '@/components/image';

import { usePlannerColors } from '../hooks/use-planner-colors';

type ScreenHeaderProps = {
  title: string;
  subtitle: string;
  /** Two short lines under the subtitle — the screen's little motto. */
  motto: string;
  art: ImageSourcePropType;
  /** width / height of the dog cut-out, so each screen's art keeps its own proportions. */
  artAspect?: number;
  addLabel: string;
  onAdd: () => void;
  /** Opens the backup sheet. Only the Heute screen carries this second corner button. */
  onBackup?: () => void;
};

/**
 * The top of every screen: the page title and its count, the motto, the watercolour dog
 * on the right and the honey add button in the corner. All three screens share this so the
 * masthead lands in the same place wherever you are.
 */
export function ScreenHeader({
  title,
  subtitle,
  motto,
  art,
  artAspect = 1.41,
  addLabel,
  onAdd,
  onBackup,
}: ScreenHeaderProps) {
  const colors = usePlannerColors();

  return (
    <View className="gap-1">
      <View className="flex-row items-start justify-between gap-4">
        <View className="flex-1 gap-1 pt-6">
          <Text className="font-sans-semibold text-[34px] leading-10 text-foreground" numberOfLines={1}>
            {title}
          </Text>
          <Text className="text-sm text-muted" numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          {onBackup ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Sicherung"
              onPress={onBackup}
              className="size-11 items-center justify-center rounded-full bg-honey-soft">
              <Icon sf="archivebox" ion="archive" size={20} color={colors.honeyDeep} />
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={addLabel}
            onPress={onAdd}
            className="size-11 items-center justify-center rounded-full bg-accent">
            <Icon sf="plus" ion="add" size={20} color={colors.accentForeground} />
          </Pressable>
        </View>
      </View>

      <View className="flex-row items-end">
        <View className="flex-1 gap-2 pb-8">
          <Text className="font-sans text-[15px] leading-5 text-foreground">{motto}</Text>
          <Icon sf="heart.fill" ion="heart" size={13} color={colors.accent} />
        </View>
        <Image source={art} className="w-36" style={{ aspectRatio: artAspect }} contentFit="contain" />
      </View>
    </View>
  );
}
