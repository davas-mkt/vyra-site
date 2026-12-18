/**
 * Cartões Vyra — artes finais (PDF "Cartões_Vyra_Benefícios", 17/12).
 * Frente e verso vêm das artes originais; o site só aplica cantos, sombra e 3D.
 * Principal: Multi Crédito.
 */
import multicreditoFront from '../assets/cards/multicredito-front.webp';
import multicreditoBack from '../assets/cards/multicredito-back.webp';
import multidebitoFront from '../assets/cards/multidebito-front.webp';
import multidebitoBack from '../assets/cards/multidebito-back.webp';
import alimentacaoFront from '../assets/cards/alimentacao-front.webp';
import alimentacaoBack from '../assets/cards/alimentacao-back.webp';
import cestaFront from '../assets/cards/cesta-front.webp';
import cestaBack from '../assets/cards/cesta-back.webp';
import combustivelFront from '../assets/cards/combustivel-front.webp';
import combustivelBack from '../assets/cards/combustivel-back.webp';
import presenteFront from '../assets/cards/presente-front.webp';
import presenteBack from '../assets/cards/presente-back.webp';

export type CardType = 'multicredito' | 'multidebito' | 'alimentacao' | 'cesta' | 'combustivel' | 'presente';

export interface CardSpec {
  id: CardType;
  label: string; // nome do cartão
  kind: 'Crédito' | 'Débito';
  from: string; // cor principal (topo)
  to: string; // cor principal (base)
  line: string; // cor de destaque (grafismo)
  light?: boolean; // cartão claro
  front: string;
  back: string;
}

export const CARD_ORDER: CardType[] = ['multicredito', 'multidebito', 'alimentacao', 'cesta', 'combustivel', 'presente'];

export const CARD_SPECS: Record<CardType, CardSpec> = {
  multicredito: { id: 'multicredito', label: 'Multi', kind: 'Crédito', from: '#2D2F31', to: '#1A1816', line: '#E0A84E', front: multicreditoFront, back: multicreditoBack },
  multidebito: { id: 'multidebito', label: 'Multi', kind: 'Débito', from: '#E2DAC6', to: '#D6CAB0', line: '#E0A84E', light: true, front: multidebitoFront, back: multidebitoBack },
  alimentacao: { id: 'alimentacao', label: 'Alimentação', kind: 'Débito', from: '#6D1B2B', to: '#3E181E', line: '#E8A3AE', front: alimentacaoFront, back: alimentacaoBack },
  cesta: { id: 'cesta', label: 'Cesta Básica', kind: 'Débito', from: '#2B4032', to: '#233529', line: '#9FD3A8', front: cestaFront, back: cestaBack },
  combustivel: { id: 'combustivel', label: 'Combustível', kind: 'Débito', from: '#245B5B', to: '#1A3235', line: '#7FD6C8', front: combustivelFront, back: combustivelBack },
  presente: { id: 'presente', label: 'Presente', kind: 'Débito', from: '#C52D3A', to: '#A8222F', line: '#F3A6AE', front: presenteFront, back: presenteBack },
};
