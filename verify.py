import asyncio
import os
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('file:///app/index.html')

        chat_messages = page.locator('#chat-messages')
        assert await chat_messages.get_attribute('aria-live') == 'polite'

        send_btn = page.locator('#send-btn')
        assert await send_btn.get_attribute('aria-label') == 'Send message'

        sidebar_toggle = page.locator('#sidebar-toggle')
        assert await sidebar_toggle.get_attribute('aria-label') == 'Toggle sidebar'

        message_input = page.locator('#message-input')
        assert await message_input.get_attribute('aria-label') == 'Message input'

        os.makedirs('/home/jules/verification/screenshots', exist_ok=True)
        await page.screenshot(path='/home/jules/verification/screenshots/verification.png')

        await browser.close()
        print("Playwright verification passed.")

if __name__ == '__main__':
    asyncio.run(run())
