/**
 * Operator-set camera status, read from `display.status` in the stream's
 * config.yaml. A camera without a status is treated as live.
 */
export function isTemporarilyDown(stream) {
  return stream?.display?.status === 'temporarily_down';
}

export function getStatusNote(stream) {
  return stream?.display?.status_note || 'This camera is offline for now. We are watching for its return.';
}
