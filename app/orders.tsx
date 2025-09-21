import React, { useState } from 'react';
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

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customerName: string;
  status: 'Delivered' | 'Pending' | 'Processing';
  items: number;
  amount: string;
}

const orders: Order[] = [
  {
    id: '1',
    orderNumber: '#1004',
    date: 'Aug 15, 2024',
    customerName: 'Priya Sharma',
    status: 'Delivered',
    items: 3,
    amount: '₹950',
  },
  {
    id: '2',
    orderNumber: '#1003',
    date: 'Aug 08, 2024',
    customerName: 'Rahul Kumar',
    status: 'Pending',
    items: 1,
    amount: '₹320',
  },
  {
    id: '3',
    orderNumber: '#1002',
    date: 'Aug 05, 2024',
    customerName: 'Anjali Singh',
    status: 'Pending',
    items: 2,
    amount: '₹675',
  },
  {
    id: '4',
    orderNumber: '#1001',
    date: 'Aug 01, 2024',
    customerName: 'Vikram Patel',
    status: 'Delivered',
    items: 5,
    amount: '₹1200',
  },
];

const MyOrdersEarnings: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('Month');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return '#28a745';
      case 'Pending':
        return '#dc3545';
      case 'Processing':
        return '#ffc107';
      default:
        return '#666';
    }
  };

  const handleGoBack = () => {
    console.log('Go back pressed');
  };

  const handleOrderPress = (orderNumber: string) => {
    console.log('Order pressed:', orderNumber);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders & Earnings</Text>
        <View style={styles.profileContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/32x32/4CAF50/FFFFFF?text=SD' }}
            style={styles.profileImage}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Earnings Card */}
        <View style={styles.earningsCard}>
          <Text style={styles.earningsLabel}>This Month's Earnings</Text>
          <View style={styles.earningsRow}>
            <Text style={styles.earningsAmount}>₹4,200</Text>
            <View style={styles.growthContainer}>
              <Ionicons name="trending-up" size={16} color="#28a745" />
              <Text style={styles.growthText}>+15%</Text>
            </View>
          </View>
          <Text style={styles.earningsSubtext}>Reflects completed orders</Text>
          
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Orders</Text>
              <Text style={styles.summaryValue}>32</Text>
            </View>
            <TouchableOpacity style={styles.periodSelector}>
              <Text style={styles.periodText}>{selectedPeriod}</Text>
              <Ionicons name="chevron-down" size={16} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Orders Section */}
        <View style={styles.ordersSection}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          
          {orders.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() => handleOrderPress(order.orderNumber)}
            >
              <View style={styles.orderHeader}>
                <Text style={styles.orderNumber}>Order {order.orderNumber}</Text>
                <Text style={styles.orderAmount}>{order.amount}</Text>
              </View>
              
              <Text style={styles.orderDate}>{order.date}</Text>
              <Text style={styles.customerName}>{order.customerName}</Text>
              
              <View style={styles.orderFooter}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                  <Text style={styles.statusText}>{order.status}</Text>
                </View>
                <Text style={styles.itemsCount}>{order.items} items</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Insights */}
        <View style={styles.insightsCard}>
          <View style={styles.insightsHeader}>
            <Ionicons name="bulb" size={24} color="#C85A54" />
            <Text style={styles.insightsTitle}>AI Insights</Text>
          </View>
          <Text style={styles.insightsText}>
            Try uploading 2 more products to boost visibility and reach more customers!
          </Text>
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
          <Ionicons name="list" size={24} color="#C85A54" />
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
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  profileContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  scrollView: {
    flex: 1,
  },
  earningsCard: {
    backgroundColor: '#fff',
    margin: 16,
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
  earningsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  earningsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  earningsAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 12,
  },
  growthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  growthText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#28a745',
    marginLeft: 4,
  },
  earningsSubtext: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  periodSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  periodText: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  ordersSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  orderCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C85A54',
  },
  orderDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 14,
    color: '#333',
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  itemsCount: {
    fontSize: 12,
    color: '#666',
  },
  insightsCard: {
    backgroundColor: '#FFF5F5',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE6E6',
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#C85A54',
    marginLeft: 8,
  },
  insightsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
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

export default MyOrdersEarnings;