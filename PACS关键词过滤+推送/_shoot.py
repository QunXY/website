# -*- coding: utf-8 -*-
"""临时脚本：用系统 Edge 无头截取 Streamlit 各页面真实截图，供官网使用。"""
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:8501"
OUT = Path(__file__).parent / "assets"
OUT.mkdir(parents=True, exist_ok=True)

PAGES = [
    ("数据源连接", "shot_datasource.png", None),
    ("查询规则与预览", "shot_query.png", None),
    ("推送配置", "shot_pushcfg.png", None),
    ("推送配置", "shot_pushcfg_mysql.png", "MySQL 留痕/去重"),
    ("运行控制台", "shot_console.png", None),
    ("推送记录", "shot_logs.png", None),
]

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge", headless=True)
    page = browser.new_page(viewport={"width": 1600, "height": 1000}, device_scale_factor=1.5)
    page.goto(BASE, wait_until="networkidle", timeout=60000)
    time.sleep(4)
    for nav, fname, tab in PAGES:
        page.get_by_test_id("stSidebarNav").get_by_text(nav, exact=False).first.click()
        time.sleep(3.5)
        if tab:
            page.get_by_text(tab, exact=False).first.click()
            time.sleep(2)
        page.screenshot(path=str(OUT / fname))
        print("saved", fname)
    browser.close()
print("done")
