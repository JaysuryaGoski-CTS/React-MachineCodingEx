import "./App.css";
import ShoppingCart from "./pages/ShoppingCart";
import PersistentTheme from "./pages/PersistentTheme";
import { ThemeContextProvider } from "./components/ThemeContext";
function App() {
  return (
    <>
      <ThemeContextProvider>
        <PersistentTheme />

        <ShoppingCart />
      </ThemeContextProvider>
    </>
  );
}

export default App;
