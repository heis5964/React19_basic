import { useState } from "react";

function App() {
  //1การประกาศตัวแปรเพื่อเก็บชื่อ
  const [name, setName] = useState("Nes");

  //2สร้างฟังก์ชั่นเพื่อเปลี่ยนชื่อ
  const hldChaneName = () => {
    //2.1กำหนดค่าให้เป็น Thanes
    setName("Thanes");
  };

  return (
    <>
      {/* //3เรียกใช้ตัวแปร */}
      <h1>Hello {name}</h1>
      {/* //4การเปลี่ยนค่า */}
      <div className="border border-amber-500">
        {/* //4.1เมื่อการกรอกข้อมูลค่าจะแสดงในตัวแปรname */}
        <input onChange={(e) => setName(e.target.value)} />
      </div>
    </>
  );
}

export default App;
