import asyncio
import os
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        # Get the absolute path to the index.html file
        file_path = f"file://{os.path.abspath('index.html')}"

        await page.goto(file_path)

        # Check accessibility attributes
        sidebar_btn = page.locator('#sidebar-toggle')
        send_btn = page.locator('#send-btn')
        message_input = page.locator('#message-input')

        assert await sidebar_btn.get_attribute('aria-label') == 'Toggle sidebar'
        assert await sidebar_btn.get_attribute('title') == 'Toggle sidebar'

        assert await send_btn.get_attribute('aria-label') == 'Send message'
        assert await send_btn.get_attribute('title') == 'Send message'

        assert await message_input.get_attribute('aria-label') == 'Message'

        # Check an SVG to make sure aria-hidden is true
        send_svg = page.locator('#send-btn svg')
        assert await send_svg.get_attribute('aria-hidden') == 'true'

        print("All accessibility tests passed!")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(run())
