import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <ProductCard />
        <ProductList />
      </main>
      <Footer />
    </>
  );
}

export default App;