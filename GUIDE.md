# دليل تشغيل النظام (Integration Guide)

مرحباً بك في نظام إدارة مساحة العمل (Co-working Space) ونظام Entertainment Hub.
هذا الدليل يشرح كيفية تشغيل النظام وربط الخدمات الخارجية (APIs) التي طلبتها.

## 1. تشغيل النظام محلياً

### المتطلبات
- Python 3.9+
- Node.js 16+

### تشغيل الخادم (Backend)
1. افتح التيرمينال وادخل مجلد `backend`:
   ```bash
   cd backend
   pip install fastapi uvicorn sqlalchemy pydantic
   ```
2. قم بتشغيل الخادم:
   ```bash
   uvicorn main:app --reload
   ```
   سيعمل الخادم على الرابط: `http://localhost:8000`
   يمكنك رؤية التوثيق التلقائي للـ API هنا: `http://localhost:8000/docs`

### تشغيل الواجهة (Frontend)
1. افتح نافذة تيرمينال جديدة وادخل مجلد `frontend`:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. افتح الرابط الذي سيظهر لك (غالباً `http://localhost:5173`).

---

## 2. ربط الخدمات الخارجية (External APIs)

### أ. بوابة الدفع (Paymob)
في الكود الحالي، قمنا بعمل محاكاة (Mock) لعملية الدفع لتسهيل التجربة. لربط Paymob فعلياً:

1. أنشئ حساباً على [Paymob Dashboard](https://dashboard.paymob.com/).
2. احصل على `API_KEY`.
3. قم بإنشاء `Integration ID` لطريقة الدفع (Card/Wallet).
4. في ملف `backend/crud.py` أو في ملف منفصل للخدمات:
   - استبدل دالة `end_session` لتقوم بإرسال طلب HTTP إلى Paymob لإنشاء `Payment Key`.
   - استخدم مكتبة `requests` في بايثون لإرسال الطلب.
   ```python
   # مثال مبسط
   import requests
   def initiate_payment(amount, currency="EGP"):
       token = "YOUR_API_KEY"
       # الخطوة 1: Authentication Request
       # الخطوة 2: Order Registration API
       # الخطوة 3: Payment Key Request
       pass
   ```

### ب. خدمة الرسائل (SMS / OTP)
لإرسال كود التحقق (OTP) فعلياً:

1. اشترك في خدمة مثل **Twilio** أو مزود خدمة SMS محلي في مصر (مثل **VictoryLink** أو **CEQUENS**).
2. في ملف `frontend/src/pages/pwa/PWAAuth.jsx` (أو يفضل نقل اللوجيك للـ Backend):
   - عند الضغط على "إرسال كود التحقق"، أرسل الطلب للـ Backend.
   - الـ Backend يقوم بالاتصال بـ API مزود الخدمة لإرسال الرسالة للرقم المسجل.

### ج. الذكاء الاصطناعي (OpenAI - صميدة)
لجعل "صميدة" يعمل بذكاء اصطناعي حقيقي:

1. أنشئ حساباً على [OpenAI Platform](https://platform.openai.com/).
2. احصل على `API Key`.
3. في الـ Backend، أنشئ Endpoint جديد `/api/chat`.
4. استخدم مكتبة `openai` في بايثون:
   ```python
   import openai
   openai.api_key = "YOUR_OPENAI_KEY"
   
   def chat_with_samida(user_message):
       response = openai.ChatCompletion.create(
           model="gpt-3.5-turbo",
           messages=[
               {"role": "system", "content": "أنت مساعد ذكي شخصيتك رجل صعيدي مصري شهم اسمه صميدة. تتحدث باللهجة الصعيدية وتساعد الناس في إدارة وقتهم."},
               {"role": "user", "content": user_message}
           ]
       )
       return response.choices[0].message.content
   ```
5. اربط صفحة `SamidaAI.jsx` بهذا الـ Endpoint بدلاً من الرد الوهمي الموجود حالياً.

---

## 3. ملاحظات المطور (Developer Notes)
- **قاعدة البيانات:** نستخدم `SQLite` حالياً لسهولة التشغيل. للإنتاج (Production)، قم بتغيير الرابط في `backend/database.py` لاستخدام `PostgreSQL`.
- **التصميم:** تم استخدام `Tailwind CSS` مع فئة `glass` المخصصة لعمل تأثير الزجاج (Glassmorphism).
- **الخطوط:** تم استخدام خط `IBM Plex Arabic` لكل الموقع لضمان الشكل الجمالي ودعم اللغة العربية.
