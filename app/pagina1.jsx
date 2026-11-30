import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const API = 'https://restcountries.com/v3.1/all?fields=name,flags,region,capital,cca3,translations,population';
const WIKI = 'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&pithumbsize=700&format=json&origin=*&titles=';

const FUNDO = '#FFF3EA';
const LARANJA = '#F26A3D';
const TEXTO = '#1C1C21';
const CINZA = '#6F6F78';

const CONTINENTES = { Todos: 'Todos', Americas: 'Américas', Europe: 'Europa', Asia: 'Ásia', Africa: 'África', Oceania: 'Oceania' };

// As fotos vêm da Wikipedia (grátis, sem chave) pelo título do artigo
const DESTINOS = [
  { wiki: 'Eiffel Tower', nome: 'Torre Eiffel', pais: 'França', codigo: 'FRA', regiao: 'Europe' },
  { wiki: 'Machu Picchu', nome: 'Machu Picchu', pais: 'Peru', codigo: 'PER', regiao: 'Americas' },
  { wiki: 'Taj Mahal', nome: 'Taj Mahal', pais: 'Índia', codigo: 'IND', regiao: 'Asia' },
  { wiki: 'Santorini', nome: 'Santorini', pais: 'Grécia', codigo: 'GRC', regiao: 'Europe' },
  { wiki: 'Christ the Redeemer (statue)', nome: 'Cristo Redentor', pais: 'Brasil', codigo: 'BRA', regiao: 'Americas' },
  { wiki: 'Colosseum', nome: 'Coliseu', pais: 'Itália', codigo: 'ITA', regiao: 'Europe' },
  { wiki: 'Kinkaku-ji', nome: 'Templo Kinkaku-ji', pais: 'Japão', codigo: 'JPN', regiao: 'Asia' },
  { wiki: 'Petra', nome: 'Petra', pais: 'Jordânia', codigo: 'JOR', regiao: 'Asia' },
  { wiki: 'Giza pyramid complex', nome: 'Pirâmides de Gizé', pais: 'Egito', codigo: 'EGY', regiao: 'Africa' },
  { wiki: 'Table Mountain', nome: 'Table Mountain', pais: 'África do Sul', codigo: 'ZAF', regiao: 'Africa' },
  { wiki: 'Sydney Opera House', nome: 'Opera House', pais: 'Austrália', codigo: 'AUS', regiao: 'Oceania' },
  { wiki: 'Statue of Liberty', nome: 'Estátua da Liberdade', pais: 'Estados Unidos', codigo: 'USA', regiao: 'Americas' },
];

