import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  Animated,
} from 'react-native';

interface Gasto {
  id: string;
  descricao: string;
  valor: number;
}

type Tela = 'lista' | 'formulario';

const formatarMoeda = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const gerarId = () => Math.random().toString(36).substring(2, 10);

const GastoItem = ({
  item,
  onExcluir,
}: {
  item: Gasto;
  onExcluir: (id: string) => void;
}) => (
  <View style={styles.gastoCard}>
    <View style={styles.gastoInfo}>
      <Text style={styles.gastoDescricao} numberOfLines={1}>
        {item.descricao}
      </Text>
      <Text style={styles.gastoValor}>{formatarMoeda(item.valor)}</Text>
    </View>
    <TouchableOpacity
      style={styles.botaoExcluir}
      onPress={() => onExcluir(item.id)}
      activeOpacity={0.7}
    >
      <Text style={styles.botaoExcluirTexto}>✕</Text>
    </TouchableOpacity>
  </View>
);

const TelaLista = ({
  gastos,
  onExcluir,
  onNavegar,
}: {
  gastos: Gasto[];
  onExcluir: (id: string) => void;
  onNavegar: () => void;
}) => {
  const total = gastos.reduce((acc, g) => acc + g.valor, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <View style={styles.header}>
        <Text style={styles.appNome}>minhas despesas</Text>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>TOTAL GASTO</Text>
          <Text style={styles.totalValor}>{formatarMoeda(total)}</Text>
        </View>
      </View>

      {gastos.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🧾</Text>
          <Text style={styles.emptyTexto}>Nenhum gasto registrado ainda.</Text>
          <Text style={styles.emptySubtexto}>
            Toque no botão abaixo para adicionar o primeiro!
          </Text>
        </View>
      ) : (
        <FlatList
          data={gastos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <GastoItem item={item} onExcluir={onExcluir} />
          )}
          contentContainerStyle={styles.listaContainer}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={onNavegar}
        activeOpacity={0.85}
      >
        <Text style={styles.fabTexto}>+ Adicionar gasto</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const TelaFormulario = ({
  onSalvar,
  onVoltar,
}: {
  onSalvar: (descricao: string, valor: number) => void;
  onVoltar: () => void;
}) => {
  const [descricao, setDescricao] = useState('');
  const [valorTexto, setValorTexto] = useState('');
  const [erros, setErros] = useState<{ descricao?: string; valor?: string }>({});

  const validar = (): boolean => {
    const novosErros: { descricao?: string; valor?: string } = {};

    if (!descricao.trim()) {
      novosErros.descricao = 'A descrição não pode estar vazia.';
    }

    const valorNum = parseFloat(valorTexto.replace(',', '.'));
    if (!valorTexto.trim() || isNaN(valorNum) || valorNum <= 0) {
      novosErros.valor = 'Informe um valor maior que zero.';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSalvar = () => {
    if (!validar()) return;
    const valorNum = parseFloat(valorTexto.replace(',', '.'));
    onSalvar(descricao.trim(), valorNum);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onVoltar} style={styles.voltarBtn}>
            <Text style={styles.voltarTexto}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.appNome}>novo gasto</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.campoGroup}>
            <Text style={styles.campoLabel}>DESCRIÇÃO</Text>
            <TextInput
              style={[styles.input, erros.descricao ? styles.inputErro : null]}
              placeholder="Ex: Almoço, Uber, Mercado…"
              placeholderTextColor={COLORS.textMuted}
              value={descricao}
              onChangeText={(t) => {
                setDescricao(t);
                if (erros.descricao) setErros((e) => ({ ...e, descricao: undefined }));
              }}
              autoCapitalize="sentences"
            />
            {erros.descricao ? (
              <Text style={styles.mensagemErro}>⚠ {erros.descricao}</Text>
            ) : null}
          </View>

          <View style={styles.campoGroup}>
            <Text style={styles.campoLabel}>VALOR (R$)</Text>
            <TextInput
              style={[styles.input, erros.valor ? styles.inputErro : null]}
              placeholder="0,00"
              placeholderTextColor={COLORS.textMuted}
              value={valorTexto}
              onChangeText={(t) => {
                setValorTexto(t);
                if (erros.valor) setErros((e) => ({ ...e, valor: undefined }));
              }}
              keyboardType="decimal-pad"
            />
            {erros.valor ? (
              <Text style={styles.mensagemErro}>⚠ {erros.valor}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={handleSalvar}
            activeOpacity={0.85}
          >
            <Text style={styles.botaoSalvarTexto}>Salvar gasto</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default function App() {
  const [tela, setTela] = useState<Tela>('lista');
  const [gastos, setGastos] = useState<Gasto[]>([
    { id: gerarId(), descricao: 'Café da manhã', valor: 18.5 },
    { id: gerarId(), descricao: 'Transporte', valor: 7.0 },
  ]);

  const adicionarGasto = (descricao: string, valor: number) => {
    setGastos((prev) => [{ id: gerarId(), descricao, valor }, ...prev]);
    setTela('lista');
  };

  const excluirGasto = (id: string) => {
    setGastos((prev) => prev.filter((g) => g.id !== id));
  };

  if (tela === 'formulario') {
    return (
      <TelaFormulario
        onSalvar={adicionarGasto}
        onVoltar={() => setTela('lista')}
      />
    );
  }

  return (
    <TelaLista
      gastos={gastos}
      onExcluir={excluirGasto}
      onNavegar={() => setTela('formulario')}
    />
  );
}

const COLORS = {
  bg: '#0f1117',
  surface: '#1a1d27',
  surfaceAlt: '#22263a',
  accent: '#00e676',
  accentDark: '#00c853',
  danger: '#ff5252',
  text: '#f0f2ff',
  textSub: '#9ba3bf',
  textMuted: '#555d7a',
  border: '#2a2f45',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    backgroundColor: COLORS.bg,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  appNome: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  totalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  totalValor: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: -1,
  },

  listaContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  gastoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  gastoInfo: {
    flex: 1,
    marginRight: 12,
  },
  gastoDescricao: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  gastoValor: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.accent,
  },
  botaoExcluir: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#ff525218',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ff525230',
  },
  botaoExcluirTexto: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: '700',
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 16,
  },
  emptyTexto: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtexto: {
    fontSize: 14,
    color: COLORS.textSub,
    textAlign: 'center',
    lineHeight: 20,
  },

  fab: {
    position: 'absolute',
    bottom: 32,
    left: 24,
    right: 24,
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  fabTexto: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f1117',
    letterSpacing: -0.3,
  },

  voltarBtn: {
    marginBottom: 12,
  },
  voltarTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSub,
  },
  formContainer: {
    flex: 1,
    padding: 24,
  },
  campoGroup: {
    marginBottom: 24,
  },
  campoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 17,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputErro: {
    borderColor: COLORS.danger,
    borderWidth: 1.5,
  },
  mensagemErro: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.danger,
  },
  botaoSalvar: {
    marginTop: 8,
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  botaoSalvarTexto: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f1117',
    letterSpacing: -0.3,
  },
});