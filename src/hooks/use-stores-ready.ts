import { useEffect, useState } from 'react';

import { usePlannerStore } from '@/features/planner/store/planner-store';
import { useSettingsStore } from '@/features/settings/store/settings-store';

const stores = [usePlannerStore, useSettingsStore];

function allHydrated(): boolean {
  return stores.every((store) => store.persist.hasHydrated());
}

/**
 * True once every persisted store has read its saved data back.
 *
 * In the browser the storage is synchronous, so this is true on the first render. On a
 * phone AsyncStorage answers on a later tick, and rendering before then would show the
 * seed data for a frame before the person's own tasks replace it. The root layout holds
 * the UI until this is true.
 */
export function useStoresReady(): boolean {
  const [ready, setReady] = useState(allHydrated);

  useEffect(() => {
    if (ready) return;

    const unsubscribe = stores.map((store) =>
      store.persist.onFinishHydration(() => {
        if (allHydrated()) setReady(true);
      }),
    );

    return () => unsubscribe.forEach((stop) => stop());
  }, [ready]);

  return ready;
}
