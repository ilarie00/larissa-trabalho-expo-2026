import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ImageBackground, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const VERDE = '#454B2B', FUNDO = '#F5F2EB', TEXTO = '#25251F', CINZA = '#77766D';
const API = 'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3,translations';

const PAISES_PADRAO = [
  { codigo: 'BRA', nome: 'Brasil', capital: 'Brasília', regiao: 'Americas', bandeira: 'https://flagcdn.com/w320/br.png', populacao: 212559417 },
  { codigo: 'FRA', nome: 'França', capital: 'Paris', regiao: 'Europe', bandeira: 'https://flagcdn.com/w320/fr.png', populacao: 68170228 },
  { codigo: 'JPN', nome: 'Japão', capital: 'Tóquio', regiao: 'Asia', bandeira: 'https://flagcdn.com/w320/jp.png', populacao: 124517000 },
  { codigo: 'ITA', nome: 'Itália', capital: 'Roma', regiao: 'Europe', bandeira: 'https://flagcdn.com/w320/it.png', populacao: 58989749 },
  { codigo: 'USA', nome: 'Estados Unidos', capital: 'Washington, D.C.', regiao: 'Americas', bandeira: 'https://flagcdn.com/w320/us.png', populacao: 334914895 },
  { codigo: 'PER', nome: 'Peru', capital: 'Lima', regiao: 'Americas', bandeira: 'https://flagcdn.com/w320/pe.png', populacao: 34350244 },
];

