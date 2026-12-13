import asyncio, os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        await pg.route("**/*", lambda r: r.abort() if "googletagmanager" in r.request.url or "google-analytics" in r.request.url else r.continue_())
        await pg.goto("file://"+os.path.abspath("index.html"))
        await pg.evaluate("document.addEventListener('click',e=>e.preventDefault())")
        await pg.evaluate("[...document.querySelectorAll('a[href*=\"play.google.com\"]')][0].click()")
        dl=await pg.evaluate("JSON.stringify(dataLayer.map(x=>Array.from(x)).filter(x=>x[0]==='event'))")
        print(dl)
        assert dl.count("store_click")==1 and "google_play" in dl
        print("TEST OK")
        await b.close()
asyncio.run(main())
