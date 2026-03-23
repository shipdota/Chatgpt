import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        # Load the local index.html
        await page.goto('file:///app/index.html')

        # Verify ARIA labels
        sidebar_toggle = page.locator('#sidebar-toggle')
        message_input = page.locator('#message-input')
        send_btn = page.locator('#send-btn')

        await expect(sidebar_toggle).to_have_attribute('aria-label', 'Toggle sidebar')
        await expect(message_input).to_have_attribute('aria-label', 'Message input')
        await expect(send_btn).to_have_attribute('aria-label', 'Send message')

        # Verify initial disabled state
        await expect(send_btn).to_be_disabled()

        # Type into input and verify enabled state
        await message_input.fill('Hello world!')
        await expect(send_btn).to_be_enabled()

        # Send message and verify disabled state again
        await send_btn.click()
        await expect(send_btn).to_be_disabled()

        # Take screenshot
        await page.screenshot(path='/app/screenshot.png')

        print("Playwright verification passed successfully!")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())