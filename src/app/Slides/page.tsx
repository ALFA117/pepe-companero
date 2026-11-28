import type { Metadata } from 'next';
import { Presentacion } from './presentacion';
import './slides.css';

export const metadata: Metadata = {
  title: 'Presentación',
  description: 'Pepe en 4 diapositivas: problemática, solución, investigación y equipo.',
  alternates: { canonical: '/Slides' },
};

export default function PaginaSlides() {
  return <Presentacion />;
}
