import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto("file:///app/index.html")

        # Verify Sidebar Toggle Button
        sidebar_toggle = page.locator("#sidebar-toggle")
        aria_label = await sidebar_toggle.get_attribute("aria-label")
        aria_expanded = await sidebar_toggle.get_attribute("aria-expanded")
        aria_controls = await sidebar_toggle.get_attribute("aria-controls")

        print(f"Sidebar Toggle aria-label: {aria_label}")
        print(f"Sidebar Toggle aria-expanded: {aria_expanded}")
        print(f"Sidebar Toggle aria-controls: {aria_controls}")

        # Verify Message Input
        message_input = page.locator("#message-input")
        input_aria_label = await message_input.get_attribute("aria-label")
        print(f"Message Input aria-label: {input_aria_label}")

        # Verify Send Button default state
        send_btn = page.locator("#send-btn")
        send_aria_label = await send_btn.get_attribute("aria-label")
        is_disabled_initial = await send_btn.is_disabled()
        print(f"Send Button aria-label: {send_aria_label}")
        print(f"Send Button is_disabled initially: {is_disabled_initial}")

        # Type in input to enable the send button
        await message_input.fill("Hello World")
        is_disabled_after_input = await send_btn.is_disabled()
        print(f"Send Button is_disabled after typing: {is_disabled_after_input}")

        await send_btn.click()
        is_disabled_after_send = await send_btn.is_disabled()
        print(f"Send Button is_disabled after sending: {is_disabled_after_send}")

        await page.screenshot(path="verified_screenshot.png")
        await browser.close()

asyncio.run(run())
