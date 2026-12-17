Feature: Shopping Cart
  As an online shopper
  I want to manage items, apply discount codes, and see shipping fees
  So that I know the exact total before checking out

  Background:
    Given the customer has an empty shopping cart

  @smoke
  Scenario: Add one item to the cart
    When the customer adds 1 "Pen" to the cart
    Then the cart should contain 1 "Pen"
    And the subtotal should be "$2.00"

  @smoke
  Scenario: Add the same item twice
    When the customer adds 2 "Notebook" to the cart
    And the customer adds 3 "Notebook" to the cart
    Then the cart should contain 5 "Notebook"
    And the subtotal should be "$25.00"

  @regression
  Scenario: Remove an item from the cart
    Given the customer adds 2 "Pen" to the cart
    When the customer removes "Pen" from the cart
    Then the cart should not contain "Pen"
    And the total should be "$0.00"

  @smoke
  Scenario: Empty cart total is zero
    Then the subtotal should be "$0.00"
    And the shipping cost should be "$0.00"
    And the total should be "$0.00"

  @regression
  Scenario: Subtotal of mixed items using a data table
    When the customer adds these items:
      | item     | quantity |
      | Pen      | 2        |
      | Notebook | 1        |
      | Backpack | 1        |
    Then the subtotal should be "$49.00"
    And the shipping cost should be "$5.00"
    But the total should be "$54.00"

  @regression
  Scenario: Shipping is free when discounted subtotal is $50 or more
    When the customer adds 1 "Headphones" to the cart
    Then the subtotal should be "$60.00"
    And the shipping cost should be "$0.00"
    And the total should be "$60.00"

  @negative
  Scenario: Refuse adding quantity zero
    When the customer tries to add 0 "Pen" to the cart
    Then an error message "Quantity must be at least 1" should be shown

  @negative
  Scenario: Refuse adding an eleventh unit of an item
    Given the customer adds 10 "Pen" to the cart
    When the customer tries to add 1 "Pen" to the cart
    Then an error message "Cannot have more than 10 of any item" should be shown

  @negative
  Scenario: Invalid discount code is rejected
    Given the customer adds 1 "Backpack" to the cart
    When the customer applies discount code "BADCODE"
    Then an error message "Invalid code" should be shown

  @regression
  Scenario Outline: Discount codes and shipping boundary
    Given the customer has items worth <subtotal>
    When the customer applies discount code "<code>"
    Then the discounted subtotal should be <discounted>
    And the shipping cost should be <shipping>
    And the total should be <total>

    Examples:
      | subtotal  | code   | discounted | shipping | total    |
      | "$40.00"  | SAVE10 | "$36.00"   | "$5.00"  | "$41.00" |
      | "$60.00"  | SAVE10 | "$54.00"   | "$0.00"  | "$54.00" |
      | "$99.00"  | SAVE20 | "$99.00"   | "$0.00"  | "$99.00" |
      | "$100.00" | SAVE20 | "$80.00"   | "$0.00"  | "$80.00" |
      | "$50.00"  | NONE   | "$50.00"   | "$0.00"  | "$50.00" |
      | "$49.00"  | NONE   | "$49.00"   | "$5.00"  | "$54.00" |