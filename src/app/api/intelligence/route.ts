import { NextRequest, NextResponse } from 'next/server';
import { getPimStore } from '@/lib/intelligence/pimStore';
import { getAdminAuthStatus } from '@/lib/adminAuth';

export async function GET(req: NextRequest) {
  try {
    const auth = getAdminAuthStatus(req.headers);
    if (!auth.authorized) {
      return NextResponse.json(
        {
          success: false,
          error: auth.configured
            ? 'Unauthorized'
            : 'Admin authentication is not configured',
        },
        {
          status: auth.configured ? 401 : 503,
          headers: auth.configured
            ? { 'WWW-Authenticate': 'Basic realm="SUHAG Admin", charset="UTF-8"' }
            : undefined,
        }
      );
    }

    const pim = getPimStore();
    const state = pim.getState();
    return NextResponse.json({ success: true, data: state });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch PIM state' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = getAdminAuthStatus(req.headers);
    if (!auth.authorized) {
      return NextResponse.json(
        {
          success: false,
          error: auth.configured
            ? 'Unauthorized'
            : 'Admin authentication is not configured',
        },
        {
          status: auth.configured ? 401 : 503,
          headers: auth.configured
            ? { 'WWW-Authenticate': 'Basic realm="SUHAG Admin", charset="UTF-8"' }
            : undefined,
        }
      );
    }

    const body = await req.json();
    const { action, payload } = body;
    const pim = getPimStore();

    switch (action) {
      case 'trigger_scrape': {
        const job = pim.triggerExtraction(payload?.sourceId);
        return NextResponse.json({
          success: true,
          message: `Scraping & Normalization job triggered successfully for ${job.sourceName}`,
          job,
          state: pim.getState(),
        });
      }

      case 'add_source': {
        const source = pim.addSource(payload);
        return NextResponse.json({
          success: true,
          message: 'Data source added successfully',
          source,
          state: pim.getState(),
        });
      }

      case 'approve_draft': {
        const draft = pim.approveDraft(payload.draftId);
        return NextResponse.json({
          success: true,
          message: 'Product draft approved for catalog inclusion',
          draft,
          state: pim.getState(),
        });
      }

      case 'reject_draft': {
        const draft = pim.rejectDraft(payload.draftId);
        return NextResponse.json({
          success: true,
          message: 'Product draft rejected',
          draft,
          state: pim.getState(),
        });
      }

      case 'publish_draft': {
        const result = pim.publishDraft(payload.draftId);
        if (!result) {
          return NextResponse.json({ success: false, error: 'Draft not found' }, { status: 404 });
        }
        return NextResponse.json({
          success: true,
          message: `Published "${result.product.name}" directly to SUHAG live storefront!`,
          product: result.product,
          state: pim.getState(),
        });
      }

      case 'bulk_publish': {
        const count = pim.bulkPublishApproved();
        return NextResponse.json({
          success: true,
          message: `Successfully published ${count} approved products to SUHAG storefront!`,
          count,
          state: pim.getState(),
        });
      }

      case 'upload_excel_feed': {
        const { feedName, items } = payload;
        const result = pim.ingestRawItemsFromSpreadsheet(feedName, items);
        return NextResponse.json({
          success: true,
          message: `Successfully ingested and AI-normalized ${result.itemsIngested} items from Excel!`,
          result,
          state: pim.getState(),
        });
      }

      default:
        return NextResponse.json({ success: false, error: `Unknown action: ${action}` }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Operation failed' },
      { status: 500 }
    );
  }
}
