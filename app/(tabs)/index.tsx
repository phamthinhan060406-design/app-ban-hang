import { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const products = [
  // ÁO
  { id: '1', name: 'Áo thun', price: 100000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '2', name: 'Áo hoodie', price: 300000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '3', name: 'Áo sơ mi', price: 200000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '4', name: 'Áo khoác', price: 400000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '5', name: 'Áo polo', price: 180000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '6', name: 'Áo len', price: 220000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },

  // QUẦN
  { id: '7', name: 'Quần jean', price: 250000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '8', name: 'Quần short', price: 150000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '9', name: 'Quần kaki', price: 270000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '10', name: 'Quần thể thao', price: 200000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '11', name: 'Quần baggy', price: 230000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '12', name: 'Quần tây', price: 300000, category: 'Quần', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },

  // GIÀY
  { id: '13', name: 'Giày sneaker', price: 500000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '14', name: 'Giày thể thao', price: 550000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '15', name: 'Dép sandal', price: 120000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '16', name: 'Giày lười', price: 350000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '17', name: 'Giày da', price: 600000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '18', name: 'Giày cao gót', price: 450000, category: 'Giày', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },

  // BONUS (đa dạng hơn)
  { id: '19', name: 'Balo', price: 200000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg' },
  { id: '20', name: 'Mũ lưỡi trai', price: 90000, category: 'Áo', img: 'https://i.imgur.com/2nCt3Sbl.jpg=' },
];
  // Lọc sản phẩm
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  // Thêm giỏ
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Tổng tiền
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // ================== MÀN HÌNH CHI TIẾT ==================
  if (selectedProduct) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: selectedProduct.img }} style={styles.detailImg} />
        <Text style={styles.name}>{selectedProduct.name}</Text>
        <Text style={styles.price}>{selectedProduct.price}đ</Text>

        <TouchableOpacity style={styles.button} onPress={() => addToCart(selectedProduct)}>
          <Text style={styles.buttonText}>Thêm vào giỏ</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setSelectedProduct(null)}>
          <Text style={{ marginTop: 10, color: 'blue' }}>← Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ================== MÀN HÌNH CHÍNH ==================
  return (
    <View style={styles.container}>

      <Text style={styles.title}>🛒 Shop thời trang</Text>

      {/* Bộ lọc */}
      <View style={styles.filter}>
        {['All', 'Áo', 'Quần', 'Giày'].map((item) => (
          <TouchableOpacity 
            key={item}
            style={[
              styles.filterBtn,
              selectedCategory === item && { backgroundColor: 'blue' }
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text style={{ color: selectedCategory === item ? '#fff' : '#000' }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Danh sách */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedProduct(item)}>
            <View style={styles.card}>
              <Image source={{ uri: item.img }} style={styles.image} />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}đ</Text>

              <TouchableOpacity style={styles.button} onPress={() => addToCart(item)}>
                <Text style={styles.buttonText}>Thêm vào giỏ</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Giỏ hàng */}
      <View style={styles.cart}>
        <Text>🧾 Giỏ hàng: {cart.length} sản phẩm</Text>
        <Text style={styles.total}>Tổng: {total}đ</Text>
      </View>

    </View>
  );
}

// STYLE
const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f2f2f2' },

  title: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: 10
  },

  filter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10
  },

  filterBtn: {
    padding: 8,
    backgroundColor: '#ddd',
    borderRadius: 5
  },

  card: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 8,
    borderRadius: 10
  },

  image: {
    width: '100%',
    height: 120,
    borderRadius: 10
  },

  detailImg: {
    width: '100%',
    height: 200,
    borderRadius: 10
  },

  name: { fontSize: 18, marginTop: 5 },

  price: { color: 'green', marginBottom: 5 },

  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center'
  },

  cart: {
    backgroundColor: '#fff',
    padding: 10,
    marginTop: 10,
    borderRadius: 10
  },

  total: {
    color: 'red',
    fontSize: 16
  }
});