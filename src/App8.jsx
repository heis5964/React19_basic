import MyButton from "./MyButton";


function App() {
  //1การเรียกใช้Component MyButton

  //2สร้างฟังก์ชัน
  const handleClick = () => {
    alert('Button Clicked')
  }

  return (
    <>
      {/* //2เรียกใช้Component MyButton รับค่า prop */}
      <MyButton text='Click Me' clickHandle={handleClick} />
    </>
  );
}

export default App;