export default function Home() {
  const router = useRouter();
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch(API)
      .then(res => { if (!res.ok) throw new Error('Erro'); return res.json(); })
      .then(dados => setPaises(dados.map(p => ({
        codigo: p.cca3,
        nome: p.translations?.por?.common || p.name.common,
        capital: p.capital?.[0] || 'Sem capital',
        regiao: p.region,
        bandeira: p.flags?.png,
        populacao: p.population
      })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'))))
      .catch(() => setPaises(PAISES_PADRAO))
      .finally(() => setCarregando(false));
  }, []);

  const selecionados = ['BRA', 'FRA', 'JPN', 'ITA', 'USA', 'PER']
    .map(c => paises.find(p => p.codigo === c)).filter(Boolean);
  const listaExibida = selecionados.length > 0 ? selecionados : PAISES_PADRAO;
  const navegar = () => router.push('/pagina2');

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.topo}>
          <View style={s.logo}>
            <View style={s.logoIcone}><Ionicons name="airplane" size={19} color="#FFF" /></View>
            <Text style={s.logoTexto}>MUNDO AFORA</Text>
          </View>
          <TouchableOpacity onPress={navegar} style={s.menu}>
            <Ionicons name="menu-outline" size={25} color={TEXTO} />
          </TouchableOpacity>
        </View>

        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200' }}
          style={s.hero} imageStyle={s.heroImagem}>
          <View style={s.sombra}>
            <Text style={s.miniTitulo}>DESCUBRA O MUNDO</Text>
            <Text style={s.titulo}>Viaje mais.{'\n'}Viva histórias.</Text>
            <Text style={s.descricao}>Descubra países, culturas e lugares incríveis. Explore informações de todo o mundo em um só lugar.</Text>
            <TouchableOpacity style={s.botao} onPress={navegar}>
              <Text style={s.botaoTexto}>EXPLORAR DESTINOS</Text>
              <Ionicons name="arrow-forward" size={17} color="#FFF" />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <View style={s.beneficios}>
          {[
            ['globe-outline', 'Destinos', 'Lugares do mundo inteiro'],
            ['compass-outline', 'Descobertas', 'Culturas e experiências'],
            ['heart-outline', 'Inspiração', 'Sua próxima aventura']
          ].map(([icone, titulo, texto]) => (
            <View style={s.beneficio} key={titulo}>
              <Ionicons name={icone} size={23} color={VERDE} />
              <Text style={s.beneficioTitulo}>{titulo}</Text>
              <Text style={s.beneficioTexto}>{texto}</Text>
            </View>
          ))}
        </View>

        <View style={s.secao}>
          <Text style={s.etiqueta}>CONHEÇA A TECNOLOGIA</Text>
          <Text style={s.secaoTitulo}>De onde vêm as informações?</Text>
          <Text style={s.texto}>Este projeto utiliza a Rest Countries API, uma API gratuita que disponibiliza informações sobre países do mundo inteiro.</Text>
          <View style={s.apiCard}>
            <View style={s.apiCabecalho}>
              <View style={s.apiIcone}><Ionicons name="globe-outline" size={27} color={VERDE} /></View>
              <View style={{ flex: 1 }}>
                <Text style={s.apiNome}>REST COUNTRIES API</Text>
                <Text style={s.apiSub}>Informações de todo o planeta</Text>
              </View>
            </View>
            <Text style={s.apiDescricao}>Uma fonte de dados que permite consultar informações geográficas, demográficas e culturais dos países.</Text>
            {['Consulta gratuita', 'Dados atualizados pela API', 'Informações de diversos países'].map(item => (
              <View style={s.apiLinha} key={item}>
                <Ionicons name="checkmark-circle" size={17} color={VERDE} />
                <Text style={s.apiItem}>{item}</Text>
              </View>
            ))}
            <Text style={s.endereco}>restcountries.com/v3.1/all</Text>
          </View>
        </View>

        <View style={s.secao}>
          <Text style={s.etiqueta}>INFORMAÇÕES DISPONÍVEIS</Text>
          <Text style={s.secaoTitulo}>O que a API fornece?</Text>
          <View style={s.grade}>
            {[
              ['flag-outline', 'Bandeiras', 'Imagens dos países'],
              ['business-outline', 'Capitais', 'Cidades principais'],
              ['people-outline', 'População', 'Dados demográficos'],
              ['earth-outline', 'Continentes', 'Localização geográfica']
            ].map(([icone, titulo, texto]) => (
              <View style={s.dadoCard} key={titulo}>
                <Ionicons name={icone} size={25} color={VERDE} />
                <Text style={s.dadoTitulo}>{titulo}</Text>
                <Text style={s.dadoTexto}>{texto}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={s.secao}>
          <View style={s.secaoLinha}>
            <View style={{ flex: 1 }}>
              <Text style={s.etiqueta}>CONSULTA REAL À API</Text>
              <Text style={s.secaoTitulo}>Explore alguns países</Text>
            </View>
            <TouchableOpacity onPress={navegar} accessibilityLabel="Ver todos os países">
              <Ionicons name="arrow-forward-circle-outline" size={27} color={VERDE} />
            </TouchableOpacity>
          </View>

          {carregando ? (
            <ActivityIndicator color={VERDE} size="large" style={{ margin: 25 }} />
          ) : (
            <>
              <Text style={s.texto}>
                Estes são alguns exemplos dos dados recebidos diretamente da Rest Countries.
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={s.listaPaises}
              >
                {listaExibida.map(p => (
                  <View style={s.paisCard} key={p.codigo}>
                    <Image
                      source={{ uri: p.bandeira }}
                      style={s.bandeira}
                      resizeMode="cover"
                    />
                    <Text style={s.paisNome} numberOfLines={1}>
                      {p.nome}
                    </Text>
                    <Text style={s.paisInfo} numberOfLines={1}>
                      {p.capital} · {p.regiao}
                    </Text>
                    <Text style={s.paisInfo}>
                      População: {(p.populacao ?? 0).toLocaleString('pt-BR')}
                    </Text>
                  </View>
                ))}
              </ScrollView>

              <Text style={s.total}>
                {paises.length} registros recebidos da API
              </Text>
            </>
          )}
        </View>

        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200' }}
          style={s.final} imageStyle={s.finalImagem}>
          <View style={s.finalSombra}>
            <Text style={s.finalEtiqueta}>SUA PRÓXIMA AVENTURA</Text>
            <Text style={s.finalTitulo}>Vamos explorar?</Text>
            <Text style={s.finalTexto}>Conheça os países e encontre seu próximo destino com o Mundo Afora.</Text>
            <TouchableOpacity style={s.finalBotao} onPress={navegar}>
              <Text style={s.finalBotaoTexto}>COMEÇAR A EXPLORAR</Text>
              <Ionicons name="arrow-forward" size={17} color={TEXTO} />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <Text style={s.rodape}>MUNDO AFORA · SEU GUIA PELO MUNDO</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: FUNDO },
  topo: { height: 67, paddingHorizontal: 21, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  logoIcone: { width: 36, height: 36, borderRadius: 18, backgroundColor: VERDE, alignItems: 'center', justifyContent: 'center' },
  logoTexto: { color: TEXTO, fontSize: 15, fontWeight: '800', letterSpacing: 1.5 },
  menu: { padding: 6 },
  hero: { height: 440, marginHorizontal: 14, borderRadius: 17, overflow: 'hidden', justifyContent: 'flex-end' },
  heroImagem: { borderRadius: 17 },
  sombra: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: 'rgba(15,22,20,0.34)' },
  miniTitulo: { color: '#E7DDBB', fontSize: 10, fontWeight: '800', letterSpacing: 2.5 },
  titulo: { color: '#FFFDF7', fontSize: 43, lineHeight: 48, fontWeight: '500', marginTop: 13 },
  descricao: { color: '#F5F2EB', fontSize: 13, lineHeight: 21, marginTop: 13, maxWidth: 285 },
  botao: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: VERDE, borderRadius: 25, paddingHorizontal: 19, paddingVertical: 13, marginTop: 22 },
  botaoTexto: { color: '#FFF', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  beneficios: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15, paddingVertical: 24, marginTop: 7, borderBottomWidth: 1, borderBottomColor: '#E6E0D5' },
  beneficio: { flex: 1, alignItems: 'center', paddingHorizontal: 3 },
  beneficioTitulo: { color: TEXTO, fontSize: 12, fontWeight: '800', marginTop: 8 },
  beneficioTexto: { color: CINZA, fontSize: 9, textAlign: 'center', marginTop: 4, lineHeight: 14 },
  secao: { paddingHorizontal: 20, marginTop: 34 },
  etiqueta: { color: '#85805F', fontSize: 9, fontWeight: '800', letterSpacing: 1.8 },
  secaoTitulo: { color: TEXTO, fontSize: 25, lineHeight: 30, fontWeight: '500', marginTop: 7, marginBottom: 10 },
  texto: { color: CINZA, fontSize: 13, lineHeight: 21 },
  apiCard: { backgroundColor: '#EAE6DC', borderRadius: 17, padding: 18, marginTop: 17 },
  apiCabecalho: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  apiIcone: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F8F6F0', alignItems: 'center', justifyContent: 'center' },
  apiNome: { color: TEXTO, fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  apiSub: { color: CINZA, fontSize: 10, marginTop: 4 },
  apiDescricao: { color: CINZA, fontSize: 12, lineHeight: 19, marginTop: 15, marginBottom: 10 },
  apiLinha: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  apiItem: { color: TEXTO, fontSize: 12 },
  endereco: { color: VERDE, fontSize: 11, fontWeight: '800', marginTop: 17 },
  grade: { flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginTop: 9 },
  dadoCard: { width: '48%', flexGrow: 1, minHeight: 115, backgroundColor: '#EAE6DC', borderRadius: 15, padding: 15, justifyContent: 'center', gap: 7 },
  dadoTitulo: { color: TEXTO, fontSize: 14, fontWeight: '800' },
  dadoTexto: { color: CINZA, fontSize: 11 },
  secaoLinha: { flexDirection: 'row', alignItems: 'center' },
  listaPaises: { gap: 12, paddingVertical: 15, paddingRight: 20 },
  paisCard: { width: 175, backgroundColor: '#FFFDF8', borderRadius: 15, padding: 10, borderWidth: 1, borderColor: '#EAE5DA' },
  bandeira: { width: '100%', height: 100, borderRadius: 10, backgroundColor: '#EAE6DC', resizeMode: 'cover' },
  paisNome: { color: TEXTO, fontSize: 14, fontWeight: '800', marginTop: 11 },
  paisInfo: { color: CINZA, fontSize: 10, marginTop: 5 },
  total: { color: VERDE, fontSize: 11, fontWeight: '800', textAlign: 'center', marginTop: 2 },
  final: { marginHorizontal: 14, marginTop: 38, minHeight: 290, borderRadius: 17, overflow: 'hidden', justifyContent: 'center' },
  finalImagem: { borderRadius: 17 },
  finalSombra: { flex: 1, justifyContent: 'center', padding: 23, backgroundColor: 'rgba(20,27,22,0.43)' },
  finalEtiqueta: { color: '#E8DDBA', fontSize: 9, fontWeight: '800', letterSpacing: 1.8 },
  finalTitulo: { color: '#FFFDF7', fontSize: 31, fontWeight: '500', marginTop: 9 },
  finalTexto: { color: '#F5F2EB', fontSize: 12, lineHeight: 19, marginTop: 8, maxWidth: 260 },
  finalBotao: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F5F2EB', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 13, marginTop: 18 },
  finalBotaoTexto: { color: TEXTO, fontSize: 9, fontWeight: '900', letterSpacing: 0.7 },
  rodape: { color: '#929083', textAlign: 'center', fontSize: 9, fontWeight: '800', letterSpacing: 1.5, marginVertical: 25 }
});