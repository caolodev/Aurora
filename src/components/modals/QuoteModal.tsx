import React from 'react';
import { Modal } from '../ui/Modal';
import { QuoteForm } from '../forms/QuoteForm';

export interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultService,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="SOLUÇÕES LOGÍSTICAS B2B & OIL & GAS"
      title="Solicitação de Cotação de Transporte & Serviços"
      maxWidth="2xl"
    >
      <QuoteForm defaultService={defaultService} onSuccess={() => {}} />
    </Modal>
  );
};
