import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const UploadProductPage = () => {
  const [productImage, setProductImage] = useState('https://via.placeholder.com/300x200/D2691E/FFFFFF?text=Terracotta+Vase');
  const [isGenerating, setIsGenerating] = useState(false);
  const [productTitle, setProductTitle] = useState('Hand-Painted Terracotta Vase');
  const [description, setDescription] = useState('This exquisite terracotta vase is meticulously hand-painted with traditional Madhubani motifs, depicting peacocks and');
  const [suggestedPrice, setSuggestedPrice] = useState('₹ 1,250');

  const handleBack = () => {
    console.log('Back pressed');
  };

  const handleTakePhoto = () => {
    console.log('Take Photo pressed');
    // Camera functionality would go here
  };

  const handleChooseFromAlbum = () => {
    console.log('Choose from Album pressed');
    // Gallery picker functionality would go here
  };

  const handleAcceptAndNext = () => {
    console.log('Accept & Next pressed');
    // Navigate to next step
  };

  const handleRegenerateWithAI = () => {
    setIsGenerating(true);
    console.log('Regenerate with AI pressed');
    
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false);
      // Update with new AI generated content
    }, 2000);
  };

  const handleSpeakToEdit = () => {
    console.log('Speak to edit details pressed');
    // Voice input functionality would go here
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Upload Product</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Upload Photo Section */}
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Upload Product Photo</Text>
          <Text style={styles.sectionSubtitle}>
            Clear photos with good lighting helps AI generate accurate descriptions.
          </Text>

          {/* Product Image Container */}
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: productImage }}
              style={styles.productImage}
              resizeMode="cover"
            />
          </View>

          {/* Photo Action Buttons */}
          <View style={styles.photoButtonsContainer}>
            <TouchableOpacity style={styles.photoButton} onPress={handleTakePhoto}>
              <Ionicons name="camera-outline" size={20} color="#C85A54" />
              <Text style={styles.photoButtonText}>Take Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.photoButton} onPress={handleChooseFromAlbum}>
              <Ionicons name="images-outline" size={20} color="#C85A54" />
              <Text style={styles.photoButtonText}>Choose from Album</Text>
            </TouchableOpacity>
          </View>

          {/* AI Generation Status */}
          <View style={styles.generationStatus}>
            {isGenerating ? (
              <View style={styles.generatingContainer}>
                <ActivityIndicator size="small" color="#C85A54" />
                <Text style={styles.generatingText}>AI generating description and pricing...</Text>
              </View>
            ) : (
              <View style={styles.completedContainer}>
                <View style={styles.statusDots}>
                  <View style={[styles.dot, styles.activeDot]} />
                  <View style={[styles.dot, styles.activeDot]} />
                  <View style={[styles.dot, styles.activeDot]} />
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Product Details Section */}
        <View style={styles.detailsSection}>
          {/* Product Title */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Product Title</Text>
            <TextInput
              style={styles.textInput}
              value={productTitle}
              onChangeText={setProductTitle}
              multiline
            />
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Suggested Price */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Suggested Price</Text>
            <TextInput
              style={styles.textInput}
              value={suggestedPrice}
              onChangeText={setSuggestedPrice}
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleAcceptAndNext}
          >
            <Text style={styles.primaryButtonText}>Accept & Next</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={handleRegenerateWithAI}
            disabled={isGenerating}
          >
            <Ionicons name="refresh-outline" size={20} color="#C85A54" />
            <Text style={styles.secondaryButtonText}>
              {isGenerating ? 'Regenerating...' : 'Regenerate with AI'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.voiceButton}
            onPress={handleSpeakToEdit}
          >
            <Ionicons name="mic-outline" size={20} color="white" />
            <Text style={styles.voiceButtonText}>Speak to edit details</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={24} color="#999" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="storefront-outline" size={24} color="#999" />
          <Text style={styles.navText}>Marketplace</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="cloud-upload" size={24} color="#C85A54" />
          <Text style={styles.activeNavText}>Upload</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="list-outline" size={24} color="#999" />
          <Text style={styles.navText}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={24} color="#999" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 34,
  },
  uploadSection: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  imageContainer: {
    borderWidth: 2,
    borderColor: '#E8E4FF',
    borderRadius: 12,
    padding: 10,
    marginBottom: 20,
    backgroundColor: '#FAFAFF',
  },
  productImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
  },
  photoButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  photoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFF5F5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFE5E5',
    gap: 8,
  },
  photoButtonText: {
    fontSize: 14,
    color: '#C85A54',
    fontWeight: '500',
  },
  generationStatus: {
    alignItems: 'center',
  },
  generatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  generatingText: {
    fontSize: 14,
    color: '#666',
  },
  completedContainer: {
    alignItems: 'center',
  },
  statusDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  activeDot: {
    backgroundColor: '#C85A54',
  },
  detailsSection: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'white',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  actionButtonsContainer: {
    padding: 20,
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
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#C85A54',
    gap: 8,
  },
  secondaryButtonText: {
    color: '#C85A54',
    fontSize: 16,
    fontWeight: '500',
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: '#2E7D32',
    gap: 8,
  },
  voiceButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    fontWeight: '500',
  },
  activeNavText: {
    fontSize: 12,
    color: '#C85A54',
    marginTop: 4,
    fontWeight: '600',
  },
});

export default UploadProductPage;