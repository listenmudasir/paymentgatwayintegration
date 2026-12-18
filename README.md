# Helping Hands

Mudasir Hussain Bhat presented this payment gateway project online with **The Sparks Foundation**. It uses the original **Razorpay Payment Button** in [Test Mode](https://razorpay.com/blog/how-to-accept-payments-online/). No real donations are collected.

[Open the live demo](https://listenmudasir.github.io/paymentgatwayintegration/) · [View the mobile layout](docs/mobile.png) · [See the Razorpay test checkout](docs/checkout.png)

[![Helping Hands home page with children flying a kite in Hyderabad](docs/desktop.png)](https://listenmudasir.github.io/paymentgatwayintegration/)

## Try the flow

1. Select **Try the demo**. The site checks the original button’s mode with Razorpay.
2. Select **Donate Now** to open Razorpay’s hosted checkout. Check the **Test Mode** label and use only test details. Close the panel to leave without submitting anything.
3. Choose **Spread the word** to copy the page link, or **Contact** to draft a message in your email app.

## Run locally

From the repository root, start a static server and open [localhost](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

There is no build step. The gateway requires internet access. The site keeps checkout hidden if the button preferences are unavailable, the mode is unknown, or Razorpay reports live mode.

## Implementation

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Landing page, demo panel and share dialog |
| [More_Pages](More_Pages/) | About page and contact form |
| [style.css](style.css) | Responsive layouts, typography and keyboard focus |
| [site.js](site.js) | Test mode check, Razorpay widget, clipboard fallback and email drafts |

The site has no payment verification backend or email delivery service. The contact form opens a draft addressed to the project's existing example address. Confirm the recipient before sending a message.

The kite illustration was generated for this project. The locally hosted typefaces are [Fraunces](fonts/fraunces-LICENSE.txt) and [DM Sans](fonts/dm-sans-LICENSE.txt), both under the SIL Open Font License.

## Test the checkout guard

The browser tests run the site's JavaScript with intercepted requests. They verify that the widget stays hidden in live mode, when the mode is missing or malformed, when the provider is unreachable, or when the widget disagrees with the mode check. They also check that reopening the panel loads the verified button only once.

Run these commands in a Python virtual environment from the repository root.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/test_checkout.py -v
```

If Chromium is already installed, set `CHROMIUM_PATH` to its executable path and skip the browser download. The tests use a stand-in for Razorpay and never submit a payment.
