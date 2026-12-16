import { useState, useEffect } from 'react';
import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  optimizePhoto,
  savePhotoPermanently,
  getSavedPhoto,
  deleteSavedPhoto,
} from '../services/mediaService';

export function useProfilePhoto() {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    loadExistingPhoto();
  }, []);

  const loadExistingPhoto = async () => {
    try {
      const savedUri = await getSavedPhoto();
      if (savedUri) {
        setPhotoUri(savedUri);
      }
    } catch {
      Alert.alert('Помилка', 'Не вдалося завантажити збережене фото.');
    }
  };

  const processAndSave = async (sourceUri: string) => {
    setIsLoading(true);
    try {
      const optimizedUri = await optimizePhoto(sourceUri);
      const savedUri = await savePhotoPermanently(optimizedUri);
      setPhotoUri(`${savedUri}?t=${Date.now()}`);
    } catch {
      Alert.alert('Помилка', 'Не вдалося обробити або зберегти фото.');
    } finally {
      setIsLoading(false);
    }
  };

  const pickFromGallery = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.status !== 'granted') {
      Alert.alert(
        'Потрібен дозвіл',
        'Дозвольте доступ до фотографій, щоб обрати аватар.',
        [
          { text: 'Скасувати', style: 'cancel' },
          {
            text: 'Налаштування',
            onPress: () => Linking.openSettings(),
          },
        ]
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await processAndSave(result.assets[0].uri);
    }
  };

  const takeWithCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (permission.status !== 'granted') {
      Alert.alert(
        'Потрібен дозвіл',
        'Дозвольте доступ до камери, щоб зробити аватар.',
        [
          { text: 'Скасувати', style: 'cancel' },
          {
            text: 'Налаштування',
            onPress: () => Linking.openSettings(),
          },
        ]
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await processAndSave(result.assets[0].uri);
    }
  };

  const removePhoto = async () => {
    try {
      await deleteSavedPhoto();
      setPhotoUri(null);
    } catch {
      Alert.alert('Помилка', 'Не вдалося видалити фото.');
    }
  };

  return {
    photoUri,
    isLoading,
    pickFromGallery,
    takeWithCamera,
    removePhoto,
  };
}
