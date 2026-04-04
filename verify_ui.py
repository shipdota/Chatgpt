import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto("file:///app/index.html")

        # Verify attributes
        toggle = page.locator("#sidebar-toggle")
        assert await toggle.get_attribute("aria-label") == "Toggle sidebar"

        send = page.locator("#send-btn")
        assert await send.get_attribute("aria-label") == "Send message"

        msg_input = page.locator("#message-input")
        assert await msg_input.get_attribute("aria-label") == "Message input"

        chat_msgs = page.locator("#chat-messages")
        assert await chat_msgs.get_attribute("aria-live") == "polite"

        import os
        os.makedirs("/home/jules/verification/screenshots", exist_ok=True)
        await page.screenshot(path="/home/jules/verification/screenshots/a11y_improvements.png")
        print("Verification passed and screenshot saved.")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
