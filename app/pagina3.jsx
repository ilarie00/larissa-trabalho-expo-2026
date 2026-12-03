import { StyleSheet, View, Text, ScrollView, ImageBackground, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const VERDE = '#454B2B', AREIA = '#E7DDBB', CREME = '#FFFDF8', BEGE = '#EAE6DC', BORDA = '#D8C27A';
const FUNDO_IMG = 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1200&q=80';

const TEMAS = [
  ['Blocos Econômicos', 'Integração e Comércio', 'União Europeia, Mercosul e ASEAN reduzem tarifas e ampliam mercados.', 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&q=80'],
  ['Potências Globais', 'Equilíbrio de Poder', 'Disputas estratégicas, tecnológicas e econômicas entre grandes potências.', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80'],
  ['Energia e Recursos', 'Petróleo, Lítio e Clima', 'Reservas energéticas, minerais críticos e transição verde moldam alianças.', 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80'],
  ['Fronteiras e Rotas', 'Soberania e Diplomacia', 'Disputas territoriais, estreitos marítimos, migrações e acordos internacionais.', 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&q=80'],
];

export default function Pagina3() {
  const router = useRouter();

  return (
    <ImageBackground source={{ uri: FUNDO_IMG }} style={s.bg} resizeMode="cover">
      <View style={s.overlay}>
        <SafeAreaView style={s.tela}>
          <ScrollView contentContainerStyle={s.lista} showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={s.voltar} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={18} color={CREME} />
            </TouchableOpacity>

            <View style={s.topo}>
              <Text style={s.tag}>MUNDO AFORA</Text>
              <Text style={s.titulo}>GEOPOLÍTICA MUNDIAL</Text>
              <Text style={s.sub}>Poder, território e relações globais</Text>
            </View>

            <View style={s.secao}>
              <Ionicons name="globe-outline" size={19} color={AREIA} />
              <Text style={s.secaoTxt}>PILARES DA GEOPOLÍTICA</Text>
            </View>

            {TEMAS.map(([nome, nivel, desc, img]) => (
              <View key={nome} style={s.card}>
                <Image source={{ uri: img }} style={s.foto} />
                <View style={s.info}>
                  <Text style={s.nome}>{nome}</Text>
                  <Text style={s.nivel}>{nivel}</Text>
                  <Text style={s.desc}>{desc}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(24, 30, 20, 0.76)' },
  tela: { flex: 1 },
  lista: { padding: 20, paddingBottom: 34 },
  voltar: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,253,248,0.14)', borderWidth: 1, borderColor: 'rgba(231,221,187,0.35)', alignItems: 'center', justifyContent: 'center' },
  topo: { alignItems: 'center', marginTop: 10, marginBottom: 22 },
  tag: { color: AREIA, fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  titulo: { color: CREME, fontSize: 24, fontWeight: '900', letterSpacing: 1.5, textAlign: 'center', marginTop: 4 },
  sub: { color: BEGE, fontSize: 12, marginTop: 4 },
  secao: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  secaoTxt: { color: AREIA, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(69, 75, 43, 0.85)', borderRadius: 16, borderWidth: 1.5, borderColor: BORDA, padding: 11, marginBottom: 12 },
  foto: { width: 66, height: 84, borderRadius: 10, backgroundColor: VERDE },
  info: { flex: 1, marginLeft: 13 },
  nome: { color: CREME, fontSize: 15, fontWeight: '800' },
  nivel: { color: BORDA, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', marginTop: 2, marginBottom: 4 },
  desc: { color: BEGE, fontSize: 12, lineHeight: 17 },
});