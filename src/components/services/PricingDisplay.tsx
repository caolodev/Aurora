import React from 'react';
import { TariffItem } from '../../types/tariff';
import { useLanguage } from '../../context/LanguageContext';

export interface PricingDisplayProps {
  tariff: TariffItem;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showBudgetCode?: boolean;
}

export const PricingDisplay: React.FC<PricingDisplayProps> = ({
  tariff,
  className = '',
  size = 'md',
  showBudgetCode = true,
}) => {
  const { language, t } = useLanguage();
  const unitLabel = tariff.unitLocalized?.[language] || tariff.unit;

  const renderPriceFormatted = () => {
    switch (tariff.pricingModel) {
      case 'percentage_cif':
      case 'percentage_outlays':
        return `${tariff.price.toFixed(2)}%`;
      case 'as_per_receipt':
        return t('pricingAsPerReceipt');
      default:
        return `USD ${tariff.price >= 1 ? tariff.price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : tariff.price.toFixed(2)}`;
    }
  };

  const textSize =
    size === 'lg' ? 'text-2xl sm:text-3xl' : size === 'sm' ? 'text-sm' : 'text-lg sm:text-xl';

  return (
    <div className={`flex flex-col text-left font-mono ${className}`}>
      {showBudgetCode && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#38B6FF] mb-0.5">
          {tariff.budgetCode}
        </span>
      )}
      <div className="flex items-baseline gap-1.5 flex-wrap">
        <span className={`${textSize} font-black text-white tracking-tight`}>
          {renderPriceFormatted()}
        </span>
        <span className="text-xs text-slate-300 font-normal">
          / {unitLabel}
        </span>
      </div>

      {(tariff.minimumPrice || tariff.maximumPrice) && (
        <div className="text-[10.5px] text-slate-400 mt-0.5 flex items-center gap-2">
          {tariff.minimumPrice && (
            <span>{t('pricingMin')} USD {tariff.minimumPrice.toLocaleString()}</span>
          )}
          {tariff.maximumPrice && (
            <span>{t('pricingMax')} USD {tariff.maximumPrice.toLocaleString()}</span>
          )}
        </div>
      )}
    </div>
  );
};
