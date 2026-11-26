// Sends every lead that has not been notified yet. Runs after a save and on a timer.
export const MAX_ATTEMPTS = 10;

export function createNotifier({ store, send }) {
  let running = null;
  let again = false;
  async function drain() {
    do {
      again = false;
      for (const lead of await store.pending(MAX_ATTEMPTS)) {
        try {
          await send(lead);
          await store.markSent(lead.id);
        } catch (error) {
          await store.markFailed(lead.id);
          console.error(`notification failed for lead ${lead.id}: ${error.name}`);
        }
      }
    } while (again);
  }
  return {
    flush() {
      if (!send) return Promise.resolve();
      if (running) {
        again = true;
        return running;
      }
      running = drain()
        .catch((error) => console.error('notifier stopped:', error.name))
        .finally(() => {
          running = null;
        });
      return running;
    },
  };
}
