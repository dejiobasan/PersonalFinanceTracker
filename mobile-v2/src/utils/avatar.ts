import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";

const AVATAR_SIZE = 512;

/**
 * Lets the user pick and crop a photo, then returns it as a small JPEG data
 * URI (the format the API uploads). Re-encoding also converts HEIC.
 * Resolves to null when the user cancels.
 */
export const pickAvatar = async (): Promise<string | null> => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  });
  if (result.canceled) return null;

  const asset = result.assets[0];
  const context = ImageManipulator.manipulate(asset.uri);
  if (asset.width > AVATAR_SIZE) {
    context.resize({ width: AVATAR_SIZE, height: null });
  }
  const image = await context.renderAsync();
  const saved = await image.saveAsync({
    base64: true,
    compress: 0.8,
    format: SaveFormat.JPEG,
  });
  if (!saved.base64) throw new Error("Could not read the selected image.");
  return `data:image/jpeg;base64,${saved.base64}`;
};
