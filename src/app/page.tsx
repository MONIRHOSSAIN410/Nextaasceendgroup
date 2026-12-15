import type { Metadata } from 'next';
import App from '../App';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return <App currentView={{ type: 'home' }} />;
}

