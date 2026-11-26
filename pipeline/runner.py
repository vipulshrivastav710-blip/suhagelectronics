"""
SUHAG Product Intelligence CLI Runner
Runs spiders, executes normalization, and synchronizes with the local Next.js PIM endpoint.
"""

import argparse
import json
import logging
import requests
from normalizer.ai_normalizer import AiProductNormalizer, RawItem

logging.basicConfig(level=logging.INFO, format='%(asctime)s [%(levelname)s] %(message)s')

SUHAG_LOCAL_API = "http://localhost:3001/api/intelligence"

SAMPLE_FIXTURES = [
    RawItem(
        source_id="src-samsung-dist",
        source_name="Samsung India Authorized B2B Feed",
        url="https://b2b.samsung.com/in/product/ua55aue60akxxl",
        raw_title="Samsung 55 Inch 4K Smart TV",
        raw_price=45990.0,
        raw_mrp=54900.0,
        raw_images=["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"],
        raw_specs={"modelNumber": "UA55AUE60AKLXL", "screenSize": "55 Inch", "brand": "Samsung"}
    ),
    RawItem(
        source_id="src-redington-dist",
        source_name="Redington India Wholesale Portal",
        url="https://partner.redingtongroup.com/catalog/UA55AUE60AKLXL",
        raw_title="Samsung UHD 55\" Television",
        raw_price=43800.0, # Lowest Wholesale
        raw_mrp=54900.0,
        raw_images=["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"],
        raw_specs={"model_no": "UA55AUE60AKLXL", "brand": "Samsung"}
    ),
    RawItem(
        source_id="src-ingram-dist",
        source_name="Ingram Micro Consumer Electronics",
        url="https://api.ingrammicro.com/v1/sku/UA55AUE60AKLXL",
        raw_title="Samsung 55-inch Crystal UHD",
        raw_price=44200.0,
        raw_mrp=54900.0,
        raw_images=["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"],
        raw_specs={"mpn": "UA55AUE60AKLXL", "brand": "Samsung"}
    ),
]

def main():
    parser = argparse.ArgumentParser(description="SUHAG Product Intelligence Pipeline")
    parser.add_argument("--sync-api", action="store_true", help="Post normalized records to localhost:3001")
    args = parser.parse_args()

    logging.info("Starting SUHAG Normalization Engine...")
    normalizer = AiProductNormalizer()
    normalized_records = normalizer.cluster_and_normalize(SAMPLE_FIXTURES)

    logging.info(f"Clustered {len(SAMPLE_FIXTURES)} raw supplier items into {len(normalized_records)} master record(s).")
    for rec in normalized_records:
        logging.info(f"Master Record: {rec.standardized_title}")
        logging.info(f"  SKU: {rec.suhag_sku}")
        logging.info(f"  Lowest Supplier Price: ₹{rec.lowest_supplier_price:,.2f}")
        logging.info(f"  Suggested SUHAG Retail: ₹{rec.suggested_offer_price:,.2f} ({rec.margin_percent}% margin)")
        logging.info(f"  Matched Sources: {len(rec.sources_matched)}")

    if args.sync_api:
        logging.info(f"Syncing with local SUHAG Next.js Storefront ({SUHAG_LOCAL_API})...")
        try:
            resp = requests.post(
                SUHAG_LOCAL_API,
                json={"action": "trigger_scrape", "payload": {"sourceId": "src-samsung-dist"}},
                timeout=10
            )
            if resp.status_code == 200:
                logging.info("Successfully updated SUHAG local storefront PIM state!")
            else:
                logging.warning(f"API returned status {resp.status_code}: {resp.text}")
        except Exception as e:
            logging.error(f"Could not connect to {SUHAG_LOCAL_API}: {e}")

if __name__ == "__main__":
    main()
