import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme, type ViewStyle } from 'react-native';

import { TEMAS, type Sombra, type Tema } from './tokens';

const CHAVE_TEMA = 'simulab.tema.v1';

type Contexto = {
  tema: Tema;
  definirTema: (nome: Tema['nome']) => void;
  alternarTema: () => void;
  /** `false` enquanto a preferencia salva ainda nao foi lida do armazenamento. */
  pronto: boolean;
};

const ContextoTema = createContext<Contexto | null>(null);

export function TemaProvider({ children }: { children: ReactNode }) {
  // O padrao do app e escuro, entao comecamos nele. Se o usuario tinha escolhido
  // claro, trocamos assim que o AsyncStorage responder. Assumir o tema do
  // sistema aqui produziria um piscar de claro para escuro em quem usa o app
  // noturno no tema do sistema claro.
  const [nome, setNome] = useState<Tema['nome']>('escuro');
  const [pronto, setPronto] = useState(false);
  const esquema = useColorScheme();

  useEffect(() => {
    let vivo = true;
    void (async () => {
      try {
        const bruto = await AsyncStorage.getItem(CHAVE_TEMA);
        if (!vivo) return;
        if (bruto === 'claro' || bruto === 'escuro') {
          setNome(bruto);
        } else if (bruto == null) {
          // Primeira visita: segue o sistema, mas so se ele for claro. Escuro e
          // o padrao, entao so ha o que descobrir quando o sistema e claro.
          if (esquema === 'light') setNome('claro');
        }
      } catch {
        // Armazenamento indisponivel: fica no escuro. Falhar aqui nao pode
        // impedir o app de abrir.
      } finally {
        if (vivo) setPronto(true);
      }
    })();
    return () => {
      vivo = false;
    };
  }, [esquema]);

  const definirTema = useCallback((novo: Tema['nome']) => {
    setNome(novo);
    void AsyncStorage.setItem(CHAVE_TEMA, novo).catch(() => {
      // Preferencia nao persistida e um incoveniente, nao um erro de tela.
    });
  }, []);

  const alternarTema = useCallback(() => {
    setNome((atual) => {
      const proximo = atual === 'escuro' ? 'claro' : 'escuro';
      void AsyncStorage.setItem(CHAVE_TEMA, proximo).catch(() => {});
      return proximo;
    });
  }, []);

  const valor = useMemo<Contexto>(
    () => ({ tema: TEMAS[nome], definirTema, alternarTema, pronto }),
    [nome, definirTema, alternarTema],
  );

  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>;
}

/**
 * Tema corrente.
 *
 * Lanca fora do provider de proposito: um `useTema()` esquecido num arquivo
 * novo deve falhar no typecheck/primeiro render com uma mensagem util, e nao
 * cair silenciosamente num padrao que faz a tela parecercertain sem estilo.
 */
export function useTema(): Contexto {
  const contexto = useContext(ContextoTema);
  if (!contexto) {
    throw new Error('useTema() precisa estar dentro de <TemaProvider>.');
  }
  return contexto;
}

/** Atalho para quem so precisa das cores: `const { primary } = useCores()`. */
export function useCores(): Tema {
  return useTema().tema;
}

/**
 * Converte um nivel de sombra no objeto que as tres plataformas entendem.
 *
 * `boxShadow` cobre react-native-web e o RN novo; `shadow*` + `elevation` sao o
 * que ainda tem efeito em iOS e Android. Sem os dois, a mesma tela aparece com
 * sombra no navegador e sem sombra no celular.
 */
export function sombra(nivel: Sombra, elevacaoAndroid = 0): ViewStyle {
  return {
    boxShadow: `0px ${nivel.deslocamentoY}px ${nivel.raio}px ${nivel.cor}`,
    shadowColor: nivel.cor,
    shadowOffset: { width: 0, height: nivel.deslocamentoY },
    shadowOpacity: 1,
    shadowRadius: nivel.raio,
    elevation: elevacaoAndroid,
  };
}