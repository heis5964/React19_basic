import { useEffect, useState } from "react";

function App() {
  //1การFetchข้อมูล
  //1.1กำหนดตัวแปรเก็บข้อมูลตัวแปรอาร์เรย์
  const [products, setProducts] = useState([])

  //2ดึงข้อมูลจากAPIลิงค์ภายในนอกเพื่อนำข้อมูลมาใช้งาน
  useEffect(() =>{
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => setProducts(data))
  }, [])


  return (
    <>
      {/* //3การเรียกใช้ข้อมูลมาแสดง */}
      <ul>
        {products.map(item =>
          <li key={item.id}>
            {item.title} : {item.price}
          </li>
        )}
      </ul>
      
    </>
  );
}

export default App;
