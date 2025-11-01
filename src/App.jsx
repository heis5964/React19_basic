import Swal from 'sweetalert2'

function App() {
  //1การใช้ sweetalert2
  //1.1ติดตั้งไลบารี่ npm i sweetalert2
  //สร้างฟังก์ชัน
  const handleClick = () => {
    Swal.fire({
      title: 'Hello Thanes',
      text: 'I \'ve been clicked',
      icon: 'success'
    })
  }




  return (
    <>
      {/* //3เรียกใช้งาน */}

      <button 
        onClick={handleClick}
        className='flex bg-red-600 rounded-md p-4 text-white'>
        Click Me
      </button>
    </>
  );
}

export default App;
