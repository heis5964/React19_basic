import { useState } from "react";

function App() {
  //1การใช้เงื่อนไขif else
  //1.1กำหนดตัวแปรให้ค่าเป็นเท็จ
  const [display, setDisplay] = useState(false)


  return (
    <>
      {/* //2การเรียกใช้ตัวแปรอาร์เรย์มาแสดง */}
      {/* //2.1ถ้าตัวแปรdisplayเป็นจริงให้แสดง */}
      { display && <div>Message</div>}
      {/* เมื่อคลิกให้เงือนไขเป็นจริง */}
      <button onClick={() => setDisplay(!display)}>
        {/* กรณีเป็นจริงให้แสดงข้อความHide แต่ถ้าเป็นเท็จให้แสดงข้อความเป็นShow*/}
        {display ? 'Hide' : 'Show'}
      </button>
    </>
  );
}

export default App;
