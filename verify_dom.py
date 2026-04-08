import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('file:///app/index.html')

        # Assert aria-live on chat messages
        chat_messages = page.locator('#chat-messages')
        await expect(chat_messages).to_have_attribute('aria-live', 'polite')

        # Assert aria-labels
        sidebar_toggle = page.locator('#sidebar-toggle')
        await expect(sidebar_toggle).to_have_attribute('aria-label', 'Toggle sidebar')

        send_btn = page.locator('#send-btn')
        await expect(send_btn).to_have_attribute('aria-label', 'Send message')

        message_input = page.locator('#message-input')
        await expect(message_input).to_have_attribute('aria-label', 'Message input')

        # Assert aria-hidden on SVGs
        svgs = page.locator('svg.icon')
        count = await svgs.count()
        for i in range(count):
            await expect(svgs.nth(i)).to_have_attribute('aria-hidden', 'true')

        print("All assertions passed!")
        await browser.close()

asyncio.run(main())
