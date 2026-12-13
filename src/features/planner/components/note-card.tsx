import { View } from 'react-native';

import { Text } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon, type IonName, type SFName } from '@/components/icon';
import { Pressable } from '@/components/pressable';
import { cn } from '@/lib/cn';

import { usePlannerColors } from '../hooks/use-planner-colors';
import type { Note } from '../types';
import { relativeDayTime, timestampDayKey } from '../utils/dates';

type NoteCardProps = {
  note: Note;
  onOpen: () => void;
  onMore: () => void;
};

type Tone = 'sage' | 'note' | 'honey';

const TILES: Record<Tone, string> = {
  sage: 'bg-sage-soft',
  note: 'bg-note',
  honey: 'bg-accent',
};

/** Notes get a tile whose symbol follows what they are about — a shopping list looks
 *  different from a travel plan, so the grid reads at a glance instead of as a wall of text. */
function toneFor(note: Note): { tone: Tone; sf: SFName; ion: IonName } {
  const text = `${note.title} ${note.body}`.toLowerCase();
  if (/einkauf|liste|besorg/.test(text)) return { tone: 'honey', sf: 'cart.fill', ion: 'cart' };
  if (/reise|italien|flug|zug|hotel/.test(text))
    return { tone: 'note', sf: 'doc.text.fill', ion: 'document-text' };
  return { tone: 'sage', sf: 'lightbulb.fill', ion: 'bulb' };
}

/** One note in the Notizen list: the symbol tile, title, the first lines of the body, when
 *  it was last touched, and the two small controls that open or delete it. */
export function NoteCard({ note, onOpen, onMore }: NoteCardProps) {
  const colors = usePlannerColors();
  const { tone, sf, ion } = toneFor(note);

  return (
    <Card>
      <View className="flex-row gap-3">
        <View className={cn('size-11 items-center justify-center rounded-xl', TILES[tone])}>
          <Icon sf={sf} ion={ion} size={20} color={colors.surface} />
        </View>

        <Pressable onPress={onOpen} className="flex-1 gap-1">
          <Text className="font-sans-semibold text-[17px] leading-6 text-foreground" numberOfLines={1}>
            {note.title}
          </Text>
          {note.body.length > 0 ? (
            <Text className="text-sm leading-5 text-muted" numberOfLines={2}>
              {note.body}
            </Text>
          ) : null}
          <Text className="text-xs text-muted">
            {relativeDayTime(timestampDayKey(note.updatedAt), note.updatedAt)}
          </Text>
        </Pressable>

        <View className="items-end justify-between">
          <Pressable
            accessibilityLabel={`Mehr zu ${note.title}`}
            hitSlop={10}
            onPress={onMore}
            className="px-1 py-1">
            <Text className="font-sans-semibold text-base leading-5 text-muted">···</Text>
          </Pressable>
          <Pressable
            accessibilityLabel={`${note.title} bearbeiten`}
            hitSlop={10}
            onPress={onOpen}
            className="px-1 py-1">
            <Icon sf="pencil" ion="pencil-outline" size={18} color={colors.muted} />
          </Pressable>
        </View>
      </View>
    </Card>
  );
}
