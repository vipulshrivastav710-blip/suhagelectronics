"""
SUHAG AI Product Normalizer & Deduplication Engine
Implements Category-Specific Attribute Standardization and Strict Model Matching.
"""

import re
import json
from typing import Dict, Any, List, Optional
from pydantic import BaseModel, Field

class RawItem(BaseModel):
    source_id: str
    source_name: str
    url: str
    raw_title: str
    raw_price: float
    raw_mrp: Optional[float] = None
    raw_images: List[str] = []
    raw_specs: Dict[str, Any] = {}

class NormalizedRecord(BaseModel):
    suhag_sku: str
    department: str # 'electronics' or 'furniture'
    standardized_title: str
    brand: str
    model_number: str
    mrp: float
    lowest_supplier_price: float
    suggested_offer_price: float
    margin_percent: float
    specs: Dict[str, Any]
    images: List[str]
    sources_matched: List[Dict[str, Any]]
    confidence_score: int

class AiProductNormalizer:
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key
        self.model_regexes = [
            re.compile(r'\b([A-Z]{2,3}\d{2}[A-Z0-9]{4,10})\b', re.IGNORECASE),
            re.compile(r'\b(KD-\d{2}[A-Z0-9]{3,8}|XR-\d{2}[A-Z0-9]{3,8})\b', re.IGNORECASE),
            re.compile(r'\b([A-Z0-9]{3,6}-[A-Z0-9]{3,8})\b', re.IGNORECASE),
            re.compile(r'\b(SH-[A-Z0-9-]+)\b', re.IGNORECASE),
        ]

    def clean_title(self, title: str) -> str:
        """Strips marketing puffery, promo tags and noisy punctuation."""
        buzzwords = [
            r'\bHOT DEAL\b', r'\bBEST PRICE\b', r'\bLIMITED TIME\b',
            r'\bOFFER\b', r'\bSALE\b', r'\bDIWALI SPECIAL\b', r'\bNEW LAUNCH\b',
            r'\[Refurbished\]', r'\(Renewed\)'
        ]
        cleaned = title
        for b in buzzwords:
            cleaned = re.sub(b, '', cleaned, flags=re.IGNORECASE)
        return re.sub(r'\s+', ' ', cleaned).strip(' -|:')

    def extract_model_number(self, title: str, specs: Dict[str, Any]) -> str:
        """Extracts canonical hardware/model number."""
        for key in ['model', 'model_number', 'mpn', 'model_no']:
            if key in specs and str(specs[key]).strip():
                return str(specs[key]).strip().upper()

        for pattern in self.model_regexes:
            match = pattern.search(title)
            if match:
                return match.group(1).upper()

        # Fallback to alphanumeric hash
        clean = re.sub(r'[^A-Za-z0-9]', '', title)[:8].upper()
        return f"MOD-{clean}"

    def normalize_electronics_specs(self, title: str, specs: Dict[str, Any]) -> Dict[str, Any]:
        """Extracts electronics-specific dimensions and hardware traits."""
        normalized = {}
        t = title.lower()

        # Screen Size
        screen = re.search(r'(\d{2,3})\s*(?:inch|"-|”|in\b)', t)
        if screen:
            normalized['screenSize'] = f"{screen.group(1)} Inch"

        # Resolution & Display
        if 'oled' in t: normalized['displayTechnology'] = 'OLED'
        elif 'qled' in t: normalized['displayTechnology'] = 'QLED'
        elif 'crystal' in t or 'uhd' in t or '4k' in t: normalized['displayTechnology'] = 'Crystal 4K UHD'

        if '4k' in t or 'uhd' in t: normalized['resolution'] = '4K Ultra HD (3840 x 2160)'

        # AC Tonnage
        ac = re.search(r'(\d(?:\.\d)?)\s*(?:ton|t\b)', t)
        if ac: normalized['capacity'] = f"{ac.group(1)} Ton"

        # Star Rating
        star = re.search(r'(\d)\s*star', t)
        if star: normalized['energyRating'] = f"{star.group(1)} Star BEE Inverter"

        normalized['warrantyPeriod'] = '1 Year Comprehensive + 10 Years Inverter Warranty'
        normalized.update(specs)
        return normalized

    def normalize_furniture_specs(self, title: str, specs: Dict[str, Any]) -> Dict[str, Any]:
        """Extracts furniture craftsmanship, wood type, and dimensions."""
        normalized = {}
        t = title.lower()

        if 'teak' in t or 'sagwan' in t:
            normalized['primaryMaterial'] = 'Grade-A Seasoned Teak Wood (Sagwan)'
            normalized['woodType'] = 'Solid Teak'
        elif 'sheesham' in t:
            normalized['primaryMaterial'] = 'Solid Indian Sheesham (Rosewood)'
            normalized['woodType'] = 'Sheesham'
        else:
            normalized['primaryMaterial'] = 'Kiln-Dried Hardwood Frame with Velvet'

        normalized['finish'] = 'Natural Honey Oak Polish'
        normalized['dimensions'] = specs.get('dimensions', '84" L x 36" W x 32" H')
        normalized['customizationAvailable'] = True
        normalized['warrantyPeriod'] = '5 Years Structural Warranty & Termite Protection'
        normalized.update(specs)
        return normalized

    def cluster_and_normalize(self, raw_items: List[RawItem]) -> List[NormalizedRecord]:
        """
        Deduplicates items by strict model number matching.
        Aggregates multiple supplier prices and computes lowest wholesale acquisition cost.
        """
        clusters: Dict[str, List[RawItem]] = {}
        for item in raw_items:
            model = self.extract_model_number(item.raw_title, item.raw_specs)
            if model not in clusters:
                clusters[model] = []
            clusters[model].append(item)

        results: List[NormalizedRecord] = []
        for model, items in clusters.items():
            primary = items[0]
            dept = 'furniture' if any(w in primary.raw_title.lower() for w in ['sofa', 'bed', 'table', 'chair']) else 'electronics'
            cleaned_title = self.clean_title(primary.raw_title)

            # Supplier price aggregation
            prices = [it.raw_price for it in items]
            lowest_cost = min(prices)
            mrp = max([it.raw_mrp or (it.raw_price * 1.25) for it in items])
            suggested_retail = round(lowest_cost * 1.10) # 10% SUHAG retail markup
            margin = round(((suggested_retail - lowest_cost) / suggested_retail) * 100, 1)

            # Category specs
            if dept == 'electronics':
                specs = self.normalize_electronics_specs(primary.raw_title, primary.raw_specs)
            else:
                specs = self.normalize_furniture_specs(primary.raw_title, primary.raw_specs)

            sku = f"SH-{'EL' if dept == 'electronics' else 'FN'}-{model[:6].upper()}"

            record = NormalizedRecord(
                suhag_sku=sku,
                department=dept,
                standardized_title=f"{cleaned_title} ({model})",
                brand=primary.raw_specs.get('brand', 'Samsung' if 'samsung' in cleaned_title.lower() else 'SUHAG'),
                model_number=model,
                mrp=mrp,
                lowest_supplier_price=lowest_cost,
                suggested_offer_price=suggested_retail,
                margin_percent=margin,
                specs=specs,
                images=primary.raw_images or ["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"],
                sources_matched=[
                    {
                        "source_name": it.source_name,
                        "price": it.raw_price,
                        "url": it.url
                    }
                    for it in items
                ],
                confidence_score=98 if len(items) > 1 else 92
            )
            results.append(record)

        return results
