import { Redirect, useLocalSearchParams } from 'expo-router';

export default function Detalhe() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <Redirect href={{ pathname: '/pratica/[slug]', params: { slug } }} />;
}

import { provas } from '@/lib/catalogo';

export function generateStaticParams() {
  return provas.map(({ slug }) => ({ slug }));
}
