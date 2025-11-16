import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useFonts } from 'expo-font';
import { MODULES, ReflectionModule, ReflectionSection } from '@/types/reflection';
import { loadReflectionData, updatePromptAnswer } from '@/utils/storage';
import { Ionicons } from '@expo/vector-icons';

export default function SectionScreen() {
  const router = useRouter();
  const { moduleId, sectionId } = useLocalSearchParams<{ moduleId: string; sectionId: string }>();
  const [module, setModule] = useState<ReflectionModule | null>(null);
  const [section, setSection] = useState<ReflectionSection | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [isFocused, setIsFocused] = useState(false);
  const [focusedTripleIndex, setFocusedTripleIndex] = useState<number | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../../../../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../../../../assets/fonts/Inter-Regular.ttf'),
  });

  useEffect(() => {
    const foundModule = MODULES.find((m) => m.id === moduleId);
    if (foundModule && foundModule.sections) {
      const foundSection = foundModule.sections.find((s) => s.id === sectionId);
      if (foundSection) {
        setModule(foundModule);
        setSection(foundSection);
        loadAnswers(foundModule.id);
      }
    }
  }, [moduleId, sectionId]);

  const loadAnswers = async (modId: string) => {
    const data = await loadReflectionData();
    setAnswers(data[modId] || {});
  };

  const handleAnswerChange = async (promptId: string, text: string) => {
    setAnswers((prev) => ({ ...prev, [promptId]: text }));
    if (moduleId) {
      await updatePromptAnswer(moduleId as string, promptId, text);
    }
  };

  const handleNext = () => {
    if (section && currentQuestionIndex < section.prompts.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleComplete = () => {
    // Navigate back to the module menu
    router.back();
  };

  // Check if current question is in Triples section
  const isTripleQuestion = () => {
    return sectionId === 'triples' && moduleId === 'together-2026';
  };

  // Get triple answer parts (split by newlines or use array)
  const getTripleAnswers = (promptId: string): [string, string, string] => {
    const answer = answers[promptId] || '';
    const parts = answer.split('\n|||TRIPLE_SEPARATOR|||\n');
    return [
      parts[0] || '',
      parts[1] || '',
      parts[2] || '',
    ];
  };

  // Handle triple answer change
  const handleTripleAnswerChange = async (promptId: string, index: number, text: string) => {
    const currentAnswers = getTripleAnswers(promptId);
    currentAnswers[index] = text;
    const combinedAnswer = currentAnswers.join('\n|||TRIPLE_SEPARATOR|||\n');
    setAnswers((prev) => ({ ...prev, [promptId]: combinedAnswer }));
    if (moduleId) {
      await updatePromptAnswer(moduleId as string, promptId, combinedAnswer);
    }
  };

  if (!fontsLoaded || !module || !section) {
    return null;
  }

  // Show intro screen if section has intro text
  if (showIntro && section.introText) {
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
              <Text style={styles.title}>{section.title}</Text>
            </View>
          </View>

          <View style={styles.introContainer}>
            <Text style={styles.introText}>{section.introText}</Text>
          </View>

          <View style={styles.introButtonContainer}>
            <Pressable
              style={({ pressed }) => [
                styles.introButton,
                pressed && styles.navButtonPressed,
              ]}
              onPress={() => setShowIntro(false)}
            >
              <Text style={styles.introButtonText}>Begin</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const currentPrompt = section.prompts[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === section.prompts.length - 1;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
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
            <Text style={styles.title}>{section.title}</Text>
            <Text style={styles.questionCounter}>
              {currentQuestionIndex + 1} / {section.prompts.length}
            </Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.contentContainer}>
            <Text style={styles.promptLabel}>{currentPrompt.label}</Text>

            {isTripleQuestion() ? (
              // Triple inputs for Triples section
              <View style={styles.tripleInputsContainer}>
                {[0, 1, 2].map((index) => {
                  const tripleAnswers = getTripleAnswers(currentPrompt.id);
                  return (
                    <View key={index} style={styles.tripleInputWrapper}>
                      <Text style={styles.tripleInputLabel}>{index + 1}.</Text>
                      <TextInput
                        style={[
                          styles.tripleInput,
                          focusedTripleIndex === index && styles.tripleInputFocused,
                        ]}
                        value={tripleAnswers[index]}
                        onChangeText={(text) => handleTripleAnswerChange(currentPrompt.id, index, text)}
                        onFocus={() => setFocusedTripleIndex(index)}
                        onBlur={() => setFocusedTripleIndex(null)}
                        placeholder={`Item ${index + 1}`}
                        placeholderTextColor="#A0A0A0"
                        returnKeyType="next"
                      />
                    </View>
                  );
                })}
              </View>
            ) : (
              // Single input for all other questions
              <TextInput
                style={[styles.textInput, isFocused && styles.textInputFocused]}
                value={answers[currentPrompt.id] || ''}
                onChangeText={(text) => handleAnswerChange(currentPrompt.id, text)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Your thoughts here..."
                placeholderTextColor="#A0A0A0"
                multiline
                numberOfLines={10}
                textAlignVertical="top"
                returnKeyType="default"
                blurOnSubmit={false}
              />
            )}
          </View>
        </ScrollView>

        <View style={styles.navigationContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.navButton,
              styles.previousButton,
              isFirstQuestion && styles.navButtonDisabled,
              pressed && !isFirstQuestion && styles.navButtonPressed,
            ]}
            onPress={handlePrevious}
            disabled={isFirstQuestion}
          >
            <Ionicons
              name="chevron-back"
              size={20}
              color={isFirstQuestion ? '#A0A0A0' : '#212121'}
            />
            <Text
              style={[
                styles.navButtonText,
                isFirstQuestion && styles.navButtonTextDisabled,
              ]}
            >
              Previous
            </Text>
          </Pressable>

          {isLastQuestion ? (
            <Pressable
              style={({ pressed }) => [
                styles.navButton,
                styles.completeButton,
                pressed && styles.navButtonPressed,
              ]}
              onPress={handleComplete}
            >
              <Text style={styles.completeButtonText}>Complete</Text>
            </Pressable>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.navButton,
                styles.nextButton,
                pressed && styles.navButtonPressed,
              ]}
              onPress={handleNext}
            >
              <Text style={styles.navButtonText}>Next</Text>
              <Ionicons name="chevron-forward" size={20} color="#212121" />
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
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
    marginBottom: 2,
  },
  questionCounter: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#212121',
    opacity: 0.6,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 20,
  },
  promptLabel: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#212121',
    marginBottom: 16,
    lineHeight: 28,
  },
  textInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#212121',
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    padding: 16,
    minHeight: 200,
    lineHeight: 24,
  },
  textInputFocused: {
    borderWidth: 4,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 12,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 6,
    flex: 1,
  },
  previousButton: {
    maxWidth: '48%',
  },
  nextButton: {
    maxWidth: '48%',
  },
  completeButton: {
    maxWidth: '48%',
    backgroundColor: '#212121',
  },
  navButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  navButtonDisabled: {
    borderColor: '#E0E0E0',
    opacity: 0.4,
  },
  navButtonText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#212121',
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#A0A0A0',
  },
  completeButtonText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#F8F5F2',
    fontWeight: '600',
  },
  introContainer: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 40,
    paddingBottom: 20,
    justifyContent: 'center',
  },
  introText: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    lineHeight: 28,
    color: '#212121',
    textAlign: 'center',
  },
  introButtonContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  introButton: {
    backgroundColor: '#212121',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  introButtonText: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#F8F5F2',
    fontWeight: '600',
  },
  tripleInputsContainer: {
    gap: 16,
  },
  tripleInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tripleInputLabel: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#212121',
    fontWeight: '600',
    width: 30,
  },
  tripleInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#212121',
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    padding: 16,
    minHeight: 56,
  },
  tripleInputFocused: {
    borderWidth: 4,
  },
});
