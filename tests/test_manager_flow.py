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
        print("--- מתחיל בדיקה: הרשמה והוספת פריט (גרסה סופית) ---")
        driver.get(BASE_URL)
        driver.maximize_window()

        # 1. ניווט מהדף הראשי לכניסת מנהל
        print("1. מנווט מהדף הראשי לכניסת מנהל...")
        manager_btn = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.XPATH, "//*[contains(text(), 'אני מנהל')]"))
        )
        manager_btn.click()

        # 2. מעבר להרשמה
        print("2. עובר לדף הרשמה...")
        register_link = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.PARTIAL_LINK_TEXT, "Register here"))
        )
        register_link.click()

        # 3. מילוי טופס הרשמה - שלב א'
        print("3. ממלא טופס הרשמה (שלב א')...")
        rand_id = random.randint(1000, 9999)

        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.NAME, "name"))
        ).send_keys(f"Test Manager {rand_id}")

        driver.find_element(By.NAME, "phone").send_keys("0501234567")

        email_field = driver.find_element(By.NAME, "email")
        email_val = f"test{rand_id}@mail.com"
        email_field.send_keys(email_val)
        email_field.send_keys(Keys.TAB)

        driver.find_element(By.NAME, "password").send_keys("123456")
        driver.find_element(By.NAME, "charityId").send_keys(f"G{rand_id}")

        # לחיצה ראשונה
        print("   -> לוחץ על Register...")
        time.sleep(1)
        submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
        driver.execute_script("arguments[0].click();", submit_btn)

        # 4. מילוי שדות חדשים
        print("4. מחכה להודעה 'גמ״ח לא ברשימה' וממלא פרטים...")
        try:
            WebDriverWait(driver, 20).until(
                EC.visibility_of_element_located((By.XPATH, "//*[contains(text(), 'לא ברשימה')]"))
            )
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(2)

            title_input = WebDriverWait(driver, 10).until(
                EC.visibility_of_element_located((By.XPATH, "//input[contains(@placeholder, 'שם הגמ')]"))
            )
            title_input.send_keys(f"גמח בדיקה {rand_id}")

            try:
                desc_input = driver.find_element(By.XPATH, "//*[contains(@placeholder, 'תיאור')]")
                desc_input.send_keys("תיאור קצר לבדיקה")
            except:
                pass

            driver.find_element(By.XPATH, "//input[contains(@placeholder, 'טלפון הגמ')]").send_keys("039999999")

            charity_email = driver.find_element(By.XPATH, "//input[contains(@placeholder, 'אימייל הגמ')]")
            charity_email.send_keys(f"gemach{rand_id}@mail.com")
            charity_email.send_keys(Keys.TAB)

            print("   -> לוחץ על Create & Register...")
            time.sleep(1)
            final_submit_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
            driver.execute_script("arguments[0].click();", final_submit_btn)

            print("   -> ממתין 5 שניות לעיבוד בשרת...")
            time.sleep(5)

        except Exception as e:
            print(f"❌ שגיאה בשלב ההרשמה: {e}")
            raise e

        # 5. התחברות
        print("5. מתחבר למערכת...")
        try:
            email_login = WebDriverWait(driver, 10).until(
                EC.presence_of_element_located((By.NAME, "email"))
            )
            email_login.clear()
            email_login.send_keys(f"test{rand_id}@mail.com")

            pass_login = driver.find_element(By.NAME, "password")
            pass_login.clear()
            pass_login.send_keys("123456")

            login_btn = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
            driver.execute_script("arguments[0].click();", login_btn)

        except Exception:
            print("⚠️ מנווט ידנית ללוגין...")
            driver.get(f"{BASE_URL}/manager-login")

        # 6. הוספת פריט (עם התיקון לזיהוי השם)
        print("6. מוסיף פריט חדש...")
        add_btn = WebDriverWait(driver, 20).until(
            EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'הוסף פריט')]"))
        )
        add_btn.click()

        # מילוי מודאל
        time.sleep(1)
        item_title = f"פריט {rand_id}"

        # 👇 התיקון הגדול: זיהוי ספציפי של האינפוט בתוך המודאל 👇
        print("   -> מזהה את שדה 'שם הפריט' בתוך המודאל...")
        # אסטרטגיה: מוצאים את כותרת המודאל ("הוספת פריט חדש") ואז מחפשים בתוכה את האינפוט
        try:
            # מחכים שהכותרת תופיע
            modal_header = WebDriverWait(driver, 5).until(
                EC.visibility_of_element_located((By.XPATH, "//h2[contains(text(), 'הוספת פריט')]"))
            )
            # מוצאים את האינפוט שנמצא "אחרי" או "בתוך" האזור של הכותרת
            # ה-XPATH הזה אומר: לך לכותרת, עלה לאבא שלה (המודאל), וחפש בתוכו אינפוט
            name_input = driver.find_element(By.XPATH, "//h2[contains(text(), 'הוספת פריט')]/..//input")
            name_input.click()  # לחיצה לפוקוס
            name_input.send_keys(item_title)
            print(f"   -> הוזן שם הפריט: {item_title}")
        except Exception as e:
            print(f"⚠️ לא הצלחתי למצוא את האינפוט בצורה חכמה, מנסה שיטה ישנה... {e}")
            driver.find_elements(By.CSS_SELECTOR, "input.input-field")[0].send_keys(item_title)

        # בחירת קטגוריה
        print("   -> בוחר קטגוריה...")
        category_elem = driver.find_elements(By.CSS_SELECTOR, "select.input-field")[0]
        select = Select(category_elem)
        select.select_by_index(1)

        # שמירה
        save_btn = driver.find_element(By.XPATH, "//button[contains(text(), 'שמור')]")
        save_btn.click()

        # 7. וידוא אמיתי
        print("7. מוודא שהמודאל נסגר ושהפריט נוסף לטבלה...")

        try:
            # מחכים שהמודאל יעלם
            WebDriverWait(driver, 5).until(
                EC.invisibility_of_element_located((By.XPATH, "//h2[contains(text(), 'הוספת פריט')]"))
            )
            print("   -> המודאל נסגר בהצלחה.")
        except:
            print("❌ שגיאה: המודאל נשאר פתוח! כנראה יש שגיאת ולידציה.")
            driver.save_screenshot("error_modal_stuck.png")
            raise Exception("המודאל לא נסגר - שמירת הפריט נכשלה")

        # חיפוש ברשימה
        time.sleep(2)
        page_text = driver.find_element(By.TAG_NAME, "body").text

        if item_title in page_text:
            print(f"✅ הצלחה אמיתית! הפריט '{item_title}' נמצא בטבלה.")
        else:
            print(f"❌ כישלון. המודאל נסגר אבל הפריט '{item_title}' לא מופיע ברשימה.")
            driver.save_screenshot("error_item_missing.png")

    except Exception as e:
        print(f"❌ שגיאה בבדיקה: {e}")
    finally:
        print("סוגר דפדפן...")
        driver.quit()


if __name__ == "__main__":
    run_test()