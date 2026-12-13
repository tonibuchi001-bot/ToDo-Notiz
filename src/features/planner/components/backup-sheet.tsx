import { ActivityIndicator, View } from 'react-native';

import { Text } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { confirmAction } from '@/lib/confirm';

import { useBackupSheet } from '../hooks/use-backup-sheet';
import { usePlannerColors } from '../hooks/use-planner-colors';
import { PrimaryButton } from './primary-button';
import { Sheet } from './sheet';

/** One line of "was ist drin" under the counts — the same shape for export and restore. */
function Counts({ tasks, notes, appointments }: { tasks: number; notes: number; appointments: number }) {
  return (
    <View className="flex-row items-center gap-4">
      <Text className="text-sm text-muted">
        {tasks} {tasks === 1 ? 'Aufgabe' : 'Aufgaben'}
      </Text>
      <Text className="text-sm text-muted">
        {notes} {notes === 1 ? 'Notiz' : 'Notizen'}
      </Text>
      <Text className="text-sm text-muted">
        {appointments} {appointments === 1 ? 'Termin' : 'Termine'}
      </Text>
    </View>
  );
}

type BackupSheetProps = {
  /** Everything the sheet reads and does — owned by the Heute screen so the sheet can be
   *  opened from the header button. */
  state: ReturnType<typeof useBackupSheet>;
};

/** Sicherung: write everything to a file and send it to iCloud Drive or this device, or read
 *  one back and restore it — with the current data copied aside first. */
export function BackupSheet({ state }: BackupSheetProps) {
  const colors = usePlannerColors();
  const { pending, phase, busy } = state;

  const askRestore = () => {
    if (!pending) return;
    const { taskCount, noteCount, appointmentCount, exportedLabel } = pending;
    confirmAction({
      title: 'Sicherung wiederherstellen?',
      message: `Der Stand vom ${exportedLabel} ersetzt alles, was jetzt in TaskNote steht — deine aktuellen ${state.summary}. Eine Sicherheitskopie des jetzigen Standes wird vorher angelegt.`,
      confirmLabel: 'Ersetzen',
      onConfirm: state.restore,
    });
  };

  return (
    <Sheet
      visible={state.open}
      title="Sicherung"
      onClose={state.closeSheet}
      footer={
        pending ? (
          <View className="gap-2">
            <PrimaryButton label="Jetzt ersetzen" onPress={askRestore} disabled={busy} />
            <PrimaryButton label="Doch nicht" tone="quiet" onPress={state.cancelPending} disabled={busy} />
          </View>
        ) : (
          <View className="gap-2">
            <PrimaryButton label="Sicherung erstellen" onPress={state.exportBackup} disabled={busy} />
            <PrimaryButton label="Sicherung laden" tone="quiet" onPress={state.pickBackup} disabled={busy} />
          </View>
        )
      }>
      <View className="gap-3">
        <View className="rounded-2xl bg-field-background p-3.5 gap-2">
          <View className="flex-row items-center gap-2.5">
            <Icon sf="shippingbox.fill" ion="archive" size={18} color={colors.foreground} />
            <Text className="flex-1 font-sans-semibold text-[15px] text-foreground">Aktueller Stand</Text>
          </View>
          <Counts tasks={state.counts.tasks} notes={state.counts.notes} appointments={state.counts.appointments} />
          <Text className="text-xs leading-4 text-muted">
            Eine Sicherung ist eine JSON-Datei. Du kannst sie in iCloud Drive oder auf dem Gerät ablegen.
          </Text>
        </View>

        {pending ? (
          <View className="rounded-2xl bg-mint p-3.5 gap-2">
            <View className="flex-row items-center gap-2.5">
              <Icon sf="arrow.down.doc.fill" ion="download" size={18} color={colors.foreground} />
              <Text className="flex-1 font-sans-semibold text-[15px] text-foreground">Geladene Sicherung</Text>
            </View>
            <Text className="text-sm text-foreground">Vom {pending.exportedLabel}</Text>
            <Counts
              tasks={pending.taskCount}
              notes={pending.noteCount}
              appointments={pending.appointmentCount}
            />
          </View>
        ) : null}

        {phase !== 'idle' ? (
          <View className="flex-row items-center gap-2.5 py-1">
            <ActivityIndicator size="small" color={colors.foreground} />
            <Text className="text-sm text-muted">
              {phase === 'exporting'
                ? 'Sicherung wird erstellt …'
                : phase === 'reading'
                  ? 'Sicherung wird gelesen …'
                  : 'Daten werden ersetzt …'}
            </Text>
          </View>
        ) : null}

        {state.message ? (
          <Text className="text-sm leading-5 text-muted" accessibilityLiveRegion="polite">
            {state.message}
          </Text>
        ) : null}

        <Text className="text-xs leading-4 text-muted">
          {state.lastSafety
            ? `Letzte Sicherheitskopie: ${state.lastSafety}`
            : 'Noch keine Sicherheitskopie angelegt.'}
        </Text>
      </View>
    </Sheet>
  );
}
