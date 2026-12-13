import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Presets } from 'react-native-pulsar';

import { Text } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { timing } from '@/lib/motion';

import type { Task } from '../types';
import { relativeDay } from '../utils/dates';
import { CheckCircle } from './check-circle';
import { usePlannerColors } from '../hooks/use-planner-colors';

type TaskRowProps = {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
};

/**
 * One task: the tick on the left, the title and its "Heute · Büro" line, and a small
 * handle on the right that opens the editor. Ticking does three things at once — the ring
 * fills, a success haptic fires, and the title fades to a struck-through muted line.
 */
export function TaskRow({ task, onToggle, onEdit }: TaskRowProps) {
  const colors = usePlannerColors();
  const strike = useSharedValue(task.done ? 1 : 0);

  useEffect(() => {
    strike.set(withTiming(task.done ? 1 : 0, timing.enter));
  }, [task.done, strike]);

  const textStyle = useAnimatedStyle(() => ({
    opacity: 1 - 0.45 * strike.get(),
  }));

  const handleToggle = () => {
    if (!task.done) Presets.System.notificationSuccess();
    else Presets.System.selection();
    onToggle();
  };

  return (
    <View className="flex-row items-start gap-3 py-3">
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        hitSlop={10}
        onPress={handleToggle}
        className="pt-0.5">
        <CheckCircle
          done={task.done}
          doneColor={colors.success}
          idleColor={colors.ring}
          idleFill={colors.surface}
          markColor={colors.surface}
        />
      </Pressable>

      <Pressable className="flex-1 gap-0.5" onPress={onToggle} onLongPress={onEdit}>
        <Animated.View style={textStyle}>
          <Text
            className={
              task.done
                ? 'text-sm line-through text-muted'
                : 'text-sm text-foreground'
            }
            numberOfLines={2}>
            {task.title}
          </Text>
          <Text className="text-xs text-muted">
            {[relativeDay(task.day), task.place].filter(Boolean).join(' · ')}
          </Text>
        </Animated.View>
      </Pressable>

      <Pressable
        accessibilityLabel="Aufgabe bearbeiten"
        hitSlop={10}
        onPress={onEdit}
        className="pt-1">
        <Icon sf="line.3.horizontal" ion="reorder-three-outline" size={20} color={colors.muted} />
      </Pressable>
    </View>
  );
}
