package shop;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

public class Cart {
    private static final Map<String, Double> CATALOGUE = Map.of(
            "Pen", 2.0,
            "Notebook", 5.0,
            "Backpack", 40.0,
            "Headphones", 60.0);

    private static final int MAX_QUANTITY = 10;

    private final Map<String, Integer> items = new HashMap<>();
    private String discountCode = "NONE";
    private Double customSubtotalOverride = null;

    public void addItem(String item, int quantity) {
        if (quantity < 1) {
            throw new IllegalArgumentException("Quantity must be at least 1");
        }
        if (!CATALOGUE.containsKey(item)) {
            throw new IllegalArgumentException("Unknown item: " + item);
        }
        int newQty = items.getOrDefault(item, 0) + quantity;
        if (newQty > MAX_QUANTITY) {
            throw new IllegalArgumentException("Cannot have more than 10 of any item");
        }
        items.put(item, newQty);
        customSubtotalOverride = null;
    }

    public void removeItem(String item) {
        items.remove(item);
    }

    public int getQuantity(String item) {
        return items.getOrDefault(item, 0);
    }

    public boolean containsItem(String item) {
        return items.containsKey(item);
    }

    public Map<String, Integer> getItems() {
        return Collections.unmodifiableMap(items);
    }

    public void setExactSubtotal(double amount) {
        items.clear();
        this.customSubtotalOverride = amount;
    }

    public double getSubtotal() {
        if (customSubtotalOverride != null) {
            return customSubtotalOverride;
        }
        double total = 0.0;
        for (Map.Entry<String, Integer> entry : items.entrySet()) {
            total += CATALOGUE.get(entry.getKey()) * entry.getValue();
        }
        return round(total);
    }

    public void applyDiscountCode(String code) {
        if (code == null || code.equalsIgnoreCase("NONE")) {
            this.discountCode = "NONE";
            return;
        }
        if (!code.equals("SAVE10") && !code.equals("SAVE20")) {
            throw new IllegalArgumentException("Invalid code");
        }
        this.discountCode = code;
    }

    public double getDiscountedSubtotal() {
        double subtotal = getSubtotal();
        if (discountCode.equals("SAVE10")) {
            return round(subtotal * 0.90);
        }
        if (discountCode.equals("SAVE20") && subtotal >= 100.0) {
            return round(subtotal * 0.80);
        }
        return round(subtotal);
    }

    public double getShippingCost() {
        double discounted = getDiscountedSubtotal();
        if (discounted == 0.0) {
            return 0.0;
        }
        return discounted >= 50.0 ? 0.0 : 5.0;
    }

    public double getTotal() {
        return round(getDiscountedSubtotal() + getShippingCost());
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}