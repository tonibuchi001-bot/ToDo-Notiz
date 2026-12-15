import { ScrollView, View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Image } from '@/components/image';
import { AppointmentRow } from '@/features/planner/components/appointment-row';
import { AppointmentSheet } from '@/features/planner/components/appointment-sheet';
import { ScreenHeader } from '@/features/planner/components/screen-header';
import { WeekStrip } from '@/features/planner/components/week-strip';
import { useAppointmentsScreen } from '@/features/planner/hooks/use-appointments-screen';
import { usePlannerColors } from '@/features/planner/hooks/use-planner-colors';

const DOG = require('../../assets/illustrations/dog-calendar.png');
const SPRIG = require('../../assets/illustrations/sprig.png');

/** Termine — the week at a glance, then the appointments from today on, day by day. */
export default function AppointmentsScreen() {
  const screen = useAppointmentsScreen();
  const colors = usePlannerColors();

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-safe-offset-2 web:pt-20 pb-safe-offset-22 gap-5"
        showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Termine"
          subtitle={`${screen.appointmentCount} anstehende ${
            screen.appointmentCount === 1 ? 'Termin' : 'Termine'
          }`}
          motto="Gute Planung macht den Alltag leichter."
          art={DOG}
          artAspect={1.40}
          addLabel="Neuer Termin"
          onAdd={() => screen.openSheet(null)}
        />

        <WeekStrip
          weekStart={screen.weekStart}
          selected={screen.selected}
          counts={screen.counts}
          onSelect={screen.setSelected}
          onShift={screen.shiftWeek}
        />

        <View className="gap-2">
          <View className="flex-row items-baseline justify-between px-1">
            <Text className="font-sans-semibold text-[19px] text-foreground">Ausgewählter Tag</Text>
            <Text className="text-sm text-muted">{screen.selectedLabel}</Text>
          </View>
          <Card list>
            {screen.selectedDay.map((appointment) => (
              <AppointmentRow
                key={appointment.id}
                appointment={appointment}
                onPress={() => screen.openSheet(appointment)}
              />
            ))}
            {screen.selectedDay.length === 0 ? (
              <Text className="py-3 text-sm text-muted">An diesem Tag ist nichts geplant.</Text>
            ) : null}
          </Card>
        </View>

        {screen.groups.map((group) => (
          <View key={group.day} className="gap-2">
            <View className="flex-row items-baseline justify-between px-1">
              <Text className="font-sans-semibold text-[19px] text-foreground">{group.dayLabel}</Text>
              <Text className="text-sm text-muted">{group.dateLabel}</Text>
            </View>
            <Card list>
              {group.appointments.map((appointment) => (
                <AppointmentRow
                  key={appointment.id}
                  appointment={appointment}
                  onPress={() => screen.openSheet(appointment)}
                />
              ))}
            </Card>
          </View>
        ))}

        {screen.groups.length === 0 ? (
          <Card>
            <Text className="text-sm text-muted">
              Keine anstehenden Termine. Tippe auf das Plus, um den ersten anzulegen.
            </Text>
          </Card>
        ) : null}

        <Card className="bg-mint">
          <View className="flex-row items-center gap-3">
            <Image source={SPRIG} className="w-14" style={{ aspectRatio: 1.08 }} contentFit="contain" />
            <View className="flex-1 gap-1">
              <Text className="font-sans-semibold text-[15px] text-foreground">Du hast alles im Blick.</Text>
              <Text className="text-sm leading-5 text-muted">Weiter so!</Text>
            </View>
            <Icon sf="heart.fill" ion="heart" size={14} color={colors.accent} />
          </View>
        </Card>
      </ScrollView>

      <AppointmentSheet
        open={screen.sheet.open}
        editing={screen.sheet.editing}
        onClose={screen.closeSheet}
      />
    </View>
  );
}
