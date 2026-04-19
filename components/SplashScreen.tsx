import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// SVG-equivalent icon rendered via MaterialIcons
// Language/flow icon representing the brand

export default function SplashScreen() {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in the whole screen
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // Animate loading progress
    Animated.timing(progressAnim, {
      toValue: 0.72,
      duration: 2400,
      useNativeDriver: false,
    }).start();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      {/* Decorative ambient blobs */}
      <View style={styles.blobTopLeft} />
      <View style={styles.blobBottomRight} />

      {/* Main content */}
      <View style={styles.contentWrapper}>
        {/* Logo + Brand */}
        <View style={styles.brandingSection}>
          {/* Logo icon box */}
          <View style={styles.logoWrapper}>
            {/* Physical depth gradient overlay */}
            <View style={styles.logoDepthLayer} />
            {/* Inner highlight */}
            <View style={styles.logoHighlight} />
            {/* Icon */}
            <MaterialIcons name="language" size={34} color="#FFFFFF" style={styles.logoIcon} />
          </View>

          {/* Brand name + tagline */}
          <View style={styles.brandTextGroup}>
            <Text style={styles.brandName}>LingoFlow</Text>
            <Text style={styles.tagline}>MASTERY THROUGH MOTION</Text>
          </View>
        </View>

        {/* Progress indicator */}
        <View style={styles.progressSection}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
          </View>
          <Text style={styles.statusText}>CALIBRATING YOUR PATH...</Text>
        </View>
      </View>

      {/* Bottom privacy pill */}
      <View style={styles.privacyPill}>
        <ShieldIcon />
        <Text style={styles.privacyText}>PRIVACY PROTECTED</Text>
      </View>
    </Animated.View>
  );
}

// Inline shield SVG approximated with MaterialIcons
function ShieldIcon() {
  return (
    <MaterialIcons name="shield" size={14} color="#1978E5" />
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 64,
    paddingHorizontal: 24,
    overflow: 'hidden',
  },

  // Decorative blurred circles
  blobTopLeft: {
    position: 'absolute',
    top: -32,
    left: -32,
    width: 192,
    height: 192,
    borderRadius: 9999,
    backgroundColor: 'rgba(25, 120, 229, 0.10)',
  },
  blobBottomRight: {
    position: 'absolute',
    bottom: -32,
    right: -32,
    width: 256,
    height: 256,
    borderRadius: 9999,
    backgroundColor: 'rgba(47, 184, 255, 0.10)',
  },

  // Centered content container
  contentWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },

  // Branding: logo + name + tagline
  brandingSection: {
    alignItems: 'center',
    gap: 20,
    marginBottom: 48,
  },

  // Blue logo box
  logoWrapper: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#1978E5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#1978E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 10,
  },
  logoDepthLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.06)',
    opacity: 0.4,
  },
  logoHighlight: {
    position: 'absolute',
    top: 4,
    left: 4,
    width: 72,
    height: 40,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.20)',
  },
  logoIcon: {
    zIndex: 1,
  },

  // Brand text
  brandTextGroup: {
    alignItems: 'center',
    gap: 4,
  },
  brandName: {
    fontFamily: 'System',
    fontSize: 30,
    fontWeight: '800',
    color: '#1978E5',
    letterSpacing: -0.75,
    lineHeight: 36,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: 'System',
    fontSize: 10,
    fontWeight: '700',
    color: '#74777F',
    letterSpacing: 1.5,
    lineHeight: 15,
    textTransform: 'uppercase',
    textAlign: 'center',
    opacity: 0.8,
  },

  // Progress bar
  progressSection: {
    width: 180,
    alignItems: 'center',
    gap: 14,
  },
  progressTrack: {
    height: 4,
    alignSelf: 'stretch',
    borderRadius: 9999,
    backgroundColor: '#E2E2E6',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 9999,
    backgroundColor: '#1978E5',
  },
  statusText: {
    fontFamily: 'System',
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(68, 71, 78, 0.80)',
    letterSpacing: 0.25,
    lineHeight: 15,
    textTransform: 'uppercase',
    textAlign: 'center',
  },

  // Bottom pill
  privacyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.60)',
    backgroundColor: 'rgba(255, 255, 255, 0.70)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  privacyText: {
    fontFamily: 'System',
    fontSize: 9,
    fontWeight: '700',
    color: 'rgba(26, 28, 30, 0.60)',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    lineHeight: 13.5,
  },
});
