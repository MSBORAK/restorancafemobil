export const Colors = {
  // Ana renk paleti
  primary: '#8B5CF6', // Mor (marka rengi)
  secondary: '#10B981', // Yeşil (onay/masa uygun)
  warning: '#EF4444', // Kırmızı (masa dolu / hata)
  
  // Gradyan renkler
  gradient: {
    primary: ['#8B5CF6', '#A855F7'] as const,
    secondary: ['#10B981', '#34D399'] as const,
    warning: ['#EF4444', '#F87171'] as const,
    orange: ['#F59E0B', '#FBBF24'] as const,
  },
  
  // Nötr renkler
  white: '#FFFFFF',
  black: '#000000',
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  
  // Durum renkleri
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Arka plan renkleri
  background: '#FFFFFF',
  surface: '#F9FAFB',
  card: '#FFFFFF',
  
  // Metin renkleri
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    light: '#9CA3AF',
    white: '#FFFFFF',
  },
  
  // Kenarlık ve gölge
  border: '#E5E7EB',
  shadow: 'rgba(0, 0, 0, 0.1)',
};
