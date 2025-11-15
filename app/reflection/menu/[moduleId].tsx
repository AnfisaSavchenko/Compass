import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { useFonts } from 'expo-font';
import { MODULES, ReflectionModule } from '@/types/reflection';
import { loadReflectionData, loadPartnerNames, PartnerNames } from '@/utils/storage';
import { Ionicons } from '@expo/vector-icons';

export default function ModuleMenuScreen() {
  const router = useRouter();
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const [module, setModule] = useState<ReflectionModule | null>(null);
  const [sectionProgress, setSectionProgress] = useState<{ [key: string]: { answered: number; total: number } }>({});
  const [partnerNames, setPartnerNames] = useState<PartnerNames | null>(null);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../../../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../../../assets/fonts/Inter-Regular.ttf'),
  });

  const loadProgress = async () => {
    const foundModule = MODULES.find((m) => m.id === moduleId);
    if (foundModule && foundModule.sections) {
      setModule(foundModule);

      const data = await loadReflectionData();
      const moduleData = data[foundModule.id] || {};

      const names = await loadPartnerNames();
      setPartnerNames(names);

      const progress: { [key: string]: { answered: number; total: number } } = {};

      foundModule.sections.forEach((section) => {
        const totalPrompts = section.prompts.length;
        const answeredPrompts = section.prompts.filter(
          (prompt) => moduleData[prompt.id] && moduleData[prompt.id].trim().length > 0
        ).length;

        progress[section.id] = {
          answered: answeredPrompts,
          total: totalPrompts,
        };
      });

      setSectionProgress(progress);
    }
  };

  const replacePartnerNames = (title: string): string => {
    if (!partnerNames) return title;
    return title
      .replace('{partner1}', partnerNames.partner1)
      .replace('{partner2}', partnerNames.partner2);
  };

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [moduleId])
  );

  if (!fontsLoaded || !module || !module.sections) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#212121" />
          </Pressable>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>{replacePartnerNames(module.title)}</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {module.sections.map((section) => {
            const progress = sectionProgress[section.id] || { answered: 0, total: section.prompts.length };
            const progressText = `${progress.answered} / ${progress.total} completed`;

            return (
              <Pressable
                key={section.id}
                style={({ pressed }) => [
                  styles.sectionCard,
                  pressed && styles.sectionCardPressed,
                ]}
                onPress={() => router.push(`/reflection/section/${moduleId}/${section.id}`)}
              >
                <View style={styles.sectionContent}>
                  <View style={styles.sectionTextContainer}>
                    <Text style={styles.sectionTitle}>{section.title}</Text>
                    <Text style={styles.progressText}>{progressText}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#212121" />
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F5F2',
    borderWidth: 2,
    borderColor: '#212121',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    opacity: 0.6,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontFamily: 'Lora-Regular',
    fontSize: 22,
    color: '#212121',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  sectionCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  sectionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  sectionTitle: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#212121',
    marginBottom: 6,
  },
  progressText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#212121',
    opacity: 0.6,
  },
});
