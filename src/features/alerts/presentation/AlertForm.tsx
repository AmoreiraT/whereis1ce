import { CSSProperties, FormEvent, TouchEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertType, NewAlertInput } from '@/features/alerts/domain/Alert';
import { useAlerts } from '@/features/alerts/state/AlertsContext';
import { hapticSelection, hapticSuccess, hapticTap } from '@/shared/utils/haptics';

interface AlertFormProps {
  currentCenter: { lat: number; lng: number };
  isOpen: boolean;
  onClose: () => void;
}

type SheetSnap = 'half' | 'full';

const ALERT_TYPES: AlertType[] = ['inspection', 'checkpoint', 'rights', 'support'];
const RADII = [50, 100, 250, 500, 1000] as const;
const DESCRIPTION_LIMIT = 300;

export function AlertForm({ currentCenter, isOpen, onClose }: AlertFormProps) {
  const { t } = useTranslation();
  const { createAlert } = useAlerts();

  const sheetRef = useRef<HTMLElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const startSnapRef = useRef<SheetSnap>('half');

  const [snap, setSnap] = useState<SheetSnap>('half');
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [keyboardInset, setKeyboardInset] = useState(0);

  const [type, setType] = useState<AlertType>('inspection');
  const [description, setDescription] = useState('');
  const [radius, setRadius] = useState<number>(100);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setDragOffset(0);
      setDragging(false);
      setKeyboardInset(0);
      return;
    }

    setSnap('half');
    setDragOffset(0);
    setDragging(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !window.visualViewport) {
      return;
    }

    const viewport = window.visualViewport;

    const syncKeyboardInset = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      setKeyboardInset(inset);
    };

    syncKeyboardInset();

    viewport.addEventListener('resize', syncKeyboardInset);
    viewport.addEventListener('scroll', syncKeyboardInset);

    return () => {
      viewport.removeEventListener('resize', syncKeyboardInset);
      viewport.removeEventListener('scroll', syncKeyboardInset);
    };
  }, [isOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!description.trim()) {
      setMessage(t('formRequired'));
      hapticTap();
      return;
    }

    const payload: NewAlertInput = {
      type,
      description: description.trim(),
      radius,
      location: currentCenter,
      userId: 'anonymous',
    };

    setSubmitting(true);
    try {
      await createAlert(payload);
      setDescription('');
      setRadius(100);
      setType('inspection');
      setMessage(t('formSuccess'));
      hapticSuccess();
      onClose();
    } catch {
      setMessage(t('formError'));
      hapticTap();
    } finally {
      setSubmitting(false);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (!isOpen) {
      return;
    }

    const sheet = sheetRef.current;
    if (!sheet || sheet.scrollTop > 0) {
      return;
    }

    touchStartYRef.current = event.touches[0]?.clientY ?? null;
    startSnapRef.current = snap;
    setDragging(true);
  }

  function handleTouchMove(event: TouchEvent<HTMLDivElement>) {
    if (!dragging || touchStartYRef.current === null) {
      return;
    }

    const currentY = event.touches[0]?.clientY;
    if (typeof currentY !== 'number') {
      return;
    }

    const delta = clamp(currentY - touchStartYRef.current, -240, 320);
    setDragOffset(delta);

    if (event.cancelable) {
      event.preventDefault();
    }
  }

  function handleTouchEnd() {
    const next = resolveSnapAfterDrag(startSnapRef.current, dragOffset);

    touchStartYRef.current = null;
    setDragging(false);
    setDragOffset(0);

    if (next === 'closed') {
      hapticTap();
      onClose();
      return;
    }

    if (next !== snap) {
      hapticSelection();
    }

    setSnap(next);
  }

  function setSnapAndPulse(next: SheetSnap) {
    if (next !== snap) {
      hapticSelection();
    }
    setSnap(next);
  }

  const sheetStyle = {
    '--sheet-drag-offset': `${dragOffset}px`,
    '--sheet-keyboard-offset': `${keyboardInset}px`,
  } as CSSProperties;

  return (
    <>
      <div className={`sheet-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} role="presentation" />

      <aside
        className={`alert-sheet ${isOpen ? 'open' : ''} ${dragging ? 'dragging' : ''} ${snap === 'full' ? 'snap-full' : 'snap-half'}`}
        aria-hidden={!isOpen}
        ref={sheetRef}
        style={sheetStyle}
      >
        <div
          className="sheet-gesture"
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
        >
          <div className="sheet-handle" />

          <div className="sheet-header">
            <h2>{t('newAlert')}</h2>
            <div className="sheet-header-actions">
              <button
                className={`snap-chip ${snap === 'half' ? 'active' : ''}`}
                onClick={() => setSnapAndPulse('half')}
                type="button"
              >
                {t('snapHalf')}
              </button>
              <button
                className={`snap-chip ${snap === 'full' ? 'active' : ''}`}
                onClick={() => setSnapAndPulse('full')}
                type="button"
              >
                {t('snapFull')}
              </button>
              <button className="ghost-button" onClick={onClose} type="button">
                {t('closeComposer')}
              </button>
            </div>
          </div>
        </div>

        <p className="sheet-caption">{t('centerHint')}</p>

        <form className="alert-form" onSubmit={(event) => void handleSubmit(event)}>
          <div className="form-block">
            <span className="field-label">{t('alertType')}</span>
            <div className="type-grid">
              {ALERT_TYPES.map((option) => (
                <button
                  key={option}
                  className={`choice-chip ${type === option ? 'active' : ''}`}
                  onClick={() => {
                    setType(option);
                    hapticSelection();
                  }}
                  type="button"
                >
                  {labelForType(t, option)}
                </button>
              ))}
            </div>
          </div>

          <div className="form-block">
            <label className="field-label" htmlFor="alert-description">
              {t('description')}
            </label>
            <textarea
              id="alert-description"
              maxLength={DESCRIPTION_LIMIT}
              onChange={(event) => setDescription(event.target.value)}
              onFocus={() => setSnapAndPulse('full')}
              placeholder={t('descriptionPlaceholder')}
              rows={4}
              value={description}
            />
            <p className="input-meta">{`${description.length}/${DESCRIPTION_LIMIT}`}</p>
          </div>

          <div className="form-block">
            <span className="field-label">{t('radius')}</span>
            <div className="radius-grid">
              {RADII.map((item) => (
                <button
                  key={item}
                  className={`choice-chip ${radius === item ? 'active' : ''}`}
                  onClick={() => {
                    setRadius(item);
                    hapticSelection();
                  }}
                  type="button"
                >
                  {item}m
                </button>
              ))}
            </div>
          </div>

          <div className="coordinate-card">
            <span>{t('selectedLocation')}</span>
            <strong>{`${currentCenter.lat.toFixed(5)}, ${currentCenter.lng.toFixed(5)}`}</strong>
          </div>

          <div className="sheet-actions">
            <button className="ghost-button" onClick={onClose} type="button">
              {t('closeComposer')}
            </button>
            <button
              className="action-button"
              disabled={submitting}
              onClick={() => hapticTap()}
              type="submit"
            >
              {t('submitAlert')}
            </button>
          </div>

          {message ? <p className="form-message">{message}</p> : null}
        </form>
      </aside>
    </>
  );
}

function resolveSnapAfterDrag(startSnap: SheetSnap, dragOffset: number): SheetSnap | 'closed' {
  if (startSnap === 'half') {
    if (dragOffset > 150) {
      return 'closed';
    }
    if (dragOffset < -90) {
      return 'full';
    }
    return 'half';
  }

  if (dragOffset > 240) {
    return 'closed';
  }

  if (dragOffset > 100) {
    return 'half';
  }

  return 'full';
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function labelForType(t: (key: string) => string, type: AlertType): string {
  if (type === 'checkpoint') {
    return t('typeCheckpoint');
  }

  if (type === 'rights') {
    return t('typeRights');
  }

  if (type === 'support') {
    return t('typeSupport');
  }

  return t('typeInspection');
}
