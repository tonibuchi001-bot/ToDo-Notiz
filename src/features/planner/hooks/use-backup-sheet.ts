import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';
import { Presets } from 'react-native-pulsar';
import { useState } from 'react';

import { usePlannerStore } from '../store/planner-store';
import type { ParsedBackup } from '../types';
import {
  buildBackup,
  backupFileName,
  friendlyStamp,
  listSafetyCopies,
  parseBackup,
  safetyCopyDate,
  writeBackupFile,
  writeSafetyCopy,
} from '../utils/backup';

export type BackupPhase = 'idle' | 'exporting' | 'reading' | 'restoring';

/** The newest safety copy on disk, for the sheet's "letzte Sicherheitskopie" line. */
function newestSafetyLabel(): string | null {
  const [newest] = listSafetyCopies();
  if (!newest) return null;
  const date = safetyCopyDate(newest.name);
  return date ? friendlyStamp(date) : null;
}

/**
 * Everything the backup sheet does: write a file and hand it to the share sheet (iCloud Drive
 * or on-device), pick a file back in and check it, then — only after an explicit yes and only
 * after a safety copy was written — replace the store in one go.
 *
 * MMKV is untouched: a restore goes through the store like any other change, so the existing
 * persistence keeps working exactly as before.
 */
export function useBackupSheet() {
  const tasks = usePlannerStore((s) => s.tasks);
  const notes = usePlannerStore((s) => s.notes);
  const appointments = usePlannerStore((s) => s.appointments);
  const replaceAll = usePlannerStore((s) => s.replaceAll);

  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<BackupPhase>('idle');
  const [pending, setPending] = useState<ParsedBackup | null>(null);
  const [lastSafety, setLastSafety] = useState<string | null>(newestSafetyLabel);
  const [message, setMessage] = useState<string | null>(null);

  const counts = { tasks: tasks.length, notes: notes.length, appointments: appointments.length };
  const summary = `${counts.tasks} ${counts.tasks === 1 ? 'Aufgabe' : 'Aufgaben'} · ${counts.notes} ${
    counts.notes === 1 ? 'Notiz' : 'Notizen'
  } · ${counts.appointments} ${counts.appointments === 1 ? 'Termin' : 'Termine'}`;

  const openSheet = () => {
    setPending(null);
    setMessage(null);
    setLastSafety(newestSafetyLabel());
    setOpen(true);
  };

  const closeSheet = () => {
    if (phase !== 'idle') return;
    setOpen(false);
    setPending(null);
    setMessage(null);
  };

  const exportBackup = async () => {
    if (phase !== 'idle') return;
    setPhase('exporting');
    setMessage(null);
    try {
      const file = writeBackupFile(buildBackup({ tasks, notes, appointments }));
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        setMessage(`Sicherung erstellt, aber Teilen ist auf diesem Gerät nicht verfügbar.`);
        return;
      }
      await Sharing.shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: 'Sicherung speichern',
        UTI: 'public.json',
      });
      Presets.System.notificationSuccess();
      setMessage(`Sicherung „${backupFileName(new Date())}“ wurde bereitgestellt.`);
    } catch {
      setMessage('Die Sicherung konnte nicht erstellt werden. Bitte versuche es erneut.');
    } finally {
      setPhase('idle');
    }
  };

  const pickBackup = async () => {
    if (phase !== 'idle') return;
    setPhase('reading');
    setMessage(null);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/json', 'text/plain'],
        copyToCacheDirectory: true,
        multiple: false,
      });
      if (result.canceled) return;

      const [asset] = result.assets;
      const response = await fetch(asset.uri);
      const text = await response.text();
      const parsed = parseBackup(text);
      if (!parsed.ok) {
        Presets.System.notificationWarning();
        setPending(null);
        setMessage(parsed.reason);
        return;
      }
      setPending(parsed.parsed);
      setPhase('idle');
    } catch {
      setMessage('Die Datei konnte nicht gelesen werden. Bitte versuche es erneut.');
    } finally {
      setPhase('idle');
    }
  };

  /** The actual replace. Refuses to run unless a safety copy was written first — that is the
   *  promise the confirm dialog made, so it must not depend on the copy succeeding silently. */
  const restore = () => {
    if (!pending || phase !== 'idle') return;
    setPhase('restoring');
    try {
      writeSafetyCopy(buildBackup({ tasks, notes, appointments }));
    } catch {
      setPhase('idle');
      setMessage('Die Wiederherstellung wurde abgebrochen: Die Sicherheitskopie ließ sich nicht anlegen.');
      return;
    }
    replaceAll({
      tasks: pending.backup.tasks,
      notes: pending.backup.notes,
      appointments: pending.backup.appointments,
    });
    setLastSafety(newestSafetyLabel());
    setPhase('idle');
    setPending(null);
    setOpen(false);
    Presets.System.notificationSuccess();
    Alert.alert(
      'Sicherung wiederhergestellt',
      `${pending.taskCount} ${pending.taskCount === 1 ? 'Aufgabe' : 'Aufgaben'}, ${pending.noteCount} ${
        pending.noteCount === 1 ? 'Notiz' : 'Notizen'
      } und ${pending.appointmentCount} ${
        pending.appointmentCount === 1 ? 'Termin' : 'Termine'
      } sind wieder da. Dein vorheriger Stand liegt als Sicherheitskopie bereit.`,
      [{ text: 'Gut', style: 'default' }],
    );
  };

  const cancelPending = () => {
    setPending(null);
    setMessage(null);
  };

  return {
    open,
    openSheet,
    closeSheet,
    phase,
    busy: phase !== 'idle',
    message,
    counts,
    summary,
    exportBackup,
    pickBackup,
    pending,
    restore,
    cancelPending,
    lastSafety,
  };
}
