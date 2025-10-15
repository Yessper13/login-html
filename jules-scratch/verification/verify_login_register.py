from playwright.sync_api import sync_playwright, expect
import time

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:5173")

    # Wait for the page to load
    time.sleep(2)

    # Print the page content for debugging
    print(page.content())

    # Wait for the login form to be visible and assert
    login_form = page.locator(".formulario__login")
    expect(login_form).to_be_visible()

    # Switch to register form
    register_button = page.locator("#btn__registrarse")
    register_button.click()

    # Wait for the register form to be visible and assert
    register_form = page.locator(".formulario__register")
    expect(register_form).to_be_visible()

    page.screenshot(path="jules-scratch/verification/verification.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)