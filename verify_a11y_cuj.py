from playwright.sync_api import sync_playwright

def run_cuj(page):
    # This repo is just static files, so we can use file:// protocol.
    # The current directory seems to be /app or similar, we'll try relative to PWD
    import os
    current_dir = os.getcwd()
    page.goto(f"file://{current_dir}/index.html")
    page.wait_for_timeout(500)

    # 1. Type a message
    page.locator("#message-input").fill("Hello, how are you?")
    page.wait_for_timeout(500)

    # 2. Click send
    page.locator("#send-btn").click()
    page.wait_for_timeout(1000) # wait for bot typing...
    page.wait_for_timeout(3000) # wait for bot response (1-3 seconds)

    # 3. Take screenshot of final state
    page.screenshot(path="/home/jules/verification/screenshots/a11y_verification.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
