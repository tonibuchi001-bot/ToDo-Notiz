import { ScrollView, TextInput, View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Image } from '@/components/image';
import { NoteCard } from '@/features/planner/components/note-card';
import { NoteSheet } from '@/features/planner/components/note-sheet';
import { QuickNote } from '@/features/planner/components/quick-note';
import { ScreenHeader } from '@/features/planner/components/screen-header';
import { useNotesScreen } from '@/features/planner/hooks/use-notes-screen';
import { usePlannerColors } from '@/features/planner/hooks/use-planner-colors';

const DOG = require('../../assets/illustrations/dog-notes.png');
const BRANCH = require('../../assets/illustrations/branch.png');

/** Notizen — everything written down, searchable, plus a field that takes a thought the
 *  moment it arrives. */
export default function NotesScreen() {
  const screen = useNotesScreen();
  const colors = usePlannerColors();

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pt-safe-offset-2 web:pt-20 pb-safe-offset-22 gap-5"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <ScreenHeader
          title="Notizen"
          subtitle={`${screen.noteCount} ${screen.noteCount === 1 ? 'Notiz' : 'Notizen'}`}
          motto="Gute Ideen verdienen einen guten Ort."
          art={DOG}
          artAspect={1.54}
          addLabel="Neue Notiz"
          onAdd={() => screen.openSheet(null)}
        />

        <View className="h-12 flex-row items-center gap-2.5 rounded-full bg-surface-secondary px-4">
          <Icon sf="magnifyingglass" ion="search" size={17} color={colors.muted} />
          <TextInput
            value={screen.query}
            onChangeText={screen.setQuery}
            placeholder="Notizen durchsuchen …"
            returnKeyType="search"
            className="h-12 flex-1 font-sans text-sm leading-none text-foreground"
            placeholderTextColorClassName="accent-field-placeholder"
            selectionColorClassName="accent-honey-deep"
            cursorColorClassName="accent-honey-deep"
          />
        </View>

        {screen.notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onOpen={() => screen.openSheet(note)}
            onMore={() => screen.openSheet(note)}
          />
        ))}

        {screen.notes.length === 0 ? (
          <Text className="px-1 py-3 text-sm text-muted">
            {screen.query.trim() ? 'Nichts gefunden — probiere ein anderes Wort.' : 'Noch keine Notiz. Schreib die erste unten.'}
          </Text>
        ) : null}

        <QuickNote
          value={screen.quick}
          onChangeText={screen.setQuick}
          onSubmit={screen.submitQuick}
          canSave={screen.canSaveQuick}
        />

        <Card className="bg-mint">
          <View className="flex-row items-center gap-3">
            <Image source={BRANCH} className="w-16" style={{ aspectRatio: 1.27 }} contentFit="contain" />
            <View className="flex-1 gap-1">
              <Text className="font-sans-semibold text-[15px] text-foreground">
                Kleine Gedanken, große Wirkung
              </Text>
              <Text className="text-sm leading-5 text-muted">
                Notizen helfen dir, das Wesentliche nicht zu vergessen.
              </Text>
            </View>
          </View>
        </Card>
      </ScrollView>

      <NoteSheet open={screen.sheet.open} editing={screen.sheet.editing} onClose={screen.closeSheet} />
    </View>
  );
}
