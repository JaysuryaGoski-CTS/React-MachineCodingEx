import { Typography, Container } from "@mui/material";
import { CartProvider } from "../components/CartContext";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

export default function ShoppingCart() {
  return (
    <>
      <CartProvider>
        <Container sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom>
            🛍️ My Store
          </Typography>
          <ProductList />
          <Cart />
        </Container>
      </CartProvider>
    </>
  );
}
