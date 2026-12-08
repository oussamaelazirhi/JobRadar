from apscheduler.schedulers.background import BackgroundScheduler

from app.services.scraper import scrape_all_jobs

scheduler = BackgroundScheduler()


def start_scheduler():

    scheduler.add_job(

        scrape_all_jobs,

        trigger="interval",

        minutes=30,

        id="job_scraper",

        replace_existing=True

    )

    scheduler.start()

    print("✅ Automatic Job Scraper Started (30 min)")