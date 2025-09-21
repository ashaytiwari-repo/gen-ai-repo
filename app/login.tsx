import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const LoginScreen = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const handleContinueWithApp = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    if (!number.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    // Navigate to home screen with user data
    router.push({
      pathname: './main',
    });
  };

  const handleContinueWithWhatsApp = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    if (!number.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    // Navigate to home screen with WhatsApp login
    router.push({
      pathname: './home',
      params: {
        userName: name,
        userNumber: number,
        language: selectedLanguage,
        loginMethod: 'WhatsApp'
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          {/* App Title */}
          <Text style={styles.appTitle}>KalaAI</Text>
          
          {/* Login Title */}
          <Text style={styles.loginTitle}>Login</Text>

          {/* Name Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Name</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
              placeholder=""
              placeholderTextColor="#ccc"
              autoCapitalize="words"
            />
          </View>

          {/* Number Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Number</Text>
            <TextInput
              style={styles.textInput}
              value={number}
              onChangeText={setNumber}
              placeholder=""
              placeholderTextColor="#ccc"
              keyboardType="phone-pad"
            />
          </View>

          {/* Spacer */}
          <View style={styles.spacer} />

          {/* Language Selection */}
          <View style={styles.languageSection}>
            <Text style={styles.languageLabel}>Choose Language</Text>
            
            <TouchableOpacity style={styles.languageSelector}>
              <Ionicons name="globe-outline" size={20} color="#666" />
              <Text style={styles.languageText}>{selectedLanguage}</Text>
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
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 30,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 30,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 30,
  },
  inputLabel: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '500',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: 'white',
    color: '#333',
    minHeight: 50,
  },
  spacer: {
    flex: 1,
    minHeight: 60,
  },
  languageSection: {
    marginBottom: 30,
  },
  languageLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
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
  },
  buttonContainer: {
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

export default LoginScreen;