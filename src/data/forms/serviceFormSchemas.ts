import { DynamicFormSchema } from '../../types/form';

export const SERVICE_FORM_SCHEMAS: Record<string, DynamicFormSchema> = {
  visa: {
    category: 'visa',
    title: {
      pt: 'Dados para Emissão & Gestão de Vistos',
      en: 'Visa Issuance & Immigration Details',
      fr: 'Détails d’Émission & Gestion des Visas',
    },
    description: {
      pt: 'Preencha os dados dos requerentes para instrução processual junto do MIREMPET, MIREX e SME.',
      en: 'Provide applicant details for filing with MIREMPET, MIREX, and SME immigration authorities.',
      fr: 'Renseignez les détails des demandeurs pour le dépôt auprès du MIREMPET, MIREX et SME.',
    },
    sections: [
      {
        title: { pt: 'Especificação do Visto', en: 'Visa Specification', fr: 'Spécification du Visa' },
        fields: [
          {
            name: 'visaType',
            label: { pt: 'Tipo de Visto Requerido', en: 'Required Visa Type', fr: 'Type de Visa Requis' },
            type: 'select',
            required: true,
            options: [
              { value: 'work_full', label: { pt: 'Visto de Trabalho Completo (AGVSR0045)', en: 'Work Visa Full (AGVSR0045)', fr: 'Visa de Travail Complet' } },
              { value: 'work_ext', label: { pt: 'Prorrogação de Visto de Trabalho (AGVSR0047)', en: 'Work Visa Extension (AGVSR0047)', fr: 'Prorogation Visa Travail' } },
              { value: 'loi_mirempet', label: { pt: 'Carta de Chamada MIREMPET (AGVSR0038)', en: 'MIREMPET LOI (AGVSR0038)', fr: 'Lettre LOI MIREMPET' } },
              { value: 'loi_mirex_urgent', label: { pt: 'Carta de Chamada MIREX Urgente (AGVSR0039)', en: 'MIREX Urgent LOI (AGVSR0039)', fr: 'Lettre LOI MIREX Urgent' } },
              { value: 'evisa', label: { pt: 'Coordenação E-Visa (AGVSR0048)', en: 'E-Visa Coordination (AGVSR0048)', fr: 'Coordination E-Visa' } },
              { value: 'short_term_ext', label: { pt: 'Prorrogação Curta Duração (AGVSR0040)', en: 'Short Term Extension (AGVSR0040)', fr: 'Prorogation Court Séjour' } },
            ],
            gridSpan: 2,
          },
          {
            name: 'applicantCount',
            label: { pt: 'Número de Requerentes / Pax', en: 'Number of Applicants / Pax', fr: 'Nombre de Demandeurs / Pax' },
            type: 'number',
            min: 1,
            max: 100,
            defaultValue: 1,
            required: true,
            gridSpan: 1,
          },
          {
            name: 'targetArrivalDate',
            label: { pt: 'Data Prevista de Entrada em Angola', en: 'Target Arrival Date in Angola', fr: 'Date d’Entrée Prévue en Angola' },
            type: 'date',
            required: true,
            gridSpan: 1,
          },
        ],
      },
      {
        title: { pt: 'Dados do Passageiro Principal', en: 'Principal Passenger Information', fr: 'Informations du Passager Principal' },
        fields: [
          {
            name: 'applicantFullName',
            label: { pt: 'Nome Completo (Conforme Passaporte)', en: 'Full Name (As in Passport)', fr: 'Nom Complet (Selon Passeport)' },
            type: 'text',
            required: true,
            gridSpan: 2,
          },
          {
            name: 'nationality',
            label: { pt: 'Nacionalidade', en: 'Nationality', fr: 'Nationalité' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'passportNumber',
            label: { pt: 'Número do Passaporte', en: 'Passport Number', fr: 'Numéro de Passeport' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'passportExpiry',
            label: { pt: 'Validade do Passaporte (Mín. 6 Meses)', en: 'Passport Expiration Date', fr: 'Validité du Passeport' },
            type: 'date',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'professionRole',
            label: { pt: 'Função / Cargo Offshore', en: 'Offshore Job Title / Position', fr: 'Poste / Fonction Offshore' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
        ],
      },
    ],
  },

  airfreight: {
    category: 'airfreight',
    title: {
      pt: 'Especificações da Carga Aérea (Airfreight)',
      en: 'Airfreight Cargo Specifications',
      fr: 'Spécifications du Fret Aérien',
    },
    description: {
      pt: 'Forneça o manifesto de peso e dimensões para apuramento das taxas de coordenação e desembaraço.',
      en: 'Specify cargo weight and dimensions for authoritative handling and clearance fee calculation.',
      fr: 'Fournissez le poids et dimensions pour le calcul des frais de manutention et dédouanement.',
    },
    sections: [
      {
        title: { pt: 'Dimensões & Natureza da Carga', en: 'Cargo Dimensions & Nature', fr: 'Dimensions & Nature de la Marchandise' },
        fields: [
          {
            name: 'cargoDescription',
            label: { pt: 'Descrição da Mercadoria / Equipamento', en: 'Cargo Description / Equipment', fr: 'Description Marchandise / Équipement' },
            type: 'text',
            required: true,
            gridSpan: 2,
          },
          {
            name: 'grossWeightKg',
            label: { pt: 'Peso Bruto Taxável (kg)', en: 'Chargeable Gross Weight (kg)', fr: 'Poids Brut Taxable (kg)' },
            type: 'number',
            min: 0.1,
            required: true,
            gridSpan: 1,
          },
          {
            name: 'dimensionsCm',
            label: { pt: 'Dimensões (C × L × A em cm)', en: 'Dimensions (L × W × H in cm)', fr: 'Dimensions (L × L × H en cm)' },
            type: 'text',
            placeholder: { pt: 'Ex: 120 × 80 × 100 cm', en: 'e.g. 120 × 80 × 100 cm', fr: 'ex : 120 × 80 × 100 cm' },
            required: true,
            gridSpan: 1,
          },
          {
            name: 'isDangerousGoods',
            label: { pt: 'Contém Carga Perigosa (DGS / IMO Class)', en: 'Contains Dangerous Goods (DGS / IMO Class)', fr: 'Marchandises Dangereuses (DGS / IMO)' },
            type: 'checkbox',
            defaultValue: false,
            gridSpan: 2,
          },
          {
            name: 'imoClass',
            label: { pt: 'Classe IMO / UN Number', en: 'IMO Class / UN Number', fr: 'Classe IMO / Numéro UN' },
            type: 'text',
            conditionalOn: { field: 'isDangerousGoods', value: true },
            required: true,
            gridSpan: 1,
          },
          {
            name: 'originAirport',
            label: { pt: 'Aeroporto de Origem', en: 'Origin Airport', fr: 'Aéroport d’Origine' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
        ],
      },
    ],
  },

  despatchante: {
    category: 'despatchante',
    title: {
      pt: 'Despacho Aduaneiro Oficial (Valor CIF)',
      en: 'Official Customs Brokerage (CIF Calculation)',
      fr: 'Dédouanement Officiel (Calcul Valeur CIF)',
    },
    description: {
      pt: 'Conforme tabela oficial da ABS, a taxa é de 1,00% sobre o Valor CIF (Mínimo USD 250 | Máximo USD 4.000).',
      en: 'Per official ABS tariff, fee is 1.00% of CIF Value (Minimum USD 250 | Maximum USD 4,000).',
      fr: 'Selon tarif officiel ABS, honoraires de 1,00% sur valeur CIF (Minimum 250$ | Maximum 4 000$).',
    },
    sections: [
      {
        title: { pt: 'Valor Aduaneiro & Documentação', en: 'Customs Valuation & Documentation', fr: 'Valeur en Douane & Documents' },
        fields: [
          {
            name: 'cifValueUsd',
            label: { pt: 'Valor CIF da Carga em Dólares (USD)', en: 'Total Cargo CIF Value (USD)', fr: 'Valeur CIF Totale (USD)' },
            type: 'number',
            min: 0,
            required: true,
            gridSpan: 1,
          },
          {
            name: 'portOfEntry',
            label: { pt: 'Porto / Posto de Desalfandegamento', en: 'Customs Entry Port', fr: 'Bureau / Port de Dédouanement' },
            type: 'select',
            required: true,
            options: [
              { value: 'luanda_port', label: { pt: 'Porto de Luanda (Base Central)', en: 'Port of Luanda (Central Base)', fr: 'Port de Luanda' } },
              { value: 'luanda_airport', label: { pt: 'Aeroporto Internacional Dr. António Agostinho Neto', en: 'Dr. António Agostinho Neto Airport', fr: 'Aéroport Agostinho Neto' } },
              { value: 'soyo_kwanda', label: { pt: 'Base Logística do Kwanda (Soyo)', en: 'Kwanda Base (Soyo)', fr: 'Base de Kwanda (Soyo)' } },
              { value: 'cabinda_malongo', label: { pt: 'Porto de Cabinda / Malongo', en: 'Cabinda / Malongo Port', fr: 'Port de Cabinda / Malongo' } },
              { value: 'lobito_commercial', label: { pt: 'Porto Comercial do Lobito', en: 'Port of Lobito', fr: 'Port de Lobito' } },
            ],
            gridSpan: 1,
          },
          {
            name: 'blOrAwbNumber',
            label: { pt: 'Número do Conhecimento (BL / AWB)', en: 'Bill of Lading / AWB Number', fr: 'Numéro BL / LTA' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'hsCodesCount',
            label: { pt: 'Quantidade Estimada de Códigos Pautais (HS Codes)', en: 'Estimated HS Code Classifications', fr: 'Nombre Estimé de Lignes Tarifaires (Codes SH)' },
            type: 'number',
            min: 1,
            defaultValue: 1,
            required: true,
            gridSpan: 1,
          },
        ],
      },
    ],
  },

  maritime_agency: {
    category: 'maritime_agency',
    title: {
      pt: 'Dados da Embarcação & Agenciamento Marítimo',
      en: 'Vessel Details & Port Agency Specification',
      fr: 'Détails du Navire & Consignation Maritime',
    },
    description: {
      pt: 'Agenciamento dedicado conforme tabela oficial ABS para Surfers, PSV, AHTS, RIGs e Petroleiros.',
      en: 'Official ABS vessel agency schedule for Surfers, PSVs, AHTS, Rigs, and Tankers.',
      fr: 'Consignation maritime officielle pour Surfers, PSV, AHTS, Rigs et Pétroliers.',
    },
    sections: [
      {
        title: { pt: 'Identificação do Navio', en: 'Vessel Identification', fr: 'Identification du Navire' },
        fields: [
          {
            name: 'vesselName',
            label: { pt: 'Nome da Embarcação (Vessel Name)', en: 'Vessel Name', fr: 'Nom du Navire' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'imoNumber',
            label: { pt: 'Número IMO / Indicativo de Chamada', en: 'IMO Number / Call Sign', fr: 'Numéro IMO / Indicatif' },
            type: 'text',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'vesselType',
            label: { pt: 'Tipologia da Embarcação', en: 'Vessel Category', fr: 'Type de Navire' },
            type: 'select',
            required: true,
            options: [
              { value: 'psv_ahts', label: { pt: 'PSV / AHTS / Embarcação Especializada (AGAGR0054)', en: 'PSV / AHTS / Speciality Vessel', fr: 'PSV / AHTS / Spécialisé' } },
              { value: 'surfer_fcsv', label: { pt: 'Surfer / FCSV / Lancha Rápida / Rebocador (AGAGR0052)', en: 'Surfer / FCSV / Supply / Tug', fr: 'Surfer / FCSV / Remorqueur' } },
              { value: 'tanker_carrier', label: { pt: 'Petroleiro (Tanker) / Graneleiro Breakbulk (AGAGR0001)', en: 'Tanker / Breakbulk Carrier', fr: 'Pétrolier / Vraquier' } },
              { value: 'rig_fpso', label: { pt: 'Sonda de Perfuração (Rig) / FPSO (AGAGR0054)', en: 'Drilling Rig / FPSO', fr: 'Plateforme Rig / FPSO' } },
            ],
            gridSpan: 2,
          },
          {
            name: 'etaDate',
            label: { pt: 'Data Prevista de Chegada (ETA)', en: 'Estimated Time of Arrival (ETA)', fr: 'Date d’Arrivée Estimée (ETA)' },
            type: 'date',
            required: true,
            gridSpan: 1,
          },
          {
            name: 'etdDate',
            label: { pt: 'Data Prevista de Saída (ETD)', en: 'Estimated Time of Departure (ETD)', fr: 'Date de Départ Estimée (ETD)' },
            type: 'date',
            required: true,
            gridSpan: 1,
          },
        ],
      },
    ],
  },

  trucking: {
    category: 'trucking',
    title: {
      pt: 'Transporte Rodoviário & Corredores Nacionais',
      en: 'Road Trucking & National Corridors',
      fr: 'Transport Routier & Corridors Nationaux',
    },
    description: {
      pt: 'Selecione o trajeto e tipo de veículo de acordo com as rotas tarifadas da ABS.',
      en: 'Select the route and fleet vehicle according to official ABS price schedules.',
      fr: 'Sélectionnez le trajet et le véhicule selon les tarifs officiels ABS.',
    },
    sections: [
      {
        title: { pt: 'Definição do Roteiro', en: 'Route Definition', fr: 'Définition du Trajet' },
        fields: [
          {
            name: 'truckingRoute',
            label: { pt: 'Corredor / Rota Operacional', en: 'Trucking Corridor / Route', fr: 'Corridor / Trajet Routier' },
            type: 'select',
            required: true,
            options: [
              { value: 'luanda_city', label: { pt: 'Urbano: Limites de Luanda', en: 'Urban: Luanda City Limits', fr: 'Urbain : Limites de Luanda' } },
              { value: 'soyo_city', label: { pt: 'Urbano: Limites do Soyo', en: 'Urban: Soyo City Limits', fr: 'Urbain : Limites de Soyo' } },
              { value: 'luanda_soyo', label: { pt: 'Interprovincial: Luanda ↔ Soyo', en: 'Interprovincial: Luanda ↔ Soyo', fr: 'Interprovincial : Luanda ↔ Soyo' } },
              { value: 'luanda_lobito', label: { pt: 'Interprovincial: Luanda ↔ Lobito', en: 'Interprovincial: Luanda ↔ Lobito', fr: 'Interprovincial : Luanda ↔ Lobito' } },
              { value: 'luanda_ambriz', label: { pt: 'Interprovincial: Luanda ↔ Ambriz (Bengo)', en: 'Interprovincial: Luanda ↔ Ambriz', fr: 'Interprovincial : Luanda ↔ Ambriz' } },
              { value: 'massabi_cabinda', label: { pt: 'Fronteiriço: Fronteira Massabi ↔ Cabinda', en: 'Border: Massabi ↔ Cabinda', fr: 'Frontière : Massabi ↔ Cabinda' } },
            ],
            gridSpan: 2,
          },
          {
            name: 'vehicleType',
            label: { pt: 'Tipo de Veículo / Carreta', en: 'Vehicle Type / Trailer', fr: 'Type de Véhicule / Remorque' },
            type: 'select',
            required: true,
            options: [
              { value: 'pickup_1t', label: { pt: 'Pick-up 1 Tonelada (AGFFR0039)', en: '1 ton Pick-up', fr: 'Pick-up 1 Tonne' } },
              { value: 'truck_3_5t', label: { pt: 'Camião 3.5 Toneladas (AGFFR0094)', en: '3.5 tons Truck', fr: 'Camion 3.5 Tonnes' } },
              { value: 'trailer_20', label: { pt: 'Carreta / Trailer 20" (AGFFR0095)', en: '20" Trailer', fr: 'Remorque 20"' } },
              { value: 'trailer_40', label: { pt: 'Carreta / Trailer 40" (AGFFR0096 / AGFFR0097)', en: '40" Trailer', fr: 'Remorque 40"' } },
            ],
            gridSpan: 1,
          },
          {
            name: 'tripsCount',
            label: { pt: 'Número de Viagens', en: 'Number of Trips', fr: 'Nombre de Trajets' },
            type: 'number',
            min: 1,
            defaultValue: 1,
            required: true,
            gridSpan: 1,
          },
        ],
      },
    ],
  },
};
