from app.services.remoteok_api import fetch_remote_jobs
from app.services.remotive_api import fetch_remotive_jobs


def scrape_all_jobs():
    print("🚀 [SCRAPER] Starting full scraping pipeline...")

    try:
        print("🔵 Fetching RemoteOK jobs...")
        remoteok_result = fetch_remote_jobs()

        print("🟢 Fetching Remotive jobs...")
        remotive_result = fetch_remotive_jobs()

        total_inserted = (
            remoteok_result.get("inserted", 0)
            + remotive_result.get("inserted", 0)
        )

        print(f"✅ [SCRAPER] Finished successfully")
        print(f"📊 Total jobs inserted: {total_inserted}")

        return {
            "status": "success",
            "remoteok": remoteok_result,
            "remotive": remotive_result,
            "total_inserted": total_inserted
        }

    except Exception as e:
        print(f"❌ [SCRAPER ERROR] {str(e)}")

        return {
            "status": "error",
            "message": str(e)
        }