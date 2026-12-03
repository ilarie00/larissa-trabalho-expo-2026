import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

const VERDE = '#454B2B';
const CINZA = '#77766D';
const FUNDO_BARRA = '#FFFDF8';
const BORDA = '#E5E0D5';

export default function App() {
  return (
    <GluestackUIProvider mode="dark">
      <Tabs
        initialRouteName="pagina1"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: VERDE,
          tabBarInactiveTintColor: CINZA,
          tabBarStyle: {
            backgroundColor: FUNDO_BARRA,
            borderTopColor: BORDA,
            borderTopWidth: 1,
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          },
        }}
      >
        <Tabs.Screen
          name="pagina1"
          options={{
            title: 'Início',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'home' : 'home-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="pagina2"
          options={{
            title: 'Destinos',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'compass' : 'compass-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="pagina3"
          options={{
            title: 'Geopolítica',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'globe' : 'globe-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />

        {/* Esconde a rota index padrão do Expo Router da barra de abas */}
        <Tabs.Screen
          name="index"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </GluestackUIProvider>
  );
}