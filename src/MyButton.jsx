//สร้างcomponets พร้อมส่งค่าprop
const MyButton = ({ text, clickHandle }) => {
  return (
    <div>
        <button onClick={clickHandle}>
            { text }
        </button>
    </div>
  )
}
export default MyButton