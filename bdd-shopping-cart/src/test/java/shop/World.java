package shop;

public class World {
    public Cart cart;
    public Exception lastException;

    public void reset() {
        cart = new Cart();
        lastException = null;
    }
}