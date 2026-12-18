"""Exercise the real page and site.js without contacting a payment service."""

import os
from pathlib import Path
import unittest

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://demo.test/'
PREFERENCES = 'https://api.razorpay.com/v1/payment_buttons/pl_GaIl3k4bWxETSQ/button_preferences'
WIDGET = 'https://checkout.razorpay.com/v1/payment-button.js'


class CheckoutTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        path = os.environ.get('CHROMIUM_PATH')
        cls.browser = pw.chromium.launch(executable_path=path, chromium_sandbox=True)
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page()
        self.addCleanup(self.page.close)
        self.preferences = {'is_test_mode': True}
        self.badge_opacity = '1'
        self.requests = []
        self.page.route('**/*', self.respond)
        self.page.goto(SITE)
        self.assertEqual(self.requests, [])
        self.panel = self.page.locator('#checkout')

    def respond(self, route):
        url = route.request.url
        if url.startswith(SITE):
            name = url[len(SITE):].split('?')[0] or 'index.html'
            if name in ('index.html', 'site.js', 'style.css'):
                route.fulfill(path=ROOT / name)
            else:
                route.fulfill(status=204)
            return

        self.requests.append(url)
        if url == PREFERENCES and self.preferences is not None:
            route.fulfill(json=self.preferences, headers={'Access-Control-Allow-Origin': '*'})
        elif url == WIDGET:
            # Stub only the provider's DOM contract. No payment links or forms.
            route.fulfill(content_type='application/javascript', body=f"""
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'PaymentButton';
                document.currentScript.parentElement.append(button);
                const badge = document.createElement('span');
                badge.className = 'test-mode-badge';
                badge.style.opacity = '{self.badge_opacity}';
                document.body.append(badge);
            """)
        else:
            route.abort()

    def open_demo(self):
        self.page.locator('.actions a[href="#donate"]').click()

    def test_verified_button_loads_only_once(self):
        self.open_demo()
        expect(self.panel).to_be_visible()
        expect(self.panel.locator('script')).to_have_attribute(
            'data-payment_button_id', 'pl_GaIl3k4bWxETSQ')
        self.page.locator('#donate .cancel').click()
        expect(self.panel).to_be_hidden()
        self.open_demo()
        expect(self.panel).to_be_visible()
        self.assertEqual(self.requests, [PREFERENCES, WIDGET])

    def assert_blocked(self, response):
        self.preferences = response
        self.open_demo()
        expect(self.page.locator('#status')).to_contain_text('Checkout is disabled')
        expect(self.panel).to_be_hidden()
        self.assertEqual(self.requests, [PREFERENCES])

    def test_live_mode(self):
        self.assert_blocked({'is_test_mode': False})

    def test_missing_mode(self):
        self.assert_blocked({})

    def test_string_is_not_boolean_true(self):
        self.assert_blocked({'is_test_mode': 'true'})

    def test_provider_unreachable(self):
        self.assert_blocked(None)

    def test_widget_disagrees_with_preferences(self):
        self.badge_opacity = '0'
        self.open_demo()
        expect(self.page.locator('.test-mode-badge')).to_be_attached()
        expect(self.panel).to_be_hidden()
        self.assertEqual(self.requests, [PREFERENCES, WIDGET])


if __name__ == '__main__':
    unittest.main()
