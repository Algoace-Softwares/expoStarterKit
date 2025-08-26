import React from 'react';
import {Link, Stack} from 'expo-router';
import {StyleSheet, Text, View} from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{title: "Oops! This screen doesn't exist."}} />
      <View style={styles.container}>
        <Link href='/'>
          <Text>Route Not found</Text>
        </Link>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
