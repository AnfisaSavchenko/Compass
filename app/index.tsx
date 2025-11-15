import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import CompassGraphic from '@/components/CompassGraphic';
import { isSetupCompleted } from '@/utils/storage';

export default function WelcomeScreen() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
  });

  useEffect(() => {
    const checkSetup = async () => {
      const completed = await isSetupCompleted();
      if (completed) {
        router.replace('/hub');
      } else {
        setIsChecking(false);
      }
    };
    checkSetup();
  }, [router]);

  if (!fontsLoaded || isChecking) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Hi!</Text>
        <Text style={styles.title}>Welcome to Taskflow.</Text>

        <View style={styles.graphicContainer}>
          <CompassGraphic size={180} />
        </View>

        <Text style={styles.description}>
          We&apos;ve made a guide that will help you and your partner talk through the year 2025 and plan the next one together. It will be fun, a bit sad, sometimes a little heavy. The new year is coming, and right now is a moment for reflection — and for finding plenty of reasons to say thank you to each other again.
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.push('/setup')}
      >
        <Text style={styles.buttonText}>Begin</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5F2',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Lora-Regular',
    fontSize: 32,
    color: '#212121',
    textAlign: 'center',
    marginBottom: 4,
  },
  graphicContainer: {
    marginVertical: 40,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    color: '#212121',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 30,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#212121',
    fontWeight: '600',
  },
});
