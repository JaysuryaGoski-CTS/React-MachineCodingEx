import "./App.css";
import ShoppingCart from "./pages/ShoppingCart";
import PersistentTheme from "./pages/PersistentTheme";
import { ThemeContextProvider } from "./components/ThemeContext";
import { NotificationProvider } from "./components/NotificationContext";
import DemoNotification from "./components/DemoNotification";
function App() {
  return (
    <>
      <ThemeContextProvider>
        <PersistentTheme />

        <ShoppingCart />
      </ThemeContextProvider>
      <NotificationProvider>
        <DemoNotification />
      </NotificationProvider>
    </>
  );
}

export default App;
