import React, { useState, useCallback } from 'react';
import { Lock, Eye } from 'lucide-react';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { EngagementGate, EngagementContext } from './EngagementGate';
import { Button } from '../ui/Button';

export interface TariffAccessGateProps {
  /** Content to show when identified */
  children: React.ReactNode;
  /** Fallback content/button to show when not identified */
  fallback?: React.ReactNode;
  /** Context for the gate messaging */
  context?: EngagementContext;
  /** Override to always show gate */
  forceShow?: boolean;
}

/**
 * Wraps content that requires customer identification.
 * If the user is identified, renders children directly.
 * If not, shows a "View Pricing" button that opens the EngagementGate.
 */
export const TariffAccessGate: React.FC<TariffAccessGateProps> = ({
  children,
  fallback,
  context = 'tariff',
  forceShow = false,
}) => {
  const { isIdentified } = useRequestCart();
  const { t } = useLanguage();
  const [isGateOpen, setIsGateOpen] = useState(false);

  const handleUnlock = useCallback(() => {
    setIsGateOpen(false);
  }, []);

  const handleOpenGate = useCallback(() => {
    setIsGateOpen(true);
  }, []);

  // If identified, show children directly
  if (isIdentified && !forceShow) {
    return <>{children}</>;
  }

  // If not identified, show fallback or default button
  return (
    <>
      {fallback ? (
        <div onClick={handleOpenGate} className="cursor-pointer">
          {fallback}
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={handleOpenGate}
          className="gap-1.5 font-mono"
        >
          <Lock className="w-3.5 h-3.5 text-[#1E5EFF]" />
          <span>{t('engagementGateViewPricing') || 'View Pricing'}</span>
        </Button>
      )}

      <EngagementGate
        isOpen={isGateOpen}
        onClose={() => setIsGateOpen(false)}
        onUnlock={handleUnlock}
        context={context}
        forceShow={forceShow}
      />
    </>
  );
};
