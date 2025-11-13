import { it, expect, describe, vi, beforeEach } from "vitest";
import { useLocation } from "react-router";
import { MemoryRouter } from "react-router";
import { userEvent } from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import axios from "axios";
import PaymentSummary from "./PaymentSummary";

vi.mock("axios");
describe("PaymentSummary component", () => {
  let loadCartData;
  let paymentSummary;
  let user;

  beforeEach(() => {
    paymentSummary = {
            totalItems: 11,
            productCostCents: 30037,
            shippingCostCents: 499,
            totalCostBeforeTaxCents: 30536,
            taxCents: 3054,
            totalCostCents: 33590,
          },
       
    
      (loadCartData = vi.fn());
      user = userEvent.setup();
  });

  it("ha the correct dollar amounts", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCartData={loadCartData} />
      </MemoryRouter>
    );

    expect(
        screen.getByText("Items (11):")
    ).toBeInTheDocument();
 
    expect(
        screen.getByTestId('payment-summary-total')
    ).toHaveTextContent("$335.90");

    expect(
        screen.getByTestId('payment-summary-tax')
    ).toHaveTextContent("$30.54");

    expect(
        screen.getByTestId('payment-summary-product-cost')
    ).toHaveTextContent("$300.37");

    expect(
        screen.getByTestId('payment-summary-shipping')
    ).toHaveTextContent("$4.99");

    expect(
        screen.getByTestId('payment-summary-before-tax')
    ).toHaveTextContent("$305.36");
  });

  it("places order corrrectly", async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    }



    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCartData={loadCartData} />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId("place-order-button");
    await user.click(placeOrderButton);
    expect(axios.post).toBeCalledWith('/api/orders');
    expect(loadCartData).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent("/orders");
  })
});