const COLAGEM = [{ height: 190, marginTop: 36 }, { height: 240 }, { height: 190, marginTop: 36 }];
const limpar = (t = '') => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const populacao = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',')} mi` : `${Math.round(n / 1e3)} mil`);

const Foto = ({ uri, style }) =>
  uri ? (
    <Image source={{ uri }} style={style} />
  ) : (
    <View style={[style, s.semFoto]}><Ionicons name="image-outline" size={28} color="#D9A98C" /></View>
  );

export default function Home() {
  const router = useRouter();
  const lista = useRef(null);
  const yLista = useRef(0);
  const [paises, setPaises] = useState([]);
  const [fotos, setFotos] = useState({});
  const [status, setStatus] = useState('carregando'); // carregando | ok | erro
  const [busca, setBusca] = useState('');
  const [continente, setContinente] = useState('Todos');

  const carregar = () => {
    setStatus('carregando');
    fetch(API)
      .then((r) => r.json())
      .then((dados) => {
        setPaises(
          dados
            .map((p) => ({
              codigo: p.cca3,
              nome: p.translations?.por?.common ?? p.name.common,
              original: p.name.common,
              capital: p.capital?.[0] ?? 'Sem capital',
              regiao: p.region,
              bandeira: p.flags?.png,
              pop: p.population,
            }))
            .sort((a, b) => a.nome.localeCompare(b.nome, 'pt'))
        );
        setStatus('ok');
      })
      .catch(() => setStatus('erro'));
  };

  useEffect(() => {
    carregar();
    fetch(WIKI + encodeURIComponent(DESTINOS.map((d) => d.wiki).join('|')))
      .then((r) => r.json())
      .then((j) => setFotos(Object.fromEntries(Object.values(j.query.pages).map((p) => [p.title, p.thumbnail?.source]))))
      .catch(() => {});
  }, []);

  const filtrados = useMemo(() => {
    const termo = limpar(busca.trim());
    return paises.filter(
      (p) => (continente === 'Todos' || p.regiao === continente) && [p.nome, p.original, p.capital].some((t) => limpar(t).includes(termo))
    );
  }, [paises, busca, continente]);

  const abrir = (codigo) => router.push({ pathname: '/pagina2', params: { codigo } }); // ajuste para sua página 2
  const irParaLista = () => lista.current?.scrollToOffset({ offset: yLista.current, animated: true });

  const cabecalho = (
    <View>
      <View style={s.topo}>
        <View style={s.logo}>
          <View style={s.logoIcone}><Ionicons name="airplane" size={16} color="#FFF" /></View>
          <Text style={s.logoTexto}>Mundo Afora</Text>
        </View>
        <TouchableOpacity style={s.iconeBtn} onPress={irParaLista}>
          <Ionicons name="search" size={18} color={TEXTO} />
        </TouchableOpacity>
      </View>

      <Text style={s.titulo}>
        Descubra as maravilhas <Text style={{ color: LARANJA }}>ocultas</Text> do mundo
      </Text>
      <Text style={s.subtitulo}>Encontre destinos incríveis e planeje sua próxima aventura em poucos toques.</Text>
      <TouchableOpacity style={s.cta} onPress={irParaLista} activeOpacity={0.85}>
        <Text style={s.ctaTexto}>Planejar viagem</Text>
        <Ionicons name="arrow-forward" size={16} color="#FFF" />
      </TouchableOpacity>

      <View style={s.colagem}>
        {DESTINOS.slice(0, 3).map((d, i) => (
          <Foto key={d.wiki} uri={fotos[d.wiki]} style={[s.colagemFoto, COLAGEM[i]]} />
        ))}
      </View>

      <Text style={s.secao}>Destinos em destaque</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.sangria} contentContainerStyle={s.sangriaConteudo}>
        {Object.entries(CONTINENTES).map(([id, label]) => (
          <TouchableOpacity key={id} style={[s.chip, continente === id && s.chipAtivo]} onPress={() => setContinente(id)}>
            <Text style={[s.chipTexto, continente === id && { color: '#FFF' }]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.sangria} contentContainerStyle={s.sangriaConteudo}>
        {DESTINOS.filter((d) => continente === 'Todos' || d.regiao === continente).map((d) => (
          <TouchableOpacity key={d.wiki} style={s.destino} activeOpacity={0.9} onPress={() => abrir(d.codigo)}>
            <Foto uri={fotos[d.wiki]} style={s.destinoFoto} />
            <Text style={s.destinoNome} numberOfLines={1}>{d.nome}</Text>
            <Text style={s.cinza}>{d.pais}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View onLayout={(e) => (yLista.current = e.nativeEvent.layout.y)}>
        <Text style={s.secao}>Explorar países</Text>
        <View style={s.busca}>
          <Ionicons name="search" size={18} color={LARANJA} />
          <TextInput style={s.input} placeholder="Buscar país ou capital" placeholderTextColor="#A5A5AD" value={busca} onChangeText={setBusca} autoCorrect={false} />
        </View>
        {status === 'ok' && <Text style={[s.cinza, { marginVertical: 12 }]}>{filtrados.length} países</Text>}
      </View>
    </View>
  );

  const vazio = (
    <View style={s.estado}>
      {status === 'carregando' ? (
        <ActivityIndicator size="large" color={LARANJA} />
      ) : (
        <>
          <Ionicons name={status === 'erro' ? 'cloud-offline-outline' : 'search-outline'} size={44} color={LARANJA} />
          <Text style={s.cinza}>{status === 'erro' ? 'Não foi possível carregar.' : 'Nenhum país encontrado.'}</Text>
          {status === 'erro' && (
            <TouchableOpacity onPress={carregar}><Text style={s.link}>Tentar novamente</Text></TouchableOpacity>
          )}
        </>
      )}
    </View>
  );

  const renderPais = ({ item }) => (
    <TouchableOpacity style={s.card} activeOpacity={0.85} onPress={() => abrir(item.codigo)}>
      <Image source={{ uri: item.bandeira }} style={s.flag} />
      <View style={s.info}>
        <Text style={s.nome} numberOfLines={1}>{item.nome}</Text>
        <Text style={s.cinza}>📍 {item.capital}</Text>
        <View style={s.linha}>
          <View style={s.badge}><Text style={s.badgeTexto}>{CONTINENTES[item.regiao] ?? item.regiao}</Text></View>
          <Text style={s.cinza}>👥 {populacao(item.pop)}</Text>
        </View>
      </View>
      <View style={s.seta}><Ionicons name="chevron-forward" size={16} color="#FFF" /></View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.tela} edges={['top']}>
      <FlatList
        ref={lista}
        data={filtrados}
        keyExtractor={(p) => p.codigo}
        renderItem={renderPais}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={vazio}
        contentContainerStyle={s.lista}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: FUNDO },
  lista: { paddingHorizontal: 20, paddingBottom: 40 },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  logo: { flexDirection: 'row', alignItems: 'center' },
  logoIcone: { width: 30, height: 30, borderRadius: 15, backgroundColor: LARANJA, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  logoTexto: { color: TEXTO, fontSize: 17, fontWeight: '800' },
  iconeBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  titulo: { color: TEXTO, fontSize: 34, fontWeight: '800', lineHeight: 40, marginTop: 20 },
  subtitulo: { color: CINZA, fontSize: 15, lineHeight: 22, marginTop: 12 },
  cta: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: LARANJA, paddingHorizontal: 22, height: 48, borderRadius: 24, marginTop: 20 },
  ctaTexto: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  colagem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 28 },
  colagemFoto: { flex: 1, borderRadius: 18 },
  semFoto: { backgroundColor: '#F6DFCF', alignItems: 'center', justifyContent: 'center' },
  secao: { color: TEXTO, fontSize: 24, fontWeight: '800', marginTop: 36, marginBottom: 14 },
  sangria: { marginHorizontal: -20, flexGrow: 0 },
  sangriaConteudo: { paddingHorizontal: 20, paddingBottom: 4 },
  chip: { height: 36, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 18, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#F0D9CB', marginRight: 8 },
  chipAtivo: { backgroundColor: LARANJA, borderColor: LARANJA },
  chipTexto: { color: TEXTO, fontWeight: '600', fontSize: 13 },
  destino: { width: 230, marginRight: 14, marginTop: 14 },
  destinoFoto: { width: 230, height: 290, borderRadius: 22 },
  destinoNome: { color: TEXTO, fontSize: 17, fontWeight: '700', marginTop: 10 },
  busca: { flexDirection: 'row', alignItems: 'center', height: 50, paddingHorizontal: 16, borderRadius: 25, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#F0D9CB' },
  input: { flex: 1, color: TEXTO, fontSize: 15, marginLeft: 10 },
  cinza: { color: CINZA, fontSize: 13 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 12, borderRadius: 20, backgroundColor: '#FFF', shadowColor: '#C9825A', shadowOpacity: 0.15, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  flag: { width: 72, height: 50, borderRadius: 10, backgroundColor: '#F6DFCF' },
  info: { flex: 1, marginHorizontal: 14, gap: 3 },
  nome: { color: TEXTO, fontSize: 17, fontWeight: '700' },
  linha: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  badge: { backgroundColor: '#FFE6DA', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginRight: 10 },
  badgeTexto: { color: LARANJA, fontSize: 11, fontWeight: 'bold' },
  seta: { width: 28, height: 28, borderRadius: 14, backgroundColor: LARANJA, alignItems: 'center', justifyContent: 'center' },
  estado: { alignItems: 'center', paddingVertical: 50, gap: 12 },
  link: { color: LARANJA, fontWeight: 'bold', fontSize: 14 },
});