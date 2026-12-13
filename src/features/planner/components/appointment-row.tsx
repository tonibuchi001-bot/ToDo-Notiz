import { View } from 'react-native';

import { Text } from '@/components/app-text';
import { Disclosure } from '@/components/disclosure';
import { Icon, type IonName, type SFName } from '@/components/icon';
import { Pressable } from '@/components/pressable';
import { cn } from '@/lib/cn';

import { usePlannerColors } from '../hooks/use-planner-colors';
import type { Appointment, AppointmentKind } from '../types';

type AppointmentRowProps = {
  appointment: Appointment;
  onPress: () => void;
};

const KIND: Record<
  AppointmentKind,
  { sf: SFName; ion: IonName; tile: string }
> = {
  meeting: { sf: 'person.2.fill', ion: 'people', tile: 'bg-sage-soft' },
  shopping: { sf: 'cart.fill', ion: 'cart', tile: 'bg-accent' },
  travel: { sf: 'briefcase.fill', ion: 'briefcase', tile: 'bg-note' },
  document: { sf: 'doc.text.fill', ion: 'document-text', tile: 'bg-sage-soft' },
};

/** One appointment: what kind it is, its name, when and where. Sits in a <Card list>, which
 *  supplies the card's padding and the hairline between rows. */
export function AppointmentRow({ appointment, onPress }: AppointmentRowProps) {
  const colors = usePlannerColors();
  const kind = KIND[appointment.kind];
  const ink = appointment.kind === 'shopping' ? colors.accentForeground : colors.surface;
  const when = appointment.time
    ? `${appointment.time}${appointment.endTime ? ` – ${appointment.endTime}` : ''}`
    : 'Ganztägig';
  const meta = appointment.place ? `${when} · ${appointment.place}` : when;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${appointment.title}, ${meta}`}
      onPress={onPress}
      className="flex-row items-center gap-3 py-3">
      <View className={cn('size-11 items-center justify-center rounded-xl', kind.tile)}>
        <Icon sf={kind.sf} ion={kind.ion} size={20} color={ink} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-[17px] leading-6 text-foreground" numberOfLines={1}>
          {appointment.title}
        </Text>
        <Text className="text-sm text-muted" numberOfLines={1}>
          {meta}
        </Text>
      </View>
      <Disclosure />
    </Pressable>
  );
}
