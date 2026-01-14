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
        print("--- מתחיל בדיקה 2: עריכת פריט (Manager Edit) ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        # ==========================================
        # חלק 1: הרשמה (ניווט טבעי בלי URL ישיר)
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
            f"Edit Tester {rand_id}")
        driver.find_element(By.NAME, "phone").send_keys("0501234567")

        email_field = driver.find_element(By.NAME, "email")
        email_val = f"edit{rand_id}@mail.com"
        email_field.send_keys(email_val)
        email_field.send_keys(Keys.TAB)

        driver.find_element(By.NAME, "password").send_keys("123456")
        driver.find_element(By.NAME, "charityId").send_keys(f"G{rand_id}")

        time.sleep(1)
        submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", submit_btn)

        print("4. משלים פרטי גמ״ח...")
        try:
            WebDriverWait(driver, 20).until(
                EC.visibility_of_element_located((By.XPATH, "//*[contains(text(), 'לא ברשימה')]")))
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(2)

            WebDriverWait(driver, 10).until(
                EC.visibility_of_element_located((By.XPATH, "//input[contains(@placeholder, 'שם הגמ')]"))).send_keys(
                f"גמח עריכה {rand_id}")
            driver.find_element(By.XPATH, "//input[contains(@placeholder, 'טלפון הגמ')]").send_keys("039999999")

            charity_email = driver.find_element(By.XPATH, "//input[contains(@placeholder, 'אימייל הגמ')]")
            charity_email.send_keys(f"g{rand_id}@mail.com")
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
        # חלק 1.5: התחברות (חזרה לשיטה שעובדת)
        # ==========================================
        print("5. מתחבר למערכת...")
        try:
            # ננסה לראות אם האתר העביר אותנו לבד ללוגין (שדה אימייל קיים)
            email_login = WebDriverWait(driver, 5).until(EC.element_to_be_clickable((By.NAME, "email")))
        except:
            # אם לא הועברנו, נחזור לדף הבית ונלחץ שוב על "אני מנהל" (בלי לנווט ל-URL ישיר)
            print("⚠️ לא הועברתי ללוגין, מנווט דרך דף הבית...")
            driver.get(BASE_URL)
            WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני מנהל')]"))
            ).click()
            email_login = WebDriverWait(driver, 10).until(EC.element_to_be_clickable((By.NAME, "email")))

        # ביצוע הלוגין
        email_login.click()
        email_login.send_keys(f"edit{rand_id}@mail.com")

        pass_field = driver.find_element(By.NAME, "password")
        pass_field.send_keys("123456")

        login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", login_btn)

        # ==========================================
        # חלק 2: הוספת פריט מקורי
        # ==========================================
        print("6. מוסיף פריט מקורי...")
        add_btn = WebDriverWait(driver, 25).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'הוסף פריט')]")))
        add_btn.click()

        time.sleep(2)
        original_title = f"פריט מקורי {rand_id}"

        # מילוי שם הפריט (תוך התחמקות משורת החיפוש גם כאן)
        try:
            name_input = WebDriverWait(driver, 10).until(
                EC.visibility_of_element_located(
                    (By.XPATH, "//input[contains(@class, 'input-field') and not(contains(@placeholder, 'חפש'))]"))
            )
            name_input.click()
            name_input.send_keys(original_title)
        except:
            # fallback לחיפוש בתוך המודאל
            name_input = driver.find_element(By.XPATH, "//h2/..//input")
            name_input.send_keys(original_title)

        Select(driver.find_elements(By.CSS_SELECTOR, "select.input-field")[0]).select_by_index(1)
        driver.find_element(By.XPATH, "//button[contains(text(), 'שמור')]").click()

        WebDriverWait(driver, 10).until(
            EC.invisibility_of_element_located((By.XPATH, "//h2[contains(text(), 'הוספת פריט')]")))
        time.sleep(3)

        # ==========================================
        # חלק 3: ביצוע העריכה (התיקון הקריטי)
        # ==========================================
        print("7. מתחיל עריכה...")

        try:
            edit_btn = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable(
                    (By.XPATH, f"//h3[contains(text(), '{original_title}')]/..//button[contains(text(), 'ערוך')]"))
            )
            driver.execute_script("arguments[0].scrollIntoView(true);", edit_btn)
            time.sleep(1)
            edit_btn.click()
            print("   -> לחצתי על 'ערוך' של הפריט הנכון.")
        except:
            print("⚠️ לוחץ על 'ערוך' כללי...")
            first_edit = WebDriverWait(driver, 10).until(
                EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'ערוך')]")))
            first_edit.click()

        time.sleep(2)

        print("8. משנה את השם...")

        # 👇 כאן התיקון הקריטי: מוודא שאנחנו לא כותבים בשורת החיפוש 👇
        # אנחנו מחפשים input שיש לו קלאס input-field, והוא *לא* מכיל את המילה 'חפש' ב-placeholder
        edit_input = WebDriverWait(driver, 10).until(
            EC.visibility_of_element_located(
                (By.XPATH, "//input[contains(@class, 'input-field') and not(contains(@placeholder, 'חפש'))]"))
        )

        edit_input.click()
        edit_input.clear()
        time.sleep(0.5)

        new_title = f"פריט ערוך {rand_id}"
        edit_input.send_keys(new_title)

        # שמירה
        save_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'שמור')]")
        driver.execute_script("arguments[0].click();", save_btn)

        # ==========================================
        # חלק 4: וידוא
        # ==========================================
        print("9. מוודא שהשינוי נשמר...")

        # מחכים שהמודאל ייעלם
        WebDriverWait(driver, 10).until(
            EC.invisibility_of_element_located((By.XPATH, "//h2[contains(text(), 'עריכת')]"))
        )

        time.sleep(3)  # רענון

        page_source = driver.find_element(By.TAG_NAME, "body").text

        if new_title in page_source:
            print(f"✅ הצלחה! הפריט עודכן לשם: '{new_title}'")
        else:
            print(f"❌ כישלון. לא מוצא את '{new_title}' בדף.")
            if original_title in page_source:
                print("   -> באג: השם הישן עדיין מופיע (העריכה לא נשמרה).")
            driver.save_screenshot("edit_fail.png")

    except Exception as e:
        print(f"❌ שגיאה בבדיקה: {e}")
    finally:
        print("סוגר דפדפן...")
        driver.quit()


if __name__ == "__main__":
    run_test()