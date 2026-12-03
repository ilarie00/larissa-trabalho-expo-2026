import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, Image, ImageBackground, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const API = 'https://restcountries.com/v3.1/all?fields=name,flags,region,capital,cca3,translations,population';
const VERDE = '#454B2B', FUNDO = '#F5F2EB', TEXTO = '#25251F', CINZA = '#77766D', BEGE = '#EAE6DC', CARD = '#FFFDF8';
const CONTINENTES = { Todos: 'Todos', Americas: 'Américas', Europe: 'Europa', Asia: 'Ásia', Africa: 'África', Oceania: 'Oceania' };
const ATALHOS = [['bed-outline', 'Hotéis', 'Europe'], ['airplane-outline', 'Voos', 'Americas'], ['compass-outline', 'Roteiros', 'Asia'], ['map-outline', 'Pacotes', 'Todos']];

const DESTINOS = [
  { nome: 'Santorini', pais: 'Grécia', regiao: 'Europe', nota: '4,9', foto: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80' },
  { nome: 'Torre Eiffel', pais: 'França', regiao: 'Europe', nota: '4,8', foto: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80' },
  { nome: 'Machu Picchu', pais: 'Peru', regiao: 'Americas', nota: '4,9', foto: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80' },
  { nome: 'Monte Fuji', pais: 'Japão', regiao: 'Asia', nota: '4,9', foto: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80' },
  { nome: 'Cristo Redentor', pais: 'Brasil', regiao: 'Americas', nota: '4,8', foto: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80' },
  { nome: 'Coliseu', pais: 'Itália', regiao: 'Europe', nota: '4,8', foto: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80' },
  { nome: 'Pirâmides de Gizé', pais: 'Egito', regiao: 'Africa', nota: '4,7', foto: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80' },
  { nome: 'Opera House', pais: 'Austrália', regiao: 'Oceania', nota: '4,8', foto: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&q=80' },
];

const BACKUP = [
  { codigo: 'BRA', nome: 'Brasil', original: 'Brazil', capital: 'Brasília', regiao: 'Americas', bandeira: 'https://flagcdn.com/w320/br.png', pop: 212559417 },
  { codigo: 'GRC', nome: 'Grécia', original: 'Greece', capital: 'Atenas', regiao: 'Europe', bandeira: 'https://flagcdn.com/w320/gr.png', pop: 10423054 },
  { codigo: 'FRA', nome: 'França', original: 'France', capital: 'Paris', regiao: 'Europe', bandeira: 'https://flagcdn.com/w320/fr.png', pop: 68170228 },
  { codigo: 'JPN', nome: 'Japão', original: 'Japan', capital: 'Tóquio', regiao: 'Asia', bandeira: 'https://flagcdn.com/w320/jp.png', pop: 124517000 },
];

const limpar = t => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const popFmt = n => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',')} mi` : `${Math.round((n || 0) / 1e3)} mil`);

export default function Pagina2() {
  const router = useRouter(), lista = useRef(null), yLista = useRef(0);
  const [paises, setPaises] = useState([]), [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState(''), [continente, setContinente] = useState('Todos');

  useEffect(() => {
    fetch(API).then(r => { if (!r.ok) throw Error(); return r.json(); })
      .then(d => setPaises(d.map(p => ({ codigo: p.cca3, nome: p.translations?.por?.common ?? p.name.common, original: p.name.common, capital: p.capital?.[0] ?? 'Sem capital', regiao: p.region, bandeira: p.flags?.png || `https://flagcdn.com/w320/${(p.cca3 || 'br').slice(0, 2).toLowerCase()}.png`, pop: p.population ?? 0 })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'))))
      .catch(() => setPaises(BACKUP)).finally(() => setCarregando(false));
  }, []);

  const filtrados = useMemo(() => {
    const termo = limpar(busca.trim());
    return paises.filter(p => (continente === 'Todos' || p.regiao === continente) && [p.nome, p.original, p.capital].some(t => limpar(t).includes(termo)));
  }, [paises, busca, continente]);

  const ir = () => lista.current?.scrollToOffset({ offset: yLista.current, animated: true });
  const buscarPais = nome => { setBusca(nome); ir(); };

  const cabecalho = (
    <View>
      <View style={s.topo}>
        <TouchableOpacity style={s.circBtn} onPress={() => router.back()}><Ionicons name="arrow-back" size={19} color={TEXTO} /></TouchableOpacity>
        <View style={{ flex: 1 }}><Text style={s.saudacao}>Olá, Explorador</Text><Text style={s.sub}>Descubra novos lugares e culturas.</Text></View>
        <TouchableOpacity style={[s.circBtn, { backgroundColor: BEGE, borderWidth: 0 }]} onPress={ir}><Ionicons name="search" size={18} color={VERDE} /></TouchableOpacity>
      </View>

      <View>
        <ImageBackground source={{ uri: DESTINOS[0].foto }} style={s.hero} imageStyle={{ borderRadius: 22 }}>
          <View style={s.heroOverlay}>
            <View style={s.rowBetween}>
              <View style={s.pillEscura}><Text style={s.pillEscuraTxt}>DESTINO EM DESTAQUE</Text></View>
              <View style={s.clima}><Ionicons name="sunny" size={14} color="#E7DDBB" /><Text style={s.climaTxt}>27° Ensolarado</Text></View>
            </View>
            <View>
              <Text style={s.heroTitulo}>Santorini</Text>
              <Text style={s.heroPais}>Grécia · Europa</Text>
              <Text style={s.heroDesc}>Vilas brancas, cúpulas históricas e o pôr do sol mais famoso.</Text>
              <View style={[s.rowBetween, { marginTop: 12 }]}>
                <TouchableOpacity style={s.btnVerde} onPress={() => buscarPais('Grécia')}>
                  <Text style={s.btnVerdeTxt}>Explorar agora</Text><Ionicons name="arrow-forward" size={15} color="#FFF" />
                </TouchableOpacity>
                <View style={s.row}>{DESTINOS.slice(1, 4).map(d => <Image key={d.nome} source={{ uri: d.foto }} style={s.avatar} />)}</View>
              </View>
            </View>
          </View>
        </ImageBackground>

        <TouchableOpacity style={s.roteiro} activeOpacity={0.9} onPress={() => buscarPais('Grécia')}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&q=80' }} style={s.roteiroImg} />
          <View style={{ flex: 1 }}><Text style={s.tag}>PRÓXIMO ROTEIRO</Text><Text style={s.cardTitulo}>Tour Ilhas Gregas</Text><Text style={s.sub}>7 dias · Roteiro sugerido</Text></View>
          <View style={s.seta}><Ionicons name="chevron-forward" size={16} color={VERDE} /></View>
        </TouchableOpacity>
      </View>

      <View style={s.atalhos}>
        {ATALHOS.map(([ico, lbl, flt]) => (
          <TouchableOpacity key={lbl} style={s.atalho} onPress={() => { setContinente(flt); ir(); }}>
            <View style={s.atalhoIcone}><Ionicons name={ico} size={20} color={VERDE} /></View>
            <Text style={s.atalhoTxt}>{lbl}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[s.rowBetween, { marginTop: 26 }]}>
        <View><Text style={s.tituloSecao}>Destinos Populares</Text><Text style={s.sub}>Lugares selecionados para sua viagem</Text></View>
        <TouchableOpacity onPress={ir}><Text style={s.link}>Ver todos →</Text></TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hList}>
        {Object.entries(CONTINENTES).map(([id, lbl]) => (
          <TouchableOpacity key={id} style={[s.chip, continente === id && s.chipAtivo]} onPress={() => setContinente(id)}>
            <Text style={[s.chipTxt, continente === id && { color: '#FFF' }]}>{lbl}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hList}>
        {DESTINOS.filter(d => continente === 'Todos' || d.regiao === continente).map(d => (
          <TouchableOpacity key={d.nome} style={s.destCard} activeOpacity={0.9} onPress={() => buscarPais(d.pais)}>
            <Image source={{ uri: d.foto }} style={s.destImg} />
            <View style={[s.rowBetween, { marginTop: 8 }]}>
              <View style={{ flex: 1 }}>
                <Text style={s.cardTitulo} numberOfLines={1}>{d.nome}</Text>
                <Text style={s.sub}>{d.pais}</Text>
                <View style={[s.row, { marginTop: 3 }]}><Ionicons name="star" size={12} color="#C49A3A" /><Text style={s.nota}>{d.nota}</Text></View>
              </View>
              <View style={s.seta}><Ionicons name="chevron-forward" size={14} color={VERDE} /></View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={s.gradeBaixo}>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80' }} style={s.inspCard} imageStyle={{ borderRadius: 18 }}>
          <View style={s.inspOverlay}><Text style={s.inspTag}>INSPIRAÇÃO</Text><Text style={s.inspTxt}>“Colecione momentos, não coisas.”</Text></View>
        </ImageBackground>
        <View style={s.mapaCard}>
          <View style={s.mapaIcone}><Ionicons name="earth" size={22} color={VERDE} /></View>
          <Text style={s.cardTitulo}>Explore o Mapa</Text>
          <Text style={s.sub}>Dados reais de {paises.length || 250} países.</Text>
          <TouchableOpacity style={s.mapaBtn} onPress={ir}><Text style={s.link}>Pesquisar →</Text></TouchableOpacity>
        </View>
      </View>

      <View onLayout={e => (yLista.current = e.nativeEvent.layout.y)} style={{ marginTop: 26 }}>
        <Text style={s.tituloSecao}>Todos os Países</Text>
        <Text style={s.sub}>Busque pelo nome do país ou pela capital</Text>
        <View style={s.busca}>
          <Ionicons name="search" size={18} color={VERDE} />
          <TextInput style={s.input} placeholder="Buscar país ou capital..." placeholderTextColor="#99978D" value={busca} onChangeText={setBusca} autoCorrect={false} />
          {!!busca && <TouchableOpacity onPress={() => setBusca('')}><Ionicons name="close-circle" size={18} color={CINZA} /></TouchableOpacity>}
        </View>
        {!carregando && <Text style={s.contagem}>{filtrados.length} países disponíveis</Text>}
      </View>
    </View>
  );

  const vazio = (
    <View style={s.vazio}>
      {carregando ? <ActivityIndicator size="large" color={VERDE} /> : <><Ionicons name="search-outline" size={38} color={VERDE} /><Text style={s.sub}>Nenhum país encontrado.</Text></>}
    </View>
  );

  const renderPais = ({ item }) => (
    <TouchableOpacity style={s.paisCard} activeOpacity={0.85} onPress={() => setBusca(item.nome)}>
      <Image source={{ uri: item.bandeira }} style={s.flag} />
      <View style={{ flex: 1, marginHorizontal: 12, gap: 2 }}>
        <Text style={s.cardTitulo} numberOfLines={1}>{item.nome}</Text>
        <View style={s.row}><Ionicons name="location-outline" size={13} color={CINZA} /><Text style={s.sub}>{item.capital}</Text></View>
        <View style={[s.row, { marginTop: 4 }]}>
          <View style={s.badge}><Text style={s.badgeTxt}>{CONTINENTES[item.regiao] ?? item.regiao}</Text></View>
          <Text style={s.sub}>Pop. {popFmt(item.pop)}</Text>
        </View>
      </View>
      <View style={s.seta}><Ionicons name="chevron-forward" size={15} color={VERDE} /></View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.tela} edges={['top']}>
      <FlatList ref={lista} data={filtrados} keyExtractor={p => p.codigo} renderItem={renderPais} ListHeaderComponent={cabecalho} ListEmptyComponent={vazio} contentContainerStyle={s.lista} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} initialNumToRender={10} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: FUNDO }, lista: { paddingHorizontal: 18, paddingBottom: 34 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 }, rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  circBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: CARD, borderWidth: 1, borderColor: '#E5E0D5', alignItems: 'center', justifyContent: 'center' },
  saudacao: { color: TEXTO, fontSize: 19, fontWeight: '800' }, sub: { color: CINZA, fontSize: 11, marginTop: 2 },
  hero: { height: 305, borderRadius: 26, overflow: 'hidden', borderWidth: 4, borderColor: CARD },
  heroOverlay: { flex: 1, justifyContent: 'space-between', padding: 18, backgroundColor: 'rgba(22,28,20,0.36)' },
  pillEscura: { backgroundColor: 'rgba(37,37,31,0.55)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  pillEscuraTxt: { color: '#E7DDBB', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  clima: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,253,248,0.22)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  climaTxt: { color: CARD, fontSize: 11, fontWeight: '700' },
  heroTitulo: { color: CARD, fontSize: 33, fontWeight: '700' }, heroPais: { color: '#E7DDBB', fontSize: 14, fontWeight: '600' },
  heroDesc: { color: FUNDO, fontSize: 11, lineHeight: 16, marginTop: 6, maxWidth: 260 },
  btnVerde: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: VERDE, paddingHorizontal: 16, paddingVertical: 11, borderRadius: 22 },
  btnVerdeTxt: { color: '#FFF', fontSize: 11, fontWeight: '800' },
  avatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: CARD, marginLeft: -8, backgroundColor: BEGE },
  roteiro: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: CARD, borderRadius: 20, padding: 10, marginTop: -20, marginHorizontal: 12, borderWidth: 1, borderColor: '#E6E0D5', elevation: 3 },
  roteiroImg: { width: 50, height: 50, borderRadius: 14, backgroundColor: BEGE },
  tag: { color: '#85805F', fontSize: 9, fontWeight: '800', letterSpacing: 1 }, cardTitulo: { color: TEXTO, fontSize: 13, fontWeight: '800' },
  seta: { width: 28, height: 28, borderRadius: 14, backgroundColor: BEGE, alignItems: 'center', justifyContent: 'center' },
  atalhos: { flexDirection: 'row', gap: 10, marginTop: 22 },
  atalho: { flex: 1, alignItems: 'center', backgroundColor: CARD, paddingVertical: 12, borderRadius: 18, borderWidth: 1, borderColor: '#EAE5DA', gap: 6 },
  atalhoIcone: { width: 38, height: 38, borderRadius: 19, backgroundColor: BEGE, alignItems: 'center', justifyContent: 'center' },
  atalhoTxt: { color: TEXTO, fontSize: 11, fontWeight: '700' },
  tituloSecao: { color: TEXTO, fontSize: 20, fontWeight: '800' }, link: { color: VERDE, fontSize: 11, fontWeight: '800' },
  hList: { paddingTop: 12, paddingBottom: 4, gap: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: BEGE, borderWidth: 1, borderColor: '#E2DDD1' },
  chipAtivo: { backgroundColor: VERDE, borderColor: VERDE }, chipTxt: { color: TEXTO, fontSize: 11, fontWeight: '700' },
  destCard: { width: 165, backgroundColor: CARD, borderRadius: 20, padding: 8, borderWidth: 1, borderColor: '#E9E3D8' },
  destImg: { width: '100%', height: 125, borderRadius: 14, backgroundColor: BEGE }, nota: { color: TEXTO, fontSize: 10, fontWeight: '700' },
  gradeBaixo: { flexDirection: 'row', gap: 10, marginTop: 22 },
  inspCard: { flex: 1.15, height: 160, borderRadius: 18, overflow: 'hidden' },
  inspOverlay: { flex: 1, justifyContent: 'flex-end', padding: 14, backgroundColor: 'rgba(20,27,22,0.38)' },
  inspTag: { color: '#E7DDBB', fontSize: 8, fontWeight: '800', letterSpacing: 1.2 },
  inspTxt: { color: CARD, fontSize: 13, fontWeight: '700', lineHeight: 18, marginTop: 4 },
  mapaCard: { flex: 1, height: 160, backgroundColor: BEGE, borderRadius: 18, padding: 14, justifyContent: 'space-between', borderWidth: 1, borderColor: '#E0DACD' },
  mapaIcone: { width: 36, height: 36, borderRadius: 18, backgroundColor: CARD, alignItems: 'center', justifyContent: 'center' },
  mapaBtn: { alignSelf: 'flex-start', backgroundColor: CARD, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 14 },
  busca: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 15, backgroundColor: CARD, borderRadius: 24, borderWidth: 1, borderColor: '#E5E0D5', marginTop: 14 },
  input: { flex: 1, color: TEXTO, fontSize: 13 }, contagem: { color: VERDE, fontSize: 11, fontWeight: '800', marginTop: 12, marginBottom: 10 },
  paisCard: { flexDirection: 'row', alignItems: 'center', padding: 11, marginBottom: 10, borderRadius: 18, backgroundColor: CARD, borderWidth: 1, borderColor: '#EAE5DA' },
  flag: { width: 66, height: 46, borderRadius: 9, backgroundColor: BEGE },
  badge: { backgroundColor: BEGE, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginRight: 6 },
  badgeTxt: { color: VERDE, fontSize: 9, fontWeight: '800' }, vazio: { alignItems: 'center', paddingVertical: 35, gap: 10 },
});