import type { Metadata } from 'next';
import HotelContent from './HotelContent';

export const metadata: Metadata = {
  title: 'Dom Pedro Laguna',
  description: 'Beach Villas & Golf Resort — a "Veneza Tropical".',
};

export default function Page() {
  return <HotelContent />;
}
