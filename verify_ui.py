import asyncio
import os
from playwright.async_api import async_playwright

async def run():
    os.makedirs("/home/jules/verification/screenshots/", exist_ok=True)
    os.makedirs("/home/jules/verification/videos/", exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(record_video_dir="/home/jules/verification/videos/")
        page = await context.new_page()
        await page.goto("file:///app/index.html")

        # Verify elements
        await page.wait_for_selector("#chat-messages[aria-live='polite']", state="attached")
        await page.wait_for_selector("#sidebar-toggle[aria-label='Toggle sidebar']", state="attached")
        await page.wait_for_selector("#message-input[aria-label='Message input']", state="attached")
        await page.wait_for_selector("#send-btn[aria-label='Send message']", state="attached")

        await page.screenshot(path="/home/jules/verification/screenshots/verification.png")

        await browser.close()

asyncio.run(run())
