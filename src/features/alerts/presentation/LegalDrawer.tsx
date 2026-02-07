import { useTranslation } from 'react-i18next';

interface LegalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LegalDrawer({ isOpen, onClose }: LegalDrawerProps) {
  const { t } = useTranslation();

  return (
    <>
      <div className={`legal-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} role="presentation" />

      <aside className={`legal-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="legal-header">
          <h2>{t('legalTitle')}</h2>
          <button className="ghost-button" onClick={onClose} type="button">
            {t('closeComposer')}
          </button>
        </div>

        <p className="legal-disclaimer">{t('legalDisclaimer')}</p>

        <section className="legal-section">
          <h3>{t('legalPurposeTitle')}</h3>
          <p>{t('legalPurposeBody')}</p>
        </section>

        <section className="legal-section">
          <h3>{t('legalBrTitle')}</h3>
          <ul>
            <li>{t('legalBrPoint1')}</li>
            <li>{t('legalBrPoint2')}</li>
            <li>{t('legalBrPoint3')}</li>
          </ul>
        </section>

        <section className="legal-section">
          <h3>{t('legalUsTitle')}</h3>
          <ul>
            <li>{t('legalUsPoint1')}</li>
            <li>{t('legalUsPoint2')}</li>
            <li>{t('legalUsPoint3')}</li>
          </ul>
        </section>

        <section className="legal-section">
          <h3>{t('legalSafeguardsTitle')}</h3>
          <ul>
            <li>{t('legalSafeguard1')}</li>
            <li>{t('legalSafeguard2')}</li>
            <li>{t('legalSafeguard3')}</li>
            <li>{t('legalSafeguard4')}</li>
            <li>{t('legalSafeguard5')}</li>
          </ul>
        </section>
      </aside>
    </>
  );
}
