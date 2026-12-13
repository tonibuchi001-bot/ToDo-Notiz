import { useEffect } from 'react';
import Animated, {
  interpolateColor,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { timing } from '@/lib/motion';

const AnimatedPath = Animated.createAnimatedComponent(Path);

type CheckCircleProps = {
  done: boolean;
  /** Color of the filled tick — the sage token, passed in so this file stays token-free. */
  doneColor: string;
  /** Ring color while the task is still open. */
  idleColor: string;
  /** The color of the card the tick sits on — the fill starts as a hole in it. */
  idleFill: string;
  /** Color the check mark itself is drawn in (the card surface). */
  markColor: string;
  size?: number;
};

const CHECK_PATH = 'M7 12.4 L10.4 15.8 L17 8.6';
const PATH_LENGTH = 22;

/**
 * The app's signature control: the round tick that closes a task. When it is ticked the
 * ring fills sage while the check mark draws itself along its path, with a small settle
 * on the way — the one designed moment in TaskNote, paired with a success haptic by the row.
 */
export function CheckCircle({
  done,
  doneColor,
  idleColor,
  idleFill,
  markColor,
  size = 24,
}: CheckCircleProps) {
  const progress = useSharedValue(done ? 1 : 0);

  useEffect(() => {
    progress.set(withTiming(done ? 1 : 0, done ? timing.enter : timing.exit));
  }, [done, progress]);

  const ringStyle = useAnimatedStyle(() => {
    const p = progress.get();
    return {
      backgroundColor: interpolateColor(p, [0, 0.35, 1], [idleFill, doneColor, doneColor]),
      borderColor: interpolateColor(p, [0, 1], [idleColor, doneColor]),
      transform: [{ scale: 1 - 0.1 * Math.sin(p * Math.PI) }],
    };
  });

  const checkProps = useAnimatedProps(() => ({
    strokeDashoffset: PATH_LENGTH * (1 - progress.get()),
  }));

  return (
    <Animated.View
      className="items-center justify-center rounded-full border-[1.5px]"
      style={[{ width: size, height: size }, ringStyle]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <AnimatedPath
          d={CHECK_PATH}
          stroke={markColor}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={PATH_LENGTH}
          animatedProps={checkProps}
        />
      </Svg>
    </Animated.View>
  );
}
