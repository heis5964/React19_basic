import { useState } from "react";

function App() {
  //1การค้นหาข้อมูล
  //1.1กำหนดตัวแปร
  const [products, setProducts] = useState([
    { id: 1, barcode: "111", name: "Product 1", price: 100 },
    { id: 2, barcode: "222", name: "Product 2", price: 200 },
    { id: 3, barcode: "333", name: "Product 3", price: 300 },
  ]);

  //2กำหนดค่าตัวแปร
  const [id, setID] = useState(0);
  const [barcode, setBarcode] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);

  //3สร้างฟังก์ชันค้นหาข้อมูล
  const searchProduct = () => {
    const res = products.filter((p) => p.barcode === barcode);
    setID(res[0].id);
    setName(res[0].name);
    setPrice(res[0].price);
  };

  return (
    <>
      {/* //3การเรียกใช้ข้อมูลมาแสดง */}
      <div className="border border-red-700">
        {/* 3.1กำหนดค่าอีเวนในการกรอกข้อมูลสำหรับค้นหา */}
        <input onChange={(e) => setBarcode(e.target.value)} />
      </div>
      {/* 3.2เมื่อคลิกปุ่มค้นหาให้เรียกใช้ฟังก์ชันsearchProduct */}
      <button onClick={searchProduct}>ค้นหา</button>
      {/* 3.3กำหนดตัวแปรในการแสดงข้อมูลที่ค้นหา */}
      <div>id = {id}</div>
      <div>name = {name}</div>
      <div>price = {price}</div>
    </>
  );
}

export default App;
