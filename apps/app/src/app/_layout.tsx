import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { useMemo } from 'react';

import { renderBarraSuperior, renderBarraLanding } from '@/components/BarraSuperior';

import { TemaProvider, useCores } from '@/theme/tema';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  const [fontesCarregadas] = useFonts({
    Ionicons: require('@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.ttf'),
  });

  if (!fontesCarregadas) {
    return null;
  }

  return (
    <TemaProvider>

      <ExpoTheme />

    </TemaProvider>
  );
}

function ExpoTheme() {
  const cores = useCores();

  const valor = useMemo(() => {
    const base = cores.nome === 'escuro' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: cores.primary,
        background: cores.bg,
        card: cores.surface,
        text: cores.text,
        border: cores.border,
        notification: cores.danger,
      },
    };
  }, [cores]);

  return (
    <ThemeProvider value={valor}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          /*
           * Header customizado nas TRAS rotas de uma vez, pelo `screenOptions` do
           * `Stack` compartilhado: e o mesmo componente e o mesmo lugar para
           * catalogo, detalhe e runner.
           *
           * `headerShown` fica de fora de proposito. Ele e o interruptor do
           * header, nao um ajuste de estilo: `headerShown: false` apagaria o
           * customizado tambem, ja que ele e o unico header que existe aqui.
           */
          header: renderBarraSuperior,
          contentStyle: { backgroundColor: cores.bg },
        }}
      >

        <Stack.Screen name="index" options={{ header: renderBarraLanding }} />
        <Stack.Screen name="importar" options={{ title: 'Importar' }} />
        <Stack.Screen name="simulados" options={{ title: 'Simulados' }} />
        <Stack.Screen name="simulado/[slug]" options={{ title: 'Simulado' }} />
        <Stack.Screen name="pratica/[slug]" options={{ title: 'Prática' }} />
      </Stack>
    </ThemeProvider>
  );
}
