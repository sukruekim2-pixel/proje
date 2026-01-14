import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [products, setProducts] = useState([]);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [newProduct, setNewProduct] = useState({
    title: '', price: '', description: '', image_url: '', category_id: 1
  });

  // Giriş Yapma
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      alert("Giriş Başarılı!");
    } catch (error) { alert("Hata!"); }
  };

  // Ürünleri Getir
  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:5000/api/products');
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Ürün Ekle
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', newProduct, {
        headers: { Authorization: token }
      });
      fetchProducts(); // Listeyi yenile
      alert("Ürün Eklendi");
    } catch (error) { alert("Hata"); }
  };

  // Ürün Sil
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  if (!token) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Giriş Yap</h2>
        <form onSubmit={handleLogin}>
          <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/>
          <input type="password" placeholder="Şifre" onChange={e => setPassword(e.target.value)} /><br/>
          <button type="submit">Giriş</button>
        </form>
        <p>Not: Önce Postman'den veya Mobilden kayıt olman lazım.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>EcoCampus Yönetim Paneli</h1>
      <button onClick={() => { localStorage.removeItem('token'); setToken(null); }}>Çıkış Yap</button>
      
      <h3>Yeni İlan Ver</h3>
      <form onSubmit={handleAddProduct} style={{ display: 'flex', gap: 10 }}>
        <input placeholder="Başlık" onChange={e => setNewProduct({...newProduct, title: e.target.value})} />
        <input placeholder="Fiyat (0=Bağış)" onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
        <input placeholder="Resim URL" onChange={e => setNewProduct({...newProduct, image_url: e.target.value})} />
        <button type="submit">Ekle</button>
      </form>

      <h3>İlanlarım</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr><th>Başlık</th><th>Fiyat</th><th>İşlem</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.price == 0 ? "BAĞIŞ" : p.price + " TL"}</td>
              <td><button onClick={() => handleDelete(p.id)} style={{color:'red'}}>Sil</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;