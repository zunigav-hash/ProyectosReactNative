import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido a mi institucion educativa presiona los botones siguientes</Text>

      <Button
        title="OFERTA ACADEMICA"
        onPress={() => Alert.alert('Los precios son los siguientes: 500$ por 4 meses y 1000$ por año')}
      />
      <Button
        title="HORARIOS"
        onPress={() => Alert.alert('De lunes a viernes 4am - 7pm','De sabado a domingo 3pm - 7pm')}
      />
      <Button
        title="CONTACTOS"
        onPress={() => Alert.alert('Director general:Victor Ortiz 09345686','Profesor encargado: Javier Japon 098765432')}
      />
    </View>
  );
}

