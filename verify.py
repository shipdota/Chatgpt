import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    os.makedirs("/home/jules/verification/screenshots", exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(f"file:///app/index.html")

        # Verify attributes
        sidebar_toggle = page.locator("#sidebar-toggle")
        await sidebar_toggle.wait_for(state="attached")
        assert await sidebar_toggle.get_attribute("aria-label") == "Toggle sidebar"

        send_btn = page.locator("#send-btn")
        await send_btn.wait_for(state="attached")
        assert await send_btn.get_attribute("aria-label") == "Send message"

        chat_msgs = page.locator("#chat-messages")
        await chat_msgs.wait_for(state="attached")
        assert await chat_msgs.get_attribute("aria-live") == "polite"

        await page.screenshot(path="/home/jules/verification/screenshots/accessible_ui.png")
        await browser.close()
        print("Verification passed!")

asyncio.run(main())
