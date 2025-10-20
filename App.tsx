import { ScrollView, View, Text, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
        {/* Header */}
        <View className="bg-blue-600 h-40 items-center justify-end pb-16">
          <Text className="text-white text-2xl font-bold">Mi Perfil</Text>
        </View>

                {/* Avatar + Nombre (centrados) */}
                <View className="items-center -mt-12">
                  <View style={{ width: 96, height: 96, borderRadius: 48, overflow: 'hidden', borderWidth: 3, borderColor: '#ffffff' }}>
                    <Image
                      source={require('./assets/images/perfil.png.jpeg')}
                      style={{ width: '100%', height: '100%' }}
                      accessibilityLabel="Avatar de Samuel"
                      resizeMode="cover"
                    />
                  </View>

                  <View className="items-center mt-4">
                    <Text style={{ textAlign: 'center' }} className="text-3xl font-bold text-gray-900">
                      Johan Samuel Castillo Torres
                    </Text>
                    <Text style={{ textAlign: 'center' }} className="text-lg text-gray-600 mt-1">
                      Cursando tecnólogo en Programación de Software
                    </Text>
                  </View>
                </View>

  {/* Info de contacto */}
  <View style={{ width: '90%' }} className="mx-5 mt-6 bg-gray-50 rounded-xl p-5">
          <View className="flex-row items-center mb-4">
            <Text className="text-2xl mr-3">✉️</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Email</Text>
              <Text className="text-base text-gray-900 font-medium">
                j.ssxmu.l@gmail.com
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mb-4">
            <Text className="text-2xl mr-3">📱</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Teléfono</Text>
              <Text className="text-base text-gray-900 font-medium">
                +57 322 7314673

              </Text>
            </View>
          </View>

          <View className="flex-row items-center">
            <Text className="text-2xl mr-3">📌</Text>
            <View className="flex-1">
              <Text className="text-sm text-gray-600">Ubicación</Text>
              <Text className="text-base text-gray-900 font-medium">
              Cll 26 A S # 24 G 42
              </Text>
            </View>
          </View>
        </View>

  {/* Sobre mí */}
  <View style={{ width: '90%' }} className="mx-5 mt-6 mb-10 bg-white rounded-xl p-5 border border-gray-200">
          <View className="flex-row items-center mb-3">
            <Text className="text-2xl mr-3">👤</Text>
            <Text className="text-xl font-bold text-gray-900">Sobre Mí</Text>
          </View>
          <Text className="text-base text-gray-600 leading-6">
           Soy una persona amable, comprensible y parchada. Cuento con un técnico en
              análisis y desarrollo de software.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
