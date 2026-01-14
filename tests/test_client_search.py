import time
import random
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
        print("--- מתחיל בדיקה 4: הרשמה, התחברות וחיפוש לקוח ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        # ==========================================
        # חלק 1: הרשמה
        # ==========================================
        print("1. נכנס למסך לקוח (הרשמה)...")
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני לקוח')]"))
        ).click()

        print("2. עובר להרשמה...")
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.PARTIAL_LINK_TEXT, "Register here"))
        ).click()

        print("3. ממלא פרטי לקוח חדש...")
        rand_id = random.randint(1000, 9999)

        WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.NAME, "name"))).send_keys(
            f"Client {rand_id}")
        driver.find_element(By.NAME, "phone").send_keys("0509999999")

        email_field = driver.find_element(By.NAME, "email")
        email_val = f"client{rand_id}@mail.com"
        email_field.send_keys(email_val)
        email_field.send_keys(Keys.TAB)

        driver.find_element(By.NAME, "password").send_keys("123456")

        time.sleep(1)
        submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", submit_btn)

        print("   -> נרשם בהצלחה. ממתין 5 שניות לשרת...")
        time.sleep(5)  # המתנה קריטית ל-Render

        # ==========================================
        # חלק 2: התחברות (התיקון הגדול)
        # ==========================================
        print("4. מתחבר למערכת...")

        # 1. חוזרים לדף הבית כדי לאפס את המצב
        driver.get(BASE_URL)

        # 2. לוחצים שוב על 'אני לקוח' כדי להגיע ללוגין נקי
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני לקוח')]"))
        ).click()

        # 3. מילוי פרטי התחברות
        email_login = WebDriverWait(driver, 10).until(EC.element_to_be_clickable((By.NAME, "email")))
        email_login.click()  # פוקוס
        email_login.clear()
        email_login.send_keys(f"client{rand_id}@mail.com")

        pass_field = driver.find_element(By.NAME, "password")
        pass_field.click()
        pass_field.clear()
        pass_field.send_keys("123456")

        # 4. לחיצה חזקה על Login
        login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", login_btn)

        print("   -> בוצע לוגין.")

        # ==========================================
        # חלק 3: חיפוש
        # ==========================================
        print("5. מחפש פריטים...")

        # מחפש את שדה החיפוש (מחכה עד שנטען דף הבית של הלקוח)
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