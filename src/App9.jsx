import Panel from "./Panel";

function App() {
  //1การเรียกใช้Component Panel Children



  return (
    <>
      {/* //2เรียกใช้Component Panel Children รับค่า prop */}
      <Panel>
        <h1>Content</h1>
      </Panel>
    </>
  );
}

export default App;
