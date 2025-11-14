import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useFonts } from 'expo-font';
import { MODULES, ReflectionData } from '@/types/reflection';
import { loadReflectionData, getModuleProgress } from '@/utils/storage';
import ProgressCircle from '@/components/ProgressCircle';

export default function ReflectionHub() {
  const router = useRouter();
  const [reflectionData, setReflectionData] = useState<ReflectionData>({});

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
  });

  const loadData = async () => {
    const data = await loadReflectionData();
    setReflectionData(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Reflection hub.</Text>
          <Text style={styles.subtitle}>Take your time, reflection is a process.</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {MODULES.map((module) => {
            const progress = getModuleProgress(
              reflectionData,
              module.id,
              module.prompts.length
            );

            return (
              <Pressable
                key={module.id}
                style={({ pressed }) => [
                  styles.moduleCard,
                  pressed && styles.moduleCardPressed,
                ]}
                onPress={() => router.push(`/reflection/${module.id}`)}
              >
                <View style={styles.moduleContent}>
                  <Text style={styles.moduleTitle}>{module.title}</Text>
                  <ProgressCircle progress={progress} size={60} />
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F5F2',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8F5F2',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontFamily: 'Lora-Regular',
    fontSize: 32,
    color: '#212121',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#212121',
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 40,
  },
  moduleCard: {
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  moduleCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  moduleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moduleTitle: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#212121',
    flex: 1,
    marginRight: 16,
  },
});
