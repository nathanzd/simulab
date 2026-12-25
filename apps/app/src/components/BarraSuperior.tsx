import { useRouter, type NativeStackHeaderProps } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import { contentMaxWidth, space } from '@/theme/tokens';
import { useTema } from '@/theme/tema';
import { Icone } from './Icone';


export const renderBarraSuperior = ({ options }: NativeStackHeaderProps) => <BarraSuperior titulo={options.title} />;
export const renderBarraLanding = () => <BarraSuperior inicio />;

function BarraSuperior({ titulo, inicio }: { titulo?: string; inicio?: boolean }) {
  const { tema, alternarTema } = useTema();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const escuro = tema.nome === 'escuro';
  const controle = { padding: 12 };
  return (
    <View style={{ backgroundColor: '#102d25', paddingTop: insets.top }}>
      <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center', flexDirection: 'row',
        paddingHorizontal: space.xl, height: 64, alignItems: 'center' }}>
        {!inicio && (
          <Pressable accessibilityRole="button" accessibilityLabel="Voltar" style={{ ...controle, marginLeft: -12 }}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
            <Icone nome="voltar" cor="#fff" />
          </Pressable>
        )}
        <Pressable onPress={() => router.navigate('/')} accessibilityRole="link" accessibilityLabel="Simulab, início"
          style={{ flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 44 }}>
          <Image source={require('@/assets/images/simulab-logo.svg')} style={{ width: 30, height: 30 }} />
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700', letterSpacing: -0.8 }}>Simulab</Text>
        </Pressable>
        <Text numberOfLines={1} style={{ flex: 1, marginLeft: 14, color: '#b7ccc4' }}>{titulo}</Text>
        <Pressable onPress={alternarTema} accessibilityRole="button" style={{ ...controle, marginRight: -12 }}
          accessibilityLabel={escuro ? 'Trocar para o tema claro' : 'Trocar para o tema escuro'}>
          <Icone nome={escuro ? 'sol' : 'lua'} cor="#fff" />
        </Pressable>
      </View>
    </View>
  );
}
