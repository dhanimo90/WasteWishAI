import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors, Radius } from '@/lib/constants';

interface ProgressBarProps {
  value: number; // 0.0 to 1.0
  color?: string;
  height?: number;
  animated?: boolean;
}

export function ProgressBar({
  value,
  color = Colors.accent,
  height = 8,
  animated = true,
}: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(anim, {
        toValue: Math.min(Math.max(value, 0), 1),
        duration: 600,
        useNativeDriver: false,
      }).start();
    } else {
      anim.setValue(value);
    }
  }, [value, animated, anim]);

  const width = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.track, { height, borderRadius: height }]}>
      <Animated.View
        style={[
          styles.fill,
          { width, backgroundColor: color, borderRadius: height },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: Colors.border,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
  },
});
