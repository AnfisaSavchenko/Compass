import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import { savePartnerNames } from '@/utils/storage';

export default function SetupScreen() {
  const router = useRouter();
  const [partner1Name, setPartner1Name] = useState('');
  const [partner2Name, setPartner2Name] = useState('');
  const [isFocused1, setIsFocused1] = useState(false);
  const [isFocused2, setIsFocused2] = useState(false);

  const [fontsLoaded] = useFonts({
    'Lora-Regular': require('../assets/fonts/Lora-Regular.ttf'),
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
  });

  const handleContinue = async () => {
    if (partner1Name.trim() && partner2Name.trim()) {
      await savePartnerNames(partner1Name.trim(), partner2Name.trim());
      router.replace('/hub');
    }
  };

  const canContinue = partner1Name.trim().length > 0 && partner2Name.trim().length > 0;

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Before we begin...</Text>
          <Text style={styles.subtitle}>
            Let&apos;s personalize this experience. Please enter both partner names.
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Partner 1&apos;s Name</Text>
            <TextInput
              style={[styles.textInput, isFocused1 && styles.textInputFocused]}
              value={partner1Name}
              onChangeText={setPartner1Name}
              onFocus={() => setIsFocused1(true)}
              onBlur={() => setIsFocused1(false)}
              placeholder="Enter name"
              placeholderTextColor="#A0A0A0"
              autoCapitalize="words"
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Partner 2&apos;s Name</Text>
            <TextInput
              style={[styles.textInput, isFocused2 && styles.textInputFocused]}
              value={partner2Name}
              onChangeText={setPartner2Name}
              onFocus={() => setIsFocused2(true)}
              onBlur={() => setIsFocused2(false)}
              placeholder="Enter name"
              placeholderTextColor="#A0A0A0"
              autoCapitalize="words"
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            !canContinue && styles.buttonDisabled,
            pressed && canContinue && styles.buttonPressed,
          ]}
          onPress={handleContinue}
          disabled={!canContinue}
        >
          <Text style={[styles.buttonText, !canContinue && styles.buttonTextDisabled]}>
            Continue
          </Text>
        </Pressable>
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
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Lora-Regular',
    fontSize: 32,
    color: '#212121',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    color: '#212121',
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 48,
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#212121',
    marginBottom: 8,
    opacity: 0.8,
  },
  textInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 18,
    color: '#212121',
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    padding: 16,
    height: 60,
  },
  textInputFocused: {
    borderWidth: 4,
  },
  button: {
    backgroundColor: '#212121',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 30,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#F8F5F2',
    borderColor: '#E0E0E0',
    opacity: 0.5,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: 'Lora-Regular',
    fontSize: 20,
    color: '#F8F5F2',
    fontWeight: '600',
  },
  buttonTextDisabled: {
    color: '#A0A0A0',
  },
});
