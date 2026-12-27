/**
 * How long after a tap another may still belong to it: the second half of a
 * double tap, or the next of a few. What stands under the finger can have
 * changed by then - a question has come up with its "Delete" there, or the next
 * row has moved up, with the "Accept" of somebody else.
 */
export const QUIET_MS = 500;

/** Resolves once nothing more belongs to a tap made now. */
export const tapOver = () => new Promise<void>((resolve) => setTimeout(resolve, QUIET_MS));
