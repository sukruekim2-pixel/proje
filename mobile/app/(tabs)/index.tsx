import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image, 
  SafeAreaView, 
  Platform, 
  StatusBar,
  ActivityIndicator 
} from 'react-native';
import axios from 'axios';

// ÖNEMLİ: Kendi bilgisayarının IPv4 adresini buraya yazmalısın.
// Örnek: 'http://192.168.1.105:5000/api/products'
const API_URL = 'http://192.168.1.105:5000/api/products'; 

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend'den ürünleri çeken asenkron fonksiyon
  const getProducts = async () => {
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    // Uygulama açıldığında verileri çek
    getProducts();

    // Veriyi her 5 saniyede bir otomatik yenile (Veri senkronizasyonu kanıtı)
    const interval = setInterval(getProducts, 5000); 
    
    // Bileşen kapandığında hafıza sızıntısını önlemek için interval'i temizle
    return () => clearInterval(interval);
  }, []);

  // Liste elemanı tasarımı (RenderItem)
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image 
        source={{ uri: item.image_url || 'https://via.placeholder.com/150' }} 
        style={styles.image} 
      />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description || "Açıklama belirtilmedi."}
        </Text>
        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>
            {/* 0 TL Kontrolü: Ödev isterlerine göre Bağış etiketi */}
            {Number(item.price) === 0 ? '❤️ BAĞIŞ' : `${item.price} TL`}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>🌿 EcoCampus Vitrin</Text>
      </View>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#2ecc71" />
          <Text>Ürünler Yükleniyor...</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 15 }}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 50 }}>Henüz ilan bulunmuyor.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    // Android ve iOS çentik (notch) ayarı
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    padding: 20,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'white',
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3, // Android gölge
    shadowColor: '#000', // iOS gölge
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  info: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    marginVertical: 5,
  },
  priceBadge: {
    backgroundColor: '#e8f5e9',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 5,
  },
  priceText: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: 'bold',
  }
});