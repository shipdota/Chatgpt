import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('file:///app/index.html')
        # verify attached state
        await page.wait_for_selector('.new-chat-btn', state='attached')
        await page.wait_for_selector('#sidebar-toggle', state='attached')
        await page.wait_for_selector('#chat-messages', state='attached')
        await page.wait_for_selector('#message-input', state='attached')
        await page.wait_for_selector('#send-btn', state='attached')
        await browser.close()
        print("Verification passed.")

if __name__ == '__main__':
    asyncio.run(main())