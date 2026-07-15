import { useRouter } from 'expo-router';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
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

const formatarMoeda = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ListaScreen() {
  const { gastos, excluirGasto } = useGastos();
  const router = useRouter();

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
          contentContainerStyle={styles.listaContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.gastoCard}>
              <View style={styles.gastoInfo}>
                <Text style={styles.gastoDescricao} numberOfLines={1}>
                  {item.descricao}
                </Text>
                <Text style={styles.gastoValor}>{formatarMoeda(item.valor)}</Text>
              </View>
              <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={() => excluirGasto(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.botaoExcluirTexto}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/formulario')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabTexto}>+ Adicionar gasto</Text>
      </TouchableOpacity>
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
    paddingBottom: 110,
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
  gastoInfo: { flex: 1, marginRight: 12 },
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
  emptyIcon: { fontSize: 52, marginBottom: 16 },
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
});