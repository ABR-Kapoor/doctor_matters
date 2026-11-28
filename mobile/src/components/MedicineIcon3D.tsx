import React from 'react';
import { View, ViewStyle, StyleProp } from 'react-native';
import { Pill } from 'lucide-react-native';

interface MedicineIconProps {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function MedicineIcon3D({ size = 24, color = '#5C85D9', style }: MedicineIconProps) {
  return (
    <View style={style}>
      <Pill size={size} color={color} />
    </View>
  );
}

export default MedicineIcon3D;
