import { Button, Card, CardContent, Typography } from "@mui/material";
import { useCart } from "./CartContext";

const products = [
  { name: "Laptop", price: 1200 },
  { name: "Headphones", price: 200 },
  { name: "Smartphone", price: 800 },
];

const ProductList = () => {
  const { addItem } = useCart();
  return (
    <div style={{ display: "flex", gap: "1rem" }}>
      {products.map((product, idx) => (
        <Card key={idx} sx={{ minWidth: 200 }}>
          <CardContent>
            <Typography variant="h6">{product.name}</Typography>
            <Typography variant="body2">{product.price}</Typography>
            <Button
              color="primary"
              variant="contained"
              onClick={() => addItem(product)}
              sx={{ mt: 1 }}
            >
              Add to Cart
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ProductList;
