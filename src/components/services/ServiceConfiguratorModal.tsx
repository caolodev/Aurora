import React, { useState, useMemo } from 'react';
import { TariffItem } from '../../types/tariff';
import { PricingParameters } from '../../types/pricing';
import { calculateTariffPrice } from '../../lib/pricing/pricingEngine';
import { useRequestCart } from '../../context/RequestContext';
import { useLanguage } from '../../context/LanguageContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { CheckCircle2, Calculator, ShoppingBag, ShieldCheck, Info } from 'lucide-react';

export interface ServiceConfiguratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  tariff: TariffItem | null;
}

export const ServiceConfiguratorModal: React.FC<ServiceConfiguratorModalProps> = ({
  isOpen,
  onClose,
  tariff,
}) => {
  const { addServiceItem } = useRequestCart();
  const { language, t } = useLanguage();

  const [quantity, setQuantity] = useState<number>(1);
  const [weightKg, setWeightKg] = useState<number>(500);
  const [cifValueUsd, setCifValueUsd] = useState<number>(50000);
  const [outlaysUsd, setOutlaysUsd] = useState<number>(5000);
  const [extraDays, setExtraDays] = useState<number>(0);
  const [location, setLocation] = useState<string>('Luanda');
  const [notes, setNotes] = useState<string>('');

  const params: PricingParameters = useMemo(() => {
    return {
      quantity,
      weightKg,
      cifValueUsd,
      outlaysUsd,
      extraDays,
    };
  }, [quantity, weightKg, cifValueUsd, outlaysUsd, extraDays]);

  const calculation = useMemo(() => {
    if (!tariff) return null;
    return calculateTariffPrice(tariff, params);
  }, [tariff, params]);

  if (!tariff || !calculation) return null;

  const handleAddToCart = () => {
    addServiceItem(tariff, params, notes, location);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('configuratorTitle')}
      maxWidth="2xl"
    >
      <div className="space-y-6 text-left font-sans">
        {/* Tariff Title & Budget Code Tag */}
        <div className="bg-[#0A1F44] text-white p-5 rounded-xs border border-blue-900/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF]">
              {tariff.budgetCode} · {tariff.categoryLabel[language]}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {t('configuratorOfficialTable')}
            </span>
          </div>
<h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
              {tariff.name[language]}
            </h3>
          {tariff.description && (
            <p className="text-xs text-slate-300 font-normal leading-relaxed">
              {tariff.description[language]}
            </p>
          )}
        </div>

        {/* Dynamic Parameter Inputs */}
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 block">
            {t('configuratorParamsHeading')}
          </span>

          {/* Fixed & Unit Quantities */}
          {tariff.pricingModel === 'per_unit' && !tariff.unit.includes('CIF') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={`${t('configuratorQuantityLabel')} (${tariff.unitLocalized?.[language] || tariff.unit})`}
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <Select
                label={t('configuratorLocationLabel')}
                value={location}
                onChange={(val) => setLocation(val)}
                options={[
                  { value: 'Luanda', label: 'Luanda (Base Central / Aeroporto / Porto)' },
                  { value: 'Soyo', label: 'Soyo (Base do Kwanda)' },
                  { value: 'Cabinda', label: 'Cabinda (Malongo / Massabi)' },
                  { value: 'Lobito', label: 'Lobito (Porto Comercial)' },
                  { value: 'Ambriz', label: 'Ambriz (Província do Bengo)' },
                ]}
              />
            </div>
          )}

          {/* Weight Tiered Airfreight */}
          {tariff.pricingModel === 'weight_tiered' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={t('configuratorWeightLabel')}
                type="number"
                min={1}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(1, parseFloat(e.target.value) || 1))}
                helperText={t('configuratorWeightHelper')}
              />
              <Select
                label={t('configuratorAirportLabel')}
                value={location}
                onChange={(val) => setLocation(val)}
                options={[
                  { value: 'Luanda_AAN', label: 'Aeroporto Internacional Dr. António Agostinho Neto' },
                  { value: 'Luanda_4Fev', label: 'Aeroporto 4 de Fevereiro (Cargas Especiais)' },
                ]}
              />
            </div>
          )}

          {/* CIF Value Percentage */}
          {tariff.pricingModel === 'percentage_cif' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={t('configuratorCifLabel')}
                type="number"
                min={0}
                value={cifValueUsd}
                onChange={(e) => setCifValueUsd(Math.max(0, parseFloat(e.target.value) || 0))}
                helperText={t('configuratorCifHelper')}
              />
              <Select
                label={t('configuratorPortLabel')}
                value={location}
                onChange={(val) => setLocation(val)}
                options={[
                  { value: 'Luanda', label: 'Porto / Aeroporto de Luanda' },
                  { value: 'Soyo', label: 'Base Logística do Kwanda (Soyo)' },
                  { value: 'Cabinda', label: 'Porto de Cabinda / Malongo' },
                  { value: 'Lobito', label: 'Porto Comercial do Lobito' },
                ]}
              />
            </div>
          )}

          {/* Duration Tiered Maritime Agency */}
          {tariff.pricingModel === 'duration_tiered' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={t('configuratorExtraDaysLabel')}
                type="number"
                min={0}
                value={extraDays}
                onChange={(e) => setExtraDays(Math.max(0, parseInt(e.target.value) || 0))}
                helperText={t('configuratorExtraDaysHelper')}
              />
              <Select
                label={t('configuratorPortTerminalLabel')}
                value={location}
                onChange={(val) => setLocation(val)}
                options={[
                  { value: 'Luanda_Wharf', label: 'Porto de Luanda (Cais)' },
                  { value: 'Luanda_Anchorage', label: 'Fundeadouro de Luanda' },
                  { value: 'Soyo_Kwanda', label: 'Base do Kwanda (Soyo)' },
                  { value: 'Cabinda_Malongo', label: 'Malongo Terminal (Cabinda)' },
                  { value: 'Lobito', label: 'Porto do Lobito' },
                ]}
              />
            </div>
          )}

          {/* Percentage on Outlays */}
          {tariff.pricingModel === 'percentage_outlays' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label={t('configuratorOutlaysLabel')}
                type="number"
                min={0}
                value={outlaysUsd}
                onChange={(e) => setOutlaysUsd(Math.max(0, parseFloat(e.target.value) || 0))}
                helperText={t('configuratorOutlaysHelper')}
              />
            </div>
          )}

          {/* Additional Operational Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              {t('configuratorNotesLabel')}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('configuratorNotesPlaceholder')}
              className="w-full text-xs p-2.5 rounded-xs border border-slate-300 focus:border-[#1E5EFF] focus:outline-none"
            />
          </div>
        </div>

        {/* Real-Time Authoritative Price Calculation Box */}
        <div className="p-5 rounded-xs bg-[#050B18] text-white border border-blue-900/50 shadow-xl space-y-3 font-mono">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="text-xs text-[#38B6FF] font-bold flex items-center gap-1.5">
              <Calculator className="w-4 h-4" />
              <span>{t('configuratorEstimateBadge')}</span>
            </span>
            <span className="text-[11px] text-slate-400">
              {calculation.formulaDescription}
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-1">
            <span className="text-xs text-slate-300 font-sans">
              {t('configuratorTotalLabel')} {tariff.name[language]}:
            </span>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-white">
                USD {calculation.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {calculation.breakdownNotes.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] text-slate-300">
              {calculation.breakdownNotes.map((note, nIdx) => (
                <div key={nIdx} className="flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#38B6FF] shrink-0 mt-0.5" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" size="md" onClick={onClose}>
            {t('configuratorCancel')}
          </Button>
          <Button variant="primary" size="md" onClick={handleAddToCart} className="gap-2">
            <ShoppingBag className="w-4 h-4" />
            <span>{t('configuratorAddToCart')}</span>
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-[10px] text-slate-400 font-mono text-center leading-relaxed">
          {t('configuratorDisclaimer') || 'Estimated based on published tariff. Final quotation subject to operational confirmation.'}
        </p>
      </div>
    </Modal>
  );
};
