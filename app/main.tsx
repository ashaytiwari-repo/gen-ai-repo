import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const KalaAIHomePage = () => {
    const handleUploadProduct = () => {
        console.log('Upload Product pressed');
        router.push('./uploadproduct');
    };

    const handleMarketplace = () => {
        console.log('Marketplace pressed');
        router.push('./marketplace');
    };

    const handleGenerateDescription = () => {
        console.log('Generate Description pressed');
    };

    const handleMyOrders = () => {
        console.log('My Orders pressed');
        router.push('./orders')
    };

    const handleVoiceAssist = () => {
        console.log('Voice Assist pressed');
    };

    const handleTrainingTip = (tipTitle: string) => {
        console.log('Training tip pressed:', tipTitle);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.appName}>KalaAI</Text>
                    <View style={styles.profileContainer}>
                        <Image
                            source={{ uri: 'https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=SD' }}
                            style={styles.profileImage}
                        />
                    </View>
                </View>

                {/* Welcome Section */}
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeText}>Welcome, Sita Devi 👋</Text>
                    <Text style={styles.subtitleText}>Your craft, your market, powered by AI.</Text>
                </View>

                {/* Main Action Cards */}
                <View style={styles.actionCardsContainer}>
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.actionCard} onPress={handleUploadProduct}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="camera" size={24} color="#C85A54" />
                            </View>
                            <Text style={styles.actionText}>Upload Product</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionCard} onPress={handleGenerateDescription}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="document-text" size={24} color="#C85A54" />
                            </View>
                            <Text style={styles.actionText}>Generate Description</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.singleActionCard} onPress={handleMyOrders}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="cube" size={24} color="#C85A54" />
                        </View>
                        <Text style={styles.actionText}>My Orders</Text>
                    </TouchableOpacity>
                </View>

                {/* Voice Assistant */}
                <View style={styles.voiceAssistSection}>
                    <TouchableOpacity style={styles.voiceButton} onPress={handleVoiceAssist}>
                        <Ionicons name="mic" size={32} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.voiceText}>Voice Assist</Text>
                </View>

                {/* Training Tips Section */}
                <View style={styles.trainingSection}>
                    <Text style={styles.sectionTitle}>Artisan Training Tips</Text>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.trainingTipsContainer}
                    >
                        <TouchableOpacity
                            style={styles.trainingTip}
                            onPress={() => handleTrainingTip('How to click good product photos')}
                        >
                            <Image
                                source={{ uri: 'https://via.placeholder.com/160x120/8B4513/FFFFFF?text=Photo+Tips' }}
                                style={styles.trainingImage}
                            />
                            <Text style={styles.trainingTipText}>How to click good product photos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.trainingTip}
                            onPress={() => handleTrainingTip('Best packaging practices')}
                        >
                            <Image
                                source={{ uri: 'https://via.placeholder.com/160x120/D2691E/FFFFFF?text=Packaging' }}
                                style={styles.trainingImage}
                            />
                            <Text style={styles.trainingTipText}>Best packaging practices</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.trainingTip}
                            onPress={() => handleTrainingTip('Marketing your crafts')}
                        >
                            <Image
                                source={{ uri: 'https://via.placeholder.com/160x120/CD853F/FFFFFF?text=Marketing' }}
                                style={styles.trainingImage}
                            />
                            <Text style={styles.trainingTipText}>Marketing your crafts</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity style={styles.navItem}>
                    <Ionicons name="home" size={24} color="#C85A54" />
                    <Text style={styles.activeNavText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={handleMarketplace}>
                    <Ionicons name="storefront-outline" size={24} color="#999" />
                    <Text style={styles.navText}>Marketplace</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={handleUploadProduct}>
                    <Ionicons name="cloud-upload-outline" size={24} color="#999" />
                    <Text style={styles.navText}>Upload</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={handleMyOrders}>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    appName: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2E7D32',
    },
    profileContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    welcomeSection: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    subtitleText: {
        fontSize: 16,
        color: '#666',
    },
    actionCardsContainer: {
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        gap: 15,
    },
    actionCard: {
        flex: 1,
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    singleActionCard: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        width: '48%',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FFF5F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    actionText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
        textAlign: 'center',
    },
    voiceAssistSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    voiceButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#C85A54',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    voiceText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    trainingSection: {
        paddingLeft: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 16,
    },
    trainingTipsContainer: {
        paddingRight: 20,
    },
    trainingTip: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginRight: 16,
        overflow: 'hidden',
        width: 160,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    trainingImage: {
        width: '100%',
        height: 120,
    },
    trainingTipText: {
        padding: 12,
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
        lineHeight: 18,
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

export default KalaAIHomePage;