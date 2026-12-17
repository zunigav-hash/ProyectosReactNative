import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>MI AGENDA PERSONAL</Text>
      <Text>AUTOO: MATIAS ZUÑIGA</Text>

      <Button
        title="ANIMES"
        onPress={() => Alert.alert('Se estan viendo los siguientes animes: Jojos, gurren lagan, evangelion, cyberpunk')}
      />
      <Button
        title="VIDEOJUEGOS"
        onPress={() => Alert.alert('SE JUEGAN: ROBLOX, EMULADORES')}
      />
      <Button
        title="AMIGOS"
        onPress={() => Alert.alert('EMERSON, TAMAYO, VASQUEZ, PORTILLA, JACK')}
      />
    </View>
  );
}

