import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReflectionData } from '@/types/reflection';

const STORAGE_KEY = '@taskflow_reflection_data';

export const saveReflectionData = async (data: ReflectionData): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving reflection data:', error);
  }
};

export const loadReflectionData = async (): Promise<ReflectionData> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error loading reflection data:', error);
    return {};
  }
};

export const updatePromptAnswer = async (
  moduleId: string,
  promptId: string,
  answer: string
): Promise<void> => {
  try {
    const data = await loadReflectionData();
    if (!data[moduleId]) {
      data[moduleId] = {};
    }
    data[moduleId][promptId] = answer;
    await saveReflectionData(data);
  } catch (error) {
    console.error('Error updating prompt answer:', error);
  }
};

export const getModuleProgress = (data: ReflectionData, moduleId: string, totalPrompts: number): number => {
  const moduleData = data[moduleId];
  if (!moduleData) return 0;

  const answeredPrompts = Object.values(moduleData).filter(answer => answer.trim().length > 0).length;
  return Math.round((answeredPrompts / totalPrompts) * 100);
};
