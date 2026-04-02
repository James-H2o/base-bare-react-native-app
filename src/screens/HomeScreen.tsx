import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Button } from 'react-native';

const HomeScreen = ({ navigation }: any) => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    console.log('HomeScreen has mounted!');
  }, []);

  console.log('The component is rendering. Current count is:', count);

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Hello from the Home Screen! Current Count = {count}</Text>
        <Button title="Increment Count" onPress={() => setCount(count + 1)} />
        <Button
          title="Go to Details"
          onPress={() => navigation.navigate('Details')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
