import { colors } from '../constants/theme';
import { useThemeStore } from '../store/useThemeStore';

export function useThemeColors() {
  const theme = useThemeStore((s) => s.theme);
  return colors[theme];
}
