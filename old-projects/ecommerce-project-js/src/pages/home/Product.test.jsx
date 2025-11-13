import { it, expect, describe, vi, beforeEach } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import axios from "axios";
import Product from "./Product";

vi.mock("axios");

describe("Product Component", () => {
  let product;
  let user;
  let loadCartData;

  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    user = userEvent.setup();
    loadCartData = vi.fn();
  });

  it("displays correctly", () => {
    render(<Product product={product} loadCartData={loadCartData} />);
    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")
    ).toBeInTheDocument();
    expect(screen.getByText("$10.90")).toBeInTheDocument();
    expect(screen.getByTestId("product-image")).toHaveAttribute(
      "src",
      "images/products/athletic-cotton-socks-6-pairs.jpg"
    );
    expect(screen.getByTestId("product-rating-stars")).toHaveAttribute(
      "src",
      "images/ratings/rating-45.png"
    );
    expect(screen.getByText("87")).toBeInTheDocument();
  });


  it("adds a product to the cart", async () => {
    render(<Product product={product} loadCartData={loadCartData} />);
    const addToCartButton = screen.getByTestId("add-to-cart-button");
    await user.click(addToCartButton);

    expect(axios.post).toBeCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });

    expect(loadCartData).toHaveBeenCalled();
  });


  it('selects the correct quantity', async () => {
    render(<Product product={product} loadCartData={loadCartData} />);
    const quantitySelector = screen.getByTestId('product-quantity-container');
    expect(quantitySelector).toHaveValue('1');

    await user.selectOptions(quantitySelector, '3');
    expect(quantitySelector).toHaveValue('3');

    const addToCartButton = screen.getByTestId("add-to-cart-button");
    await user.click(addToCartButton);
    
    expect(axios.post).toBeCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 3,
    });

    expect(loadCartData).toHaveBeenCalled();
  });
});
