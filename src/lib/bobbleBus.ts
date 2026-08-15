// Tiny event bus so any component can talk to the bobblehead.
export type BobbleAction =
  | "wave"
  | "happy"
  | "jump"
  | "nod"
  | "blowKiss"
  | "point"
  | "celebrate";

type Payload = { message?: string; action?: BobbleAction; priority?: number };
type Listener = (p: Payload) => void;

const listeners = new Set<Listener>();

export const bobbleBus = {
  say(message: string, action?: BobbleAction, priority = 0) {
    listeners.forEach((l) => l({ message, action, priority }));
  },
  do(action: BobbleAction) {
    listeners.forEach((l) => l({ action }));
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};
