/**
 * Responsive utility for scaling sizes (width, height, fonts) based on screen dimensions.
 *
 * This utility ensures UI consistency across different screen sizes by scaling
 * dimensions based on a design reference (e.g., iPhone 16 – 430x932).
 *
 * Usage:
 *   normalizeWidth(100)  // Scales 100px width from Figma to actual device width
 *   normalizeHeight(50)  // Scales 50px height from Figma to actual device height
 *   normalizeFont(16)    // Scales font size based on screen height (optional)
 */

import {SPACING} from '@/theme';
import {PixelRatio, Dimensions} from 'react-native';

// Get actual device screen dimensions at runtime
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
type SpacingKey = keyof typeof SPACING;

// These values should match the screen size used in Figma or your design tool.
// iPhone 16 / 16 Pro Max has a screen size of 430 x 932 points.
const BASE_WIDTH = 430;
const BASE_HEIGHT = 932;

/**
 * Normalizes a size value based on the device's screen size compared to the design size.
 *
 * @param size - The size value from the design (Figma/Sketch/XD).
 * @param based - Optional. Whether to scale based on 'width' or 'height'. Defaults to 'width'.
 * @returns The scaled size rounded to the nearest device pixel.
 */
const normalize = (size: number, based: 'width' | 'height' = 'width'): number => {
  // Calculate the scale ratio based on width or height
  const scale = based === 'height' ? SCREEN_HEIGHT / BASE_HEIGHT : SCREEN_WIDTH / BASE_WIDTH;

  // Apply scaling to the original size
  const newSize = size * scale;

  // Round to nearest pixel to avoid blurry UI on high-DPI screens
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Scales a width value based on the screen's width.
 *
 * @param size - The width in pixels from Figma design.
 * @returns Scaled width value adjusted for current screen size.
 */
export const normalizeWidth = (size: number | SpacingKey): number => {
  const value = typeof size === 'number' ? size : SPACING[size];
  return normalize(value, 'width');
};

/**
 * Scales a height value based on the screen's height.
 *
 * @param size - The height in pixels from Figma design.
 * @returns Scaled height value adjusted for current screen size.
 */
export const normalizeHeight = (size: number | SpacingKey): number => {
  const value = typeof size === 'number' ? size : SPACING[size];
  return normalize(value, 'height');
};

/**
 * Scales a font size based on screen height.
 * Using height for font size ensures better vertical alignment across screen types.
 *
 * @param size - Font size from Figma design.
 * @returns Scaled font size adjusted for current screen height.
 */
export const normalizeFont = (size: number): number => normalize(size, 'height');
