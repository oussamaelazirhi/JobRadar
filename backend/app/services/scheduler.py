from apscheduler.schedulers.background import BackgroundScheduler

from app.services.scraper import scrape_all_jobs


scheduler = BackgroundScheduler()


def start_scheduler():

    # 🔥 toutes les 60 minutes
    scheduler.add_job(
        scrape_all_jobs,
        "interval",
        minutes=2,
        id="job_scraper",
        replace_existing=True
    )

    scheduler.start()

    print("🟢 Scraper Scheduler started (every 2 min)")