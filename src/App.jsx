import Sobre from './sections/Sobre'
import Portifolio from './sections//Portifolio'
import Navbar from './sections/Navbar'
import Footer from './sections/Footer'
import Main from './sections/Main'
import Portfolio from './sections/Portifolio'
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Main />
        <Sobre />
        <Portifolio />
      </main>
      <Footer />
    </>
  );
}

export default App;