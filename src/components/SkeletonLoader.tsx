import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
} from 'react-native';
import { Colors } from '../constants/Colors';

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

export default function SkeletonLoader({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
}: SkeletonLoaderProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, [animatedValue]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.gray[200], Colors.gray[100]],
  });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor,
        },
        style,
      ]}
    />
  );
}

export function RestaurantCardSkeleton() {
  return (
    <View style={styles.cardSkeleton}>
      <SkeletonLoader width="100%" height={200} borderRadius={12} />
      <View style={styles.cardContent}>
        <View style={styles.headerSkeleton}>
          <SkeletonLoader width={120} height={18} />
          <SkeletonLoader width={40} height={16} />
        </View>
        <SkeletonLoader width={200} height={14} style={styles.marginTop} />
        <SkeletonLoader width={150} height={14} style={styles.marginTop} />
        <View style={styles.footerSkeleton}>
          <SkeletonLoader width={80} height={12} />
          <SkeletonLoader width={60} height={12} />
        </View>
      </View>
    </View>
  );
}

export function MenuItemSkeleton() {
  return (
    <View style={styles.menuItemSkeleton}>
      <SkeletonLoader width={120} height={120} borderRadius={12} />
      <View style={styles.menuItemContent}>
        <View style={styles.menuItemHeader}>
          <SkeletonLoader width={100} height={16} />
          <SkeletonLoader width={50} height={16} />
        </View>
        <SkeletonLoader width="100%" height={14} style={styles.marginTop} />
        <SkeletonLoader width={150} height={14} style={styles.marginTop} />
        <SkeletonLoader width={80} height={32} borderRadius={8} style={styles.marginTop} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardSkeleton: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 16,
  },
  headerSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  footerSkeleton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  marginTop: {
    marginTop: 8,
  },
  menuItemSkeleton: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
  },
  menuItemContent: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'space-between',
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
});
