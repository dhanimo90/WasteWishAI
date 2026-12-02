import { Dimensions, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// On web, cap the content width to look like a phone
export const MAX_CONTENT_WIDTH = 480;

// Is this running on web?
export const IS_WEB = Platform.OS === 'web';

// Actual usable content width (capped on web)
export const CONTENT_WIDTH = IS_WEB
  ? Math.min(SCREEN_WIDTH, MAX_CONTENT_WIDTH)
  : SCREEN_WIDTH;

// Is the screen narrow enough to be "mobile-like"
export const IS_NARROW = SCREEN_WIDTH <= MAX_CONTENT_WIDTH;

/**
 * On web, centers content in a max-width container styled like a phone.
 * On native, returns empty style (full width).
 */
export const webContainer = IS_WEB
  ? {
      maxWidth: MAX_CONTENT_WIDTH,
      width: '100%' as const,
      marginHorizontal: 'auto' as const,
      minHeight: '100vh' as const,
    }
  : {};

/**
 * Responsive image height: scales with screen width, capped for large screens.
 */
export function responsiveHeight(ratio: number): number {
  return Math.min(CONTENT_WIDTH * ratio, 400);
}
