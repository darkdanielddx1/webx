import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should load home page and show hero animation', async ({ page }) => {
    await page.goto('/')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    
    // Check if hero canvas is visible
    const heroCanvas = page.locator('.hero-canvas')
    await expect(heroCanvas).toBeVisible()
    
    // Wait for intro animation to complete (6 seconds + buffer)
    await page.waitForTimeout(7000)
    
    // Check if content is now visible
    const contentOverlay = page.locator('.content-overlay')
    await expect(contentOverlay).toBeVisible()
    
    // Check if navigation is visible
    const navBar = page.locator('nav')
    await expect(navBar).toBeVisible()
    
    // Check if hero static content is visible
    const heroStatic = page.locator('section').first()
    await expect(heroStatic).toBeVisible()
  })

  test('should navigate to blog page', async ({ page }) => {
    await page.goto('/')
    
    // Wait for intro to complete
    await page.waitForTimeout(7000)
    
    // Click blog link in navigation
    const blogLink = page.locator('nav a').filter({ hasText: 'Blog' })
    await blogLink.click()
    
    // Check if we're on blog page
    await expect(page).toHaveURL('/blog')
    
    // Check if blog content is visible
    const blogSection = page.locator('section')
    await expect(blogSection).toBeVisible()
  })

  test('should show performance toggle', async ({ page }) => {
    await page.goto('/')
    
    // Check if performance toggle is visible
    const performanceToggle = page.locator('button[aria-label="Open settings"]')
    await expect(performanceToggle).toBeVisible()
    
    // Click to open settings
    await performanceToggle.click()
    
    // Check if settings panel is visible
    const settingsPanel = page.locator('#settings-panel')
    await expect(settingsPanel).toBeVisible()
    
    // Check if reduced motion toggle is present
    const reducedMotionToggle = page.locator('button').filter({ hasText: 'Reduce Motion' })
    await expect(reducedMotionToggle).toBeVisible()
  })

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    
    await page.goto('/')
    
    // Wait for intro to complete
    await page.waitForTimeout(7000)
    
    // Check if mobile navigation is visible
    const mobileNav = page.locator('nav.md\\:hidden')
    await expect(mobileNav).toBeVisible()
    
    // Check if social links are hidden on mobile
    const socialLinks = page.locator('.social-links')
    await expect(socialLinks).toHaveClass(/hidden/)
  })
})
