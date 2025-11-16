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
import { loadReflectionData, getModuleProgress, getTotalPromptsForModule, loadPartnerNames, PartnerNames, are2026ModulesComplete } from '@/utils/storage';
import ProgressCircle from '@/components/ProgressCircle';
import SparkleButton from '@/components/SparkleButton';
import LetterToSantaModal from '@/components/LetterToSantaModal';

export default function ReflectionHub() {
  const router = useRouter();
  const [reflectionData, setReflectionData] = useState<ReflectionData>({});
  const [partnerNames, setPartnerNames] = useState<PartnerNames | null>(null);
  const [show2026Complete, setShow2026Complete] = useState(false);
  const [showSantaModal, setShowSantaModal] = useState(false);
  const [santaLetter, setSantaLetter] = useState('');
  const [isGeneratingLetter, setIsGeneratingLetter] = useState(false);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
  });

  const loadData = async () => {
    const data = await loadReflectionData();
    setReflectionData(data);
    const names = await loadPartnerNames();
    setPartnerNames(names);
    const is2026Complete = await are2026ModulesComplete();
    setShow2026Complete(is2026Complete);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const replacePartnerNames = (title: string): string => {
    if (!partnerNames) return title;
    return title
      .replace('{partner1}', partnerNames.partner1)
      .replace('{partner2}', partnerNames.partner2);
  };

  const generateLetterToSanta = async () => {
    if (!partnerNames) return;

    setShowSantaModal(true);
    setIsGeneratingLetter(true);

    try {
      const NEWELL_API_URL = process.env.EXPO_PUBLIC_NEWELL_API_URL || 'https://newell.fastshot.ai';
      const PROJECT_ID = process.env.EXPO_PUBLIC_PROJECT_ID || 'c8ae8473-b358-4974-ba66-f77721d27218';

      // Gather all 2026 answers
      const partner1Answers = reflectionData['partner1-2026'] || {};
      const partner2Answers = reflectionData['partner2-2026'] || {};
      const togetherAnswers = reflectionData['together-2026'] || {};

      const prompt = `You are writing a beautiful "Letter to Santa" for a couple named ${partnerNames.partner1} and ${partnerNames.partner2}. They have completed their 2026 reflections together, and your letter should celebrate their partnership and shared hopes for the year ahead.

CORE TONE AND STYLE:
- The primary feeling must be **love, support, and hope**
- Warm, clever, and affectionate—like a high-end greeting card
- Smart and sweet, with minimal irony or sarcasm
- Focus on the beauty of their partnership and how they'll support each other

IMPORTANT INSTRUCTIONS:

1. **Highlight Their Partnership:** Analyze their answers and weave them together to showcase:
   - How they plan to support each other through challenges
   - Their shared dreams and adventures
   - Their collective hopes for their relationship's future
   - The strength they draw from being a team

2. **Balance Epic and Everyday:** Acknowledge both their big dreams and small daily moments. Find the beauty in how they complement each other.
   Example: "Your goals seem split between the epic and the everyday—from tackling a marathon to finally conquering that TV series. What matters is you're facing it all together."

3. **Use Wit Sparingly:** Humor should be charming and light-hearted, not the main focus. A single clever aside is enough.
   Example: "(A well-stocked pantry wouldn't hurt, either.)" or "It looks like your biggest hurdles will be your own two feet and the TV remote."

4. **Emphasize Togetherness:** The letter should make it clear that their greatest strength is their commitment to each other. Frame challenges as opportunities to support one another.

5. **Close with Love:** End with their names, a festive emoji (🎄), and a heartfelt closing that emphasizes hope and partnership.
   Example: "We're heading into the new year feeling hopeful and ready for whatever comes next, as long as we're a team. That's our only real wish."

6. **Keep it Concise:** 3-4 well-crafted paragraphs. Every sentence should feel meaningful.

Here are their reflections:

${partnerNames.partner1}'s Goals for 2026:
${Object.entries(partner1Answers).map(([key, value]) => `${key}: ${value}`).join('\n')}

${partnerNames.partner2}'s Goals for 2026:
${Object.entries(partner2Answers).map(([key, value]) => `${key}: ${value}`).join('\n')}

Their Shared Goals for 2026:
${Object.entries(togetherAnswers).map(([key, value]) => `${key}: ${value}`).join('\n')}

Write the letter now in 3-4 paragraphs. Focus on love, support, and hope. Be warm, clever, and affectionate:`;

      const response = await fetch(`${NEWELL_API_URL}/v1/generate/text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project_id: PROJECT_ID,
          prompt: prompt,
          max_tokens: 1200,
          temperature: 0.85,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const letter = await response.text();
      setSantaLetter(letter);
    } catch (error) {
      console.error('Error generating letter:', error);
      setSantaLetter('Ho ho ho! Santa\'s workshop is experiencing some technical difficulties. Please try again later! 🎅');
    } finally {
      setIsGeneratingLetter(false);
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Reflection hub.</Text>
            <Text style={styles.subtitle}>Take your time, reflection is a process.</Text>
          </View>
          {show2026Complete && (
            <View style={styles.santaButtonContainer}>
              <SparkleButton onPress={generateLetterToSanta} />
            </View>
          )}
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {MODULES.map((module) => {
            const totalPrompts = getTotalPromptsForModule(module);
            const progress = getModuleProgress(
              reflectionData,
              module.id,
              totalPrompts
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
                  <Text style={styles.moduleTitle}>{replacePartnerNames(module.title)}</Text>
                  <ProgressCircle progress={progress} size={60} />
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        <LetterToSantaModal
          visible={showSantaModal}
          onClose={() => setShowSantaModal(false)}
          letter={santaLetter}
          isGenerating={isGeneratingLetter}
        />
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
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerText: {
    flex: 1,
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
  santaButtonContainer: {
    marginLeft: 12,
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
