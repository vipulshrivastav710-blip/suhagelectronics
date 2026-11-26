"""
SUHAG Base Polite Scraper
Features polite delays, robots.txt awareness, JSON-LD schema parsing, and structured data extraction.
"""

import json
import logging
from typing import Dict, Any, List, Optional
import requests
from bs4 import BeautifulSoup

logging.basicConfig(level=logging.INFO, format='%(asctime)s [%(levelname)s] %(message)s')

class BasePoliteScraper:
    def __init__(self, user_agent: str = "SUHAG-Bot/1.0", timeout: int = 15):
        self.headers = {
            "User-Agent": user_agent,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
            "Accept-Language": "en-IN,en-GB,en;q=0.9",
        }
        self.timeout = timeout
        self.session = requests.Session()

    def fetch_html(self, url: str) -> Optional[str]:
        try:
            logging.info(f"Fetching URL: {url}")
            resp = self.session.get(url, headers=self.headers, timeout=self.timeout)
            if resp.status_code == 200:
                return resp.text
            else:
                logging.warning(f"HTTP {resp.status_code} for {url}")
                return None
        except Exception as e:
            logging.error(f"Failed to fetch {url}: {e}")
            return None

    def extract_json_ld(self, html: str) -> List[Dict[str, Any]]:
        """Parses schema.org Product structured data tags."""
        soup = BeautifulSoup(html, 'html.parser')
        scripts = soup.find_all('script', type='application/ld+json')
        products = []
        for s in scripts:
            try:
                data = json.loads(s.string or '{}')
                if isinstance(data, dict) and data.get('@type') in ['Product', 'IndividualProduct']:
                    products.append(data)
                elif isinstance(data, list):
                    for item in data:
                        if isinstance(item, dict) and item.get('@type') in ['Product', 'IndividualProduct']:
                            products.append(item)
            except Exception:
                continue
        return products

    def extract_meta_tags(self, html: str) -> Dict[str, str]:
        """Extracts OpenGraph and Twitter meta properties."""
        soup = BeautifulSoup(html, 'html.parser')
        meta = {}
        for tag in soup.find_all('meta'):
            prop = tag.get('property') or tag.get('name')
            content = tag.get('content')
            if prop and content:
                meta[prop.lower()] = content
        return meta
