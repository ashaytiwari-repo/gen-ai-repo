import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
}

const relatedProducts: Product[] = [
  {
    id: '1',
    name: 'Terracotta Warrior Figurine',
    price: '₹850',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop',
  },
  {
    id: '2',
    name: 'Embroidered Silk Cushion Cover',
    price: '₹650',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop',
  },
  {
    id: '3',
    name: 'Brass Oil Lamp',
    price: '₹1,200',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop',
  },
];

const ProductDetailsPage: React.FC = () => {
  const handleGoBack = () => {
    console.log('Go back pressed');
  };

  const handleBuyNow = () => {
    console.log('Buy Now pressed');
  };

  const handlePlayAudioStory = () => {
    console.log('Play Audio Story pressed');
  };

  const handleRelatedProduct = (productName: string) => {
    console.log('Related product pressed:', productName);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer} >
          <Image
            source={{ 
              uri: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=300&fit=crop'
            }}
            style={styles.productImage}
          />
          <View style={styles.imageOverlay}>
            <Text style={styles.productTitle}>Hand-Painted Warli Art Plate</Text>
          </View>
        </View>

        {/* Price */}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹ 1,250</Text>
        </View>

        {/* Buy Now Button */}
        <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>

        {/* Artisan's Story Section */}
        <View style={styles.storySection}>
          <Text style={styles.sectionTitle}>Artisan's Story</Text>
          <Text style={styles.storyText}>
            This exquisite Warli art plate is handcrafted by Smt. Kamal Devi, a master artisan from the Warli tribe in Maharashtra. Each brushstroke narrates ancient tales of village life, nature, and community, passed down through generations. Your purchase directly supports her family and preserves this rich cultural heritage.
          </Text>

          <TouchableOpacity style={styles.audioButton} onPress={handlePlayAudioStory}>
            <Ionicons name="play-circle-outline" size={20} color="#666" />
            <Text style={styles.audioButtonText}>Play Audio Story</Text>
          </TouchableOpacity>
        </View>

        {/* Authentic Badge */}
        <View style={styles.badgeContainer}>
          <TouchableOpacity style={styles.authenticBadge}>
            <Ionicons name="star" size={16} color="#4CAF50" />
            <Text style={styles.badgeText}>Authentic ODOP Product</Text>
          </TouchableOpacity>
        </View>

        {/* More from KalaAI */}
        <View style={styles.relatedSection}>
          <Text style={styles.sectionTitle}>More from KalaAI</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.relatedProductsContainer}
          >
            {relatedProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.relatedProduct}
                onPress={() => handleRelatedProduct(product.name)}
              >
                <Image
                  source={{ uri: product.image }}
                  style={styles.relatedProductImage}
                />
                <View style={styles.relatedProductInfo}>
                  <Text style={styles.relatedProductName} numberOfLines={2}>
                    {product.name}
                  </Text>
                  <Text style={styles.relatedProductPrice}>{product.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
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
          <Ionicons name="cloud-upload-outline" size={24} color="#999" />
          <Text style={styles.navText}>Upload</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="list-outline" size={24} color="#C85A54" />
          <Text style={styles.activeNavText}>Orders</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 32,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 250,
  },
  productImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 16,
  },
  productTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  priceContainer: {
    padding: 20,
    backgroundColor: '#fff',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C85A54',
  },
  buyButton: {
    marginHorizontal: 20,
    backgroundColor: '#C85A54',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  storySection: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  storyText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 16,
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  audioButtonText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500',
  },
  badgeContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  authenticBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginLeft: 8,
  },
  relatedSection: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  relatedProductsContainer: {
    paddingRight: 20,
  },
  relatedProduct: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 16,
    width: 140,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  relatedProductImage: {
    width: '100%',
    height: 100,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  relatedProductInfo: {
    padding: 12,
  },
  relatedProductName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
    lineHeight: 16,
  },
  relatedProductPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#C85A54',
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

export default ProductDetailsPage;