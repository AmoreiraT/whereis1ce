export function hapticTap(): void {
  vibrate(8);
}

export function hapticSelection(): void {
  vibrate(6);
}

export function hapticSuccess(): void {
  vibrate([10, 25, 12]);
}

function vibrate(pattern: number | number[]): void {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return;
  }

  navigator.vibrate(pattern);
}
