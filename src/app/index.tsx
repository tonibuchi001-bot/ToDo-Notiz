import { Link } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Disclosure } from '@/components/disclosure';
import { Icon } from '@/components/icon';
import { Pressable } from '@/components/pressable';
import { AppointmentSheet } from '@/features/planner/components/appointment-sheet';
import { BackupSheet } from '@/features/planner/components/backup-sheet';
import { CardHeader } from '@/features/planner/components/card-header';
import { DateBlock } from '@/features/planner/components/date-block';
import { NoteSheet } from '@/features/planner/components/note-sheet';
import { ScreenHeader } from '@/features/planner/components/screen-header';
import { TaskRow } from '@/features/planner/components/task-row';
import { TaskSheet } from '@/features/planner/components/task-sheet';
import { useBackupSheet } from '@/features/planner/hooks/use-backup-sheet';
import { usePlannerColors } from '@/features/planner/hooks/use-planner-colors';
import { useTodayScreen } from '@/features/planner/hooks/use-today-screen';
import type { TaskOrder } from '@/features/planner/types';
import { relativeDayTime, timestampDayKey } from '@/features/planner/utils/dates';

const DOG = require('../../assets/illustrations/dog-today.png');

const ORDER_LABEL: Record<TaskOrder, string> = {
  open: 'offene zuerst',
  all: 'alle',
  done: 'erledigte zuerst',
};

/** Heute — the day at a glance: what to do, what is next, what was written down. */
export default function TodayScreen() {
  const screen = useTodayScreen();
  const backup = useBackupSheet();
  const colors = usePlannerColors();
  const next = screen.nextAppointments[0];

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-22 gap-4"
        showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Heute"
          subtitle={`${screen.totalCount} ${plural(screen.totalCount, 'Aufgabe', 'Aufgaben')} · ${
            screen.appointmentCount
          } ${plural(screen.appointmentCount, 'Termin', 'Termine')} · ${screen.noteCount} ${plural(
            screen.noteCount,
            'Notiz',
            'Notizen',
          )}`}
          motto="Kleine Schritte bringen dich weit."
          art={DOG}
          addLabel="Neue Aufgabe"
          onAdd={() => screen.openTaskSheet(null)}
          onBackup={backup.openSheet}
        />

        <Card>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Aufgaben, ${screen.openCount} offen, sortiert: ${ORDER_LABEL[screen.order]}`}
            onPress={() => screen.setOrder(screen.order === 'open' ? 'all' : 'open')}
            className="flex-row items-center gap-3">
            <View className="size-9 items-center justify-center rounded-lg bg-accent">
              <Icon sf="checkmark.square.fill" ion="checkbox" size={19} color={colors.accentForeground} />
            </View>
            <Text className="flex-1 font-sans-semibold text-[19px] text-foreground">Aufgaben</Text>
            <Text className="font-sans-italic text-xs text-muted">{ORDER_LABEL[screen.order]}</Text>
            <Text className="text-[17px] text-muted">{screen.openCount}</Text>
            <Disclosure />
          </Pressable>

          <View>
            {screen.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={() => screen.toggleTask(task.id)}
                onEdit={() => screen.openTaskSheet(task)}
              />
            ))}
            {screen.tasks.length === 0 ? (
              <Text className="py-4 text-sm text-muted">
                Noch nichts geplant. Tippe auf das Plus, um die erste Aufgabe anzulegen.
              </Text>
            ) : null}
          </View>
        </Card>

        <Card>
          <CardHeader
            title="Nächste Termine"
            count={screen.appointmentCount}
            sf="calendar"
            ion="calendar-outline"
            tone="sage"
          />
          {next ? (
            <Pressable onPress={() => screen.openApptSheet(next)} className="rounded-2xl bg-mint p-3">
              <View className="flex-row items-center gap-3">
                <DateBlock day={next.day} tone="plain" />
                <View className="flex-1 gap-0.5">
                  <Text className="text-[17px] leading-6 text-foreground" numberOfLines={1}>
                    {next.title}
                  </Text>
                  <Text className="text-sm text-muted" numberOfLines={1}>
                    {next.time ? `${next.time} – ${next.endTime ?? next.time}` : 'Ganztägig'}
                    {next.place ? ` · ${next.place}` : ''}
                  </Text>
                </View>
              </View>
            </Pressable>
          ) : (
            <Text className="text-sm text-muted">Keine Termine in der nächsten Zeit.</Text>
          )}
        </Card>

        <Card>
          <View className="flex-row items-center gap-3">
            <View className="size-9 items-center justify-center rounded-lg bg-note">
              <Icon sf="doc.text.fill" ion="document-text" size={18} color={colors.surface} />
            </View>
            <Text className="flex-1 font-sans-semibold text-[19px] text-foreground">Notizen</Text>
            <Link href="/notizen" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Alle Notizen"
                className="flex-row items-center gap-1">
                <Text className="text-[17px] text-muted">{screen.noteCount}</Text>
                <Disclosure />
              </Pressable>
            </Link>
          </View>

          {screen.recentNotes.map((note) => (
            <Pressable
              key={note.id}
              onPress={() => screen.openNoteSheet(note)}
              className="flex-row items-center gap-3">
              <Icon sf="doc.text" ion="document-text-outline" size={20} color={colors.muted} />
              <View className="flex-1 gap-0.5">
                <Text className="text-[17px] leading-6 text-foreground" numberOfLines={1}>
                  {note.title}
                </Text>
                <Text className="text-sm text-muted">
                  {relativeDayTime(timestampDayKey(note.updatedAt), note.updatedAt)}
                </Text>
              </View>
              <Disclosure />
            </Pressable>
          ))}
        </Card>
      </ScrollView>

      <TaskSheet editing={screen.taskSheet.editing} open={screen.taskSheet.open} onClose={screen.closeTaskSheet} />
      <AppointmentSheet
        editing={screen.apptSheet.editing}
        open={screen.apptSheet.open}
        onClose={screen.closeApptSheet}
      />
      <NoteSheet editing={screen.noteSheet.editing} open={screen.noteSheet.open} onClose={screen.closeNoteSheet} />
      <BackupSheet state={backup} />
    </View>
  );
}

function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}
