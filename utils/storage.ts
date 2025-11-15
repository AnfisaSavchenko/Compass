import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReflectionData, MODULES } from '@/types/reflection';

const STORAGE_KEY = '@taskflow_reflection_data';
const PARTNER_NAMES_KEY = '@taskflow_partner_names';
const SETUP_COMPLETED_KEY = '@taskflow_setup_completed';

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

// Get total prompts for a module (including sections)
export const getTotalPromptsForModule = (module: any): number => {
  if (module.sections) {
    return module.sections.reduce((total: number, section: any) => total + section.prompts.length, 0);
  }
  return module.prompts?.length || 0;
};

// Partner names
export interface PartnerNames {
  partner1: string;
  partner2: string;
}

export const savePartnerNames = async (partner1: string, partner2: string): Promise<void> => {
  try {
    const names: PartnerNames = { partner1, partner2 };
    await AsyncStorage.setItem(PARTNER_NAMES_KEY, JSON.stringify(names));
    await AsyncStorage.setItem(SETUP_COMPLETED_KEY, 'true');
  } catch (error) {
    console.error('Error saving partner names:', error);
  }
};

export const loadPartnerNames = async (): Promise<PartnerNames | null> => {
  try {
    const data = await AsyncStorage.getItem(PARTNER_NAMES_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading partner names:', error);
    return null;
  }
};

export const isSetupCompleted = async (): Promise<boolean> => {
  try {
    const completed = await AsyncStorage.getItem(SETUP_COMPLETED_KEY);
    return completed === 'true';
  } catch (error) {
    console.error('Error checking setup status:', error);
    return false;
  }
};

// Check if all 2026 modules are 100% complete
export const are2026ModulesComplete = async (): Promise<boolean> => {
  try {
    const data = await loadReflectionData();
    const modules2026 = ['partner1-2026', 'partner2-2026', 'together-2026'];

    for (const moduleId of modules2026) {
      const module = MODULES.find(m => m.id === moduleId);
      if (!module) continue;

      const totalPrompts = getTotalPromptsForModule(module);
      const progress = getModuleProgress(data, moduleId, totalPrompts);

      if (progress < 100) {
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error checking 2026 modules completion:', error);
    return false;
  }
};
