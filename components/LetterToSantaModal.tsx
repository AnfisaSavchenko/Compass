import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Share,
  Alert,
  Clipboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LetterToSantaModalProps {
  visible: boolean;
  onClose: () => void;
  letter: string;
  isGenerating: boolean;
}

export default function LetterToSantaModal({
  visible,
  onClose,
  letter,
  isGenerating,
}: LetterToSantaModalProps) {
  const handleCopy = async () => {
    Clipboard.setString(letter);
    Alert.alert('Copied!', 'Letter copied to clipboard');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: letter,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        {/* Snowy background effect */}
        <View style={styles.snowContainer}>
          {[...Array(20)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.snowflake,
                {
                  left: `${(i * 5) % 100}%`,
                  animationDelay: `${i * 0.3}s`,
                },
              ]}
            >
              ❄️
            </View>
          ))}
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🎅 Letter from Santa</Text>
          <Pressable
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.closeButtonPressed,
            ]}
            onPress={onClose}
          >
            <Ionicons name="close" size={24} color="#212121" />
          </Pressable>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {isGenerating ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#212121" />
              <Text style={styles.loadingText}>
                Santa is reading your reflections...
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.letterContainer}>
                <Text style={styles.letterText}>{letter}</Text>
              </View>

              {/* Action buttons */}
              <View style={styles.actionsContainer}>
                <Pressable
                  style={({ pressed }) => [
                    styles.actionButton,
                    pressed && styles.actionButtonPressed,
                  ]}
                  onPress={handleCopy}
                >
                  <Ionicons name="copy-outline" size={20} color="#212121" />
                  <Text style={styles.actionButtonText}>Copy</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.actionButton,
                    pressed && styles.actionButtonPressed,
                  ]}
                  onPress={handleShare}
                >
                  <Ionicons name="share-outline" size={20} color="#212121" />
                  <Text style={styles.actionButtonText}>Share</Text>
                </Pressable>
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#F8F5F2',
  },
  snowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  snowflake: {
    position: 'absolute',
    top: -20,
    fontSize: 20,
    opacity: 0.6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    zIndex: 1,
  },
  headerTitle: {
    fontFamily: 'Lora-Regular',
    fontSize: 28,
    color: '#212121',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F5F2',
    borderWidth: 2,
    borderColor: '#212121',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonPressed: {
    opacity: 0.6,
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#212121',
    marginTop: 20,
  },
  letterContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  letterText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 26,
    color: '#212121',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F5F2',
    borderWidth: 3,
    borderColor: '#212121',
    borderRadius: 20,
    paddingVertical: 16,
    gap: 8,
  },
  actionButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  actionButtonText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: '#212121',
    fontWeight: '600',
  },
});
