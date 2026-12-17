import { View, Text } from 'react-native';

export default function App() {
  return (
    <View>
      <View>
        <Text>MI PERFIL</Text>
        <Text>Nombre: Matias Zuñiga</Text>
        <Text>Curso: Segundo "E1" BGU</Text>
        <Text>Especialidad: Desarrollo de Software</Text>
      </View>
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
