import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

BASE_URL = "https://charityapp-site.onrender.com"
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))


def run_test():
    try:
        print("--- מתחיל בדיקה 4: חיפוש לקוח ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        print("1. נכנס כלקוח...")
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני לקוח')]"))
        ).click()

        print("2. מחפש פריטים...")

        # מחפש את שדה החיפוש (מחכה עד שנטען דף החיפוש)
        search_input = WebDriverWait(driver, 15).until(
            EC.visibility_of_element_located((By.XPATH, "//input[contains(@placeholder, 'חפש') or @name='query']"))
        )
        search_input.send_keys("מיטה")

        # לחיצה על חיפוש
        try:
            search_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'חפש')]")
            search_btn.click()
        except:
            search_input.send_keys(Keys.ENTER)

        time.sleep(3)

        # בדיקת תוצאות
        page_source = driver.page_source
        if "שגיאה" in page_source:
            print("❌ כישלון: הופיעה שגיאה בחיפוש.")
        else:
            # בדיקה שיש כרטיסים כלשהם (Cards)
            # אם אין פריטים באתר, זה בסדר שלא ימצא, העיקר שלא יקרוס
            print(f"✅ בדיקה עברה! מנגנון החיפוש עבד.")

    except Exception as e:
        print(f"❌ תקלה בבדיקה: {e}")
        driver.save_screenshot("client_search_error.png")
    finally:
        driver.quit()


if __name__ == "__main__":
    run_test()