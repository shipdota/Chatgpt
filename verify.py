from playwright.sync_api import sync_playwright
import os

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        file_url = f"file://{os.path.abspath('index.html')}"
        page.goto(file_url)

        # Verify ARIA labels and attributes
        assert page.locator('#sidebar-toggle').get_attribute('aria-label') == 'Toggle sidebar'
        assert page.locator('#send-btn').get_attribute('aria-label') == 'Send message'
        assert page.locator('#chat-messages').get_attribute('aria-live') == 'polite'

        # Verify aria-hidden on SVGs
        assert page.locator('.new-chat-btn svg').get_attribute('aria-hidden') == 'true'
        assert page.locator('#sidebar-toggle svg').get_attribute('aria-hidden') == 'true'
        assert page.locator('#send-btn svg').get_attribute('aria-hidden') == 'true'

        os.makedirs('/home/jules/verification/screenshots', exist_ok=True)
        page.screenshot(path='/home/jules/verification/screenshots/a11y_update.png')
        browser.close()
        print("Verification successful")

if __name__ == '__main__':
    main()
