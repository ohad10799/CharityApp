import time
import random
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

# הכתובת של Render
BASE_URL = "https://charityapp-site.onrender.com"
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))


def run_test():
    try:
        print("--- מתחיל בדיקה 3: מחיקת פריט (Manager Delete) ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        # ==========================================
        # חלק 1: הרשמה (דרך הכפתורים בלבד)
        # ==========================================
        print("1. מנווט מהדף הראשי לכניסת מנהל...")
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני מנהל')]"))
        ).click()

        print("2. עובר להרשמה...")
        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.PARTIAL_LINK_TEXT, "Register here"))
        ).click()

        print("3. ממלא טופס הרשמה...")
        rand_id = random.randint(1000, 9999)
        WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.NAME, "name"))).send_keys(
            f"Del Tester {rand_id}")
        driver.find_element(By.NAME, "phone").send_keys("0501234567")

        email_field = driver.find_element(By.NAME, "email")
        email_val = f"del{rand_id}@mail.com"
        email_field.send_keys(email_val)
        email_field.send_keys(Keys.TAB)

        driver.find_element(By.NAME, "password").send_keys("123456")
        driver.find_element(By.NAME, "charityId").send_keys(f"G{rand_id}")

        time.sleep(1)
        submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", submit_btn)

        # השלמת הרשמה
        try:
            WebDriverWait(driver, 20).until(
                EC.visibility_of_element_located((By.XPATH, "//*[contains(text(), 'לא ברשימה')]")))
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(2)

            WebDriverWait(driver, 10).until(
                EC.visibility_of_element_located((By.XPATH, "//input[contains(@placeholder, 'שם הגמ')]"))).send_keys(
                f"גמח מחיקה {rand_id}")
            driver.find_element(By.XPATH, "//input[contains(@placeholder, 'טלפון הגמ')]").send_keys("039999999")

            charity_email = driver.find_element(By.XPATH, "//input[contains(@placeholder, 'אימייל הגמ')]")
            charity_email.send_keys(f"d{rand_id}@mail.com")
            charity_email.send_keys(Keys.TAB)

            time.sleep(1)
            final_submit = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
            driver.execute_script("arguments[0].click();", final_submit)

            print("   -> ממתין 5 שניות לעיבוד בשרת...")
            time.sleep(5)
        except Exception as e:
            print(f"❌ שגיאה בהרשמה: {e}")
            raise e

        # ==========================================
        # חלק 2: התחברות (חזרה לדף הבית ושימוש בכפתורים)
        # ==========================================
        print("4. מתחבר למערכת...")
        driver.get(BASE_URL)

        WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני מנהל')]"))
        ).click()

        email_login = WebDriverWait(driver, 10).until(EC.element_to_be_clickable((By.NAME, "email")))
        email_login.click()
        email_login.send_keys(f"del{rand_id}@mail.com")

        driver.find_element(By.NAME, "password").send_keys("123456")

        login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", login_btn)

        # ==========================================
        # חלק 3: הוספת פריט למחיקה
        # ==========================================
        print("5. מוסיף פריט ייעודי למחיקה...")
        add_btn = WebDriverWait(driver, 25).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'הוסף פריט')]")))
        add_btn.click()

        time.sleep(2)
        item_to_delete = f"למחיקה {rand_id}"

        # מילוי שם הפריט
        try:
            name_input = WebDriverWait(driver, 10).until(
                EC.visibility_of_element_located(
                    (By.XPATH, "//input[contains(@class, 'input-field') and not(contains(@placeholder, 'חפש'))]"))
            )
            name_input.click()
            name_input.send_keys(item_to_delete)
        except:
            name_input = driver.find_element(By.XPATH, "//h2/..//input")
            name_input.send_keys(item_to_delete)

        Select(driver.find_elements(By.CSS_SELECTOR, "select.input-field")[0]).select_by_index(1)
        driver.find_element(By.XPATH, "//button[contains(text(), 'שמור')]").click()

        WebDriverWait(driver, 10).until(
            EC.invisibility_of_element_located((By.XPATH, "//h2[contains(text(), 'הוספת פריט')]")))
        time.sleep(3)

        # ==========================================
        # חלק 4: ביצוע המחיקה (התיקון: לחיצה על הכפתור הראשון שנמצא)
        # ==========================================
        print("6. מוחק את הפריט...")

        try:
            # מכיוון שזה משתמש חדש עם פריט אחד בלבד, אנחנו מחפשים פשוט כפתור עם טקסט "מחק"
            print("   -> מחפש כפתור 'מחק'...")

            delete_btn = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'מחק')]"))
            )

            # גלילה לכפתור ליתר ביטחון
            driver.execute_script("arguments[0].scrollIntoView(true);", delete_btn)
            time.sleep(1)

            # לחיצה
            delete_btn.click()
            print("   -> נלחץ כפתור 'מחק'.")

            # אישור בחלונית קופצת (Alert)
            try:
                WebDriverWait(driver, 3).until(EC.alert_is_present())
                driver.switch_to.alert.accept()
                print("   -> אושר בחלונית הקופצת (System Alert).")
            except:
                print("   -> לא הופיעה חלונית System Alert (ייתכן שהמחיקה מיידית).")

        except Exception as e:
            print(f"⚠️ שגיאה במציאת כפתור המחיקה: {e}")
            driver.save_screenshot("delete_btn_error.png")
            raise e

        # ==========================================
        # חלק 5: וידוא
        # ==========================================
        print("7. מוודא שהפריט נעלם...")
        time.sleep(4)

        page_source = driver.find_element(By.TAG_NAME, "body").text

        if item_to_delete not in page_source:
            print(f"✅ הצלחה! הפריט '{item_to_delete}' נמחק ולא מופיע ברשימה.")
        else:
            print(f"❌ כישלון. הפריט '{item_to_delete}' עדיין מופיע בדף.")
            driver.save_screenshot("delete_failed.png")

    except Exception as e:
        print(f"❌ שגיאה בבדיקה: {e}")
    finally:
        print("סוגר דפדפן...")
        driver.quit()


if __name__ == "__main__":
    run_test()