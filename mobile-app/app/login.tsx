import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Pantalla Login</Text>
      <Button title="Ir a Home" onPress={() => router.push('/home')} />
      <Button title="Registrarse" onPress={() => router.push('/register')} />
    </View>
  );
}
