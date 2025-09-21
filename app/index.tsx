import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const KalaAIScreen = () => {
  const handleContinueWithApp = () => {
    router.push('./login');
  };

  const handleContinueWithWhatsApp = () => {
    router.push('./login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Circular Image Container */}
        <View style={styles.imageContainer}>
          <View style={styles.circularImage}>
            <View style={styles.imagePlaceholder}>
              <View style={styles.artisanIllustration}>
                <View style={styles.loomBackground} />
                <View style={styles.artisanFigure} />
                <View style={styles.fabricDetails} />
              </View>
            </View>
          </View>
        </View>

        {/* App Title */}
        <Text style={styles.title}>KalaAI</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>Empowering Artisans with AI</Text>

        {/* Language Selection */}
        <View style={styles.languageSection}>
          <Text style={styles.languageLabel}>Choose Language</Text>
          
          <TouchableOpacity style={styles.languageSelector}>
            <Ionicons name="globe-outline" size={20} color="#666" />
            <Text style={styles.languageText}>English</Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleContinueWithApp}
          >
            <Text style={styles.primaryButtonText}>Continue with App</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.whatsappButton}
            onPress={handleContinueWithWhatsApp}
          >
            <Text style={styles.whatsappButtonText}>Continue with WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  imageContainer: {
    marginBottom: 40,
  },
  circularImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#8B4513',
    position: 'relative',
  },
  artisanIllustration: {
    flex: 1,
    position: 'relative',
  },
  loomBackground: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    height: 80,
    backgroundColor: '#CD853F',
    borderRadius: 8,
  },
  artisanFigure: {
    position: 'absolute',
    right: 30,
    top: 60,
    width: 60,
    height: 80,
    backgroundColor: '#2E8B57',
    borderRadius: 30,
  },
  fabricDetails: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 40,
    backgroundColor: '#F5DEB3',
    borderRadius: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 60,
  },
  languageSection: {
    width: '100%',
    marginBottom: 40,
  },
  languageLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
    textAlign: 'center',
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 8,
  },
  languageText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#C85A54',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  whatsappButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  whatsappButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default KalaAIScreen;