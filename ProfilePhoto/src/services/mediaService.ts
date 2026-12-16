import * as FileSystem from 'expo-file-system/legacy';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

const AVATAR_FILE_NAME = 'avatar.jpg';
export const AVATAR_PATH = `${FileSystem.documentDirectory}${AVATAR_FILE_NAME}`;

export async function optimizePhoto(uri: string): Promise<string> {
  const context = ImageManipulator.manipulate(uri);
  context.resize({ width: 500 });
  const image = await context.renderAsync();
  const result = await image.saveAsync({
    compress: 0.7,
    format: SaveFormat.JPEG,
  });
  context.release();
  image.release();
  return result.uri;
}

export async function savePhotoPermanently(tempUri: string): Promise<string> {
  const fileInfo = await FileSystem.getInfoAsync(AVATAR_PATH);
  if (fileInfo.exists) {
    await FileSystem.deleteAsync(AVATAR_PATH, { idempotent: true });
  }
  await FileSystem.copyAsync({
    from: tempUri,
    to: AVATAR_PATH,
  });
  return AVATAR_PATH;
}

export async function getSavedPhoto(): Promise<string | null> {
  const fileInfo = await FileSystem.getInfoAsync(AVATAR_PATH);
  if (fileInfo.exists) {
    return `${AVATAR_PATH}?t=${Date.now()}`;
  }
  return null;
}

export async function deleteSavedPhoto(): Promise<void> {
  const fileInfo = await FileSystem.getInfoAsync(AVATAR_PATH);
  if (fileInfo.exists) {
    await FileSystem.deleteAsync(AVATAR_PATH, { idempotent: true });
  }
}
