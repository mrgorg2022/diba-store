// این تابع روی سرور نتلیفای اجرا میشه، نه توی مرورگر
// وظیفه‌ش: گرفتن درخواست پرداخت و فرستادنش به زرین‌پال

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  try {
    const { amount, description, callback_url } = JSON.parse(event.body);
    const merchantId = process.env.ZARINPAL_MERCHANT_ID;

    if (!merchantId) {
      return {
        statusCode: 500,
        body: JSON.stringify({ success: false, error: 'ZARINPAL_MERCHANT_ID تنظیم نشده. توی تنظیمات Netlify اضافه‌اش کن.' }),
      };
    }

    // زرین‌پال مبلغ رو به ریال می‌خواد، ما قیمت‌ها رو به تومان داریم، پس ضرب در ۱۰
    const amountInRial = Math.round(Number(amount) * 10);

    const response = await fetch('https://api.zarinpal.com/pg/v4/payment/request.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        merchant_id: merchantId,
        amount: amountInRial,
        description: description || 'خرید از فروشگاه دیبا',
        callback_url,
      }),
    });

    const data = await response.json();

    if (data.data && data.data.code === 100) {
      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          payment_url: `https://www.zarinpal.com/pg/StartPay/${data.data.authority}`,
        }),
      };
    }

    return {
      statusCode: 400,
      body: JSON.stringify({ success: false, error: (data.errors && data.errors.message) || 'درخواست پرداخت رد شد.' }),
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ success: false, error: err.message }) };
  }
};
