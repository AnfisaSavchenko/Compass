import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useFonts } from 'expo-font';
import { MODULES, ReflectionModule } from '@/types/reflection';
import { loadReflectionData, updatePromptAnswer } from '@/utils/storage';
import { Ionicons } from '@expo/vector-icons';

export default function ReflectionScreen() {
  const router = useRouter();
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const [module, setModule] = useState<ReflectionModule | null>(null);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [focusedPrompt, setFocusedPrompt] = useState<string | null>(null);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../../assets/fonts/Inter-Regular.ttf'),
  });

  useEffect(() => {
    const foundModule = MODULES.find((m) => m.id === moduleId);
    if (foundModule) {
      setModule(foundModule);
      loadAnswers(foundModule.id);
    }
  }, [moduleId]);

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

  if (!fontsLoaded || !module) {
    return null;
  }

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
          <Text style={styles.title}>{module.title}</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {module.prompts.map((prompt, index) => (
            <View key={prompt.id} style={styles.promptContainer}>
              <Text style={styles.promptLabel}>{prompt.label}</Text>
              <TextInput
                style={[
                  styles.textInput,
                  focusedPrompt === prompt.id && styles.textInputFocused,
                ]}
                value={answers[prompt.id] || ''}
                onChangeText={(text) => handleAnswerChange(prompt.id, text)}
                onFocus={() => setFocusedPrompt(prompt.id)}
                onBlur={() => setFocusedPrompt(null)}
                placeholder="Your thoughts here..."
                placeholderTextColor="#A0A0A0"
                multiline
                numberOfLines={6}
                textAlignVertical="top"
                returnKeyType="default"
                blurOnSubmit={false}
              />
            </View>
          ))}

          <View style={styles.bottomSpacer} />
        </ScrollView>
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
  title: {
    fontFamily: 'Lora-Regular',
    fontSize: 24,
    color: '#212121',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  promptContainer: {
    marginBottom: 28,
  },
  promptLabel: {
    fontFamily: 'Lora-Regular',
    fontSize: 18,
    color: '#212121',
    marginBottom: 12,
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
    minHeight: 120,
    lineHeight: 24,
  },
  textInputFocused: {
    borderWidth: 4,
  },
  bottomSpacer: {
    height: 100,
  },
});
