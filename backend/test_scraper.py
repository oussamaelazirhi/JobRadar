from app.services.scraper import scrape_all_jobs

if __name__ == "__main__":
    result = scrape_all_jobs()
    print(result)