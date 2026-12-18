# Helping Hands

Mudasir Hussain Bhat presented this payment gateway project online with **The Sparks Foundation**. The original presentation used Razorpay in test mode. The public demo now runs entirely in the browser, with no payment provider, payment credentials or money transfers.

[Open the live demo](https://listenmudasir.github.io/paymentgatwayintegration/) · [View the mobile layout](docs/mobile.png)

[![Helping Hands home page with children flying a kite in Hyderabad](docs/desktop.png)](https://listenmudasir.github.io/paymentgatwayintegration/)

## Try the flow

1. Select **Try the demo** and choose a sample amount.
2. Select **Simulate payment**. The result shows the sample amount and an actual charge of ₹0.
3. Choose **Spread the word** to copy the page link, or **Contact** to draft a message in your email app.

## Run locally

From the repository root, start a static server and open [localhost](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

There is no build step. The simulation works offline once the page has loaded.

## Implementation

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Landing page, demo panel and share dialog |
| [More_Pages](More_Pages/) | About page and contact form |
| [style.css](style.css) | Responsive layouts, typography and keyboard focus |
| [site.js](site.js) | Local simulation, clipboard fallback and email drafts |

The site has no payment verification backend or email delivery service. The contact form opens a draft addressed to the project's existing example address. Confirm the recipient before sending a message.

The kite illustration was generated for this project. The locally hosted typefaces are [Fraunces](fonts/fraunces-LICENSE.txt) and [DM Sans](fonts/dm-sans-LICENSE.txt), both under the SIL Open Font License.
