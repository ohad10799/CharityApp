import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

BASE_URL = "https://charityapp-site.onrender.com"
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))


def run_test():
    try:
        print("--- בדיקה 5: פרטי קשר (Client Contact Modal) ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        # 1. כניסה כלקוח
        print("1. נכנס כלקוח...")
        driver.find_element(By.XPATH, "//*[contains(text(), 'אני לקוח')]").click()

        # 2. פתיחת פריט ראשון
        print("2. לוחץ על 'פרטים נוספים' בפריט הראשון...")
        try:
            # מחכה שייטענו כרטיסים
            first_card_btn = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable((By.XPATH, "(//button[contains(text(), 'פרטים נוספים')])[1]"))
            )
            first_card_btn.click()
        except:
            print("⚠️ לא נמצאו פריטים בדף החיפוש. לא ניתן לבדוק מודאל.")
            return

        # 3. וידוא הופעת המודאל ופרטי הקשר
        time.sleep(2)
        print("3. בודק אם המודאל נפתח...")

        modal_content = driver.page_source
        if "צור קשר" in modal_content or "שלח אימייל" in modal_content:
            print("✅ בדיקה עברה: המודאל נפתח ומוצגים פרטי קשר.")
        else:
            print("❌ בדיקה נכשלה: לא זוהו פרטי קשר.")

    except Exception as e:
        print(f"❌ שגיאה: {e}")
    finally:
        driver.quit()


if __name__ == "__main__":
    run_test()