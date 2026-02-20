import {
  Button,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { useCart } from "./CartContext";

const Cart = () => {
  const { cart, removeItem } = useCart();

  return (
    <div style={{ marginTop: "2rem" }}>
      <Typography variant="h5">Shopping Cart</Typography>
      <List>
        {cart.length === 0 ? (
          <Typography variant="body1">Your cart is Empty</Typography>
        ) : (
          cart.map((item, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => removeItem(index)}
                >
                  Remove
                </Button>
              }
            >
              <ListItemText primary={item.name} secondary={`$${item.price}`} />
            </ListItem>
          ))
        )}
      </List>
    </div>
  );
};
export default Cart;
