import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useGastos } from '../context/GastosContext';

const COLORS = {
  bg: '#0f1117',
  surface: '#1a1d27',
  accent: '#00e676',
  danger: '#ff5252',
  text: '#f0f2ff',
  textSub: '#9ba3bf',
  textMuted: '#555d7a',
  border: '#2a2f45',
};

export default function FormularioScreen() {
  const { adicionarGasto } = useGastos();
  const router = useRouter();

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
    adicionarGasto(descricao.trim(), valorNum);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.voltarBtn}>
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
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  voltarBtn: { marginBottom: 12 },
  voltarTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSub,
  },
  appNome: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  formContainer: { flex: 1, padding: 24 },
  campoGroup: { marginBottom: 24 },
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