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
      <button
        className="bg-amber-600 rounded-md text-center text-white"
        //4เรียกใช้ฟังก์ชัน
        onClick={hldChaneName}
      >
        Chane Name
      </button>
    </>
  );
}

export default App;
