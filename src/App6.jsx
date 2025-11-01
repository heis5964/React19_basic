import { useRef } from "react";

function App() {
  //1การอ้างอิงข้อมูล
  //1.1กำหนดตัวแปรinputRefให้เป็นค่าว่าง
  const inputRef = useRef(null);

  //2.สร้างฟังก์ชันเพื่อกำหนดโฟกัสหน้าจอ
  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      {/* //3การเรียกใช้ข้อมูลมาแสดง */}
      <div className="border border-red-700">
        <input ref={inputRef} />
      </div>
      <button onClick={focusInput}>Focus</button>
    </>
  );
}

export default App;
