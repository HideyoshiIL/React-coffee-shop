import FirstBlock from "../fitst-block/first-block";
import SecondBlock from "../second-block/second-block";
import ThirdBlock from "../third-block/third-block";
import Footer from "../footer/footer";

import "./app.css"

function App() {
  return (
    <div className="app">
      <FirstBlock/>
      <SecondBlock/>
      <ThirdBlock/>
      <Footer/>
    </div>
  )
}

export default App;