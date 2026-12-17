package shop;

import io.cucumber.java.ParameterType;

public class ParameterTypes {

    @ParameterType("\"\\$([0-9]+\\.[0-9]{2})\"")
    public double money(String amount) {
        return Double.parseDouble(amount);
    }
}