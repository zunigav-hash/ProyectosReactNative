import { View, Text } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Bienvenidos a mi app</Text>
      <Text>Estoy aprendiendo React Native</Text>
      <Text>MATIAS ZUÑIGA</Text>
      <Text>MI ESPECIALIDAD ES DESARROLLO DE SOFTWARE</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
