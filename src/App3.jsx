import { useState } from "react";

function App() {
  //1การประกาศตัวแปรเพื่อเก็บตัวแปรอาร์เรย์ ประกอบด้วยออบเจ็ตสินค้าสามชนิด
  //1.1ตัวแปรproducts-->ใช้อ่าน
  //1.2ตัวแปรsetProducts-->ใช้เปลี่ยนค่า
  const [products, setProducts] = useState([
    { id: 1, name: 'Product 1', price: 100},
    { id: 2, name: 'Product 2', price: 200},
    { id: 3, name: 'Product 3', price: 300}
  ]);



  return (
    <>
      {/* //2การเรียกใช้ตัวแปรอาร์เรย์มาแสดง */}
      <ul className="ml-2">
        {
          //2.1กำหนดตัวแปรitemเพื่อดึงข้อมูลมาแสดง
          products.map((item)=>(
            //2.2การกำหนดคีย์ข้อมูลไม่ซ้ำกัน
            <li key={item.id}>
              {item.name} : {item.price}
            </li>
          ))
        }
      </ul>
    </>
  );
}

export default App;
