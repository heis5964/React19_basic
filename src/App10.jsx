import axios from 'axios'

function App() {
  //1การใช้ Axios เป้นการยิง request ไปยัง server
  //1.1ติดตั้งไลบารี่ npm i axios
  //1.2การทดสอบการยิง request
  //สร้างตัวแปร url
  const url = 'https://jsonplaceholder.typicode.com/posts'
  const payload = { id: 1, name: 'nes' }

  //2สร้างฟังก์ชัน
  //API-->GET แสดง
  const doGet = async () => await axios.get(url)
  //API-->POST เพิ่ม
  const doPost = async () => await axios.post(url, payload)
  //API-->PUT แก้ไข
  const doPut = async () => await axios.put(url,payload)
  //API-->DELETE ลบข้อมูล
  const doRemove = async () => await axios.delete(url)



  return (
    <>
      {/* //3เรียกใช้งาน */}
      <div className='flex justify-between bg-gray-200'>
      <button onClick={doGet}>Get</button>
      <button onClick={doPost}>Post</button>
      <button onClick={doPut}>Put</button>
      <button onClick={doRemove}>Delete</button>
      </div>
    </>
  );
}

export default App;
