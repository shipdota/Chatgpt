import asyncio
from playwright.async_api import async_playwright, expect

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto("file:///app/index.html")

        # Verify New Chat button
        new_chat_btn = page.locator('.new-chat-btn')
        await expect(new_chat_btn).to_have_attribute("aria-label", "New chat")

        # Verify Sidebar Toggle
        sidebar_toggle = page.locator('#sidebar-toggle')
        await expect(sidebar_toggle).to_have_attribute("aria-label", "Toggle sidebar")

        # Verify Chat Messages Container
        chat_messages = page.locator('#chat-messages')
        await expect(chat_messages).to_have_attribute("aria-live", "polite")

        # Verify Textarea
        message_input = page.locator('#message-input')
        await expect(message_input).to_have_attribute("aria-label", "Message input")

        # Verify Send Button
        send_btn = page.locator('#send-btn')
        await expect(send_btn).to_have_attribute("aria-label", "Send message")

        await browser.close()
        print("Frontend verification passed.")

asyncio.run(run())
