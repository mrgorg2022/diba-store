// این تابع بعد از برگشت کاربر از زرین‌پال، پرداخت رو تأیید می‌کنه

exports.handler = async (event) => {
  try {
    const params = event.queryStringParameters || {};
    const { Authority, Status, amount } = params;
    const merchantId = process.env.ZARINPAL_MERCHANT_ID;

    if (Status !== 'OK') {
      return {
        statusCode: 200,
        body: JSON.stringify({ success: false, message: 'پرداخت توسط کاربر لغو شد.' }),
      };
    }

    const amountInRial = Math.round(Number(amount) * 10);

    const response = await fetch('https://api.zarinpal.com/pg/v4/payment/verify.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        merchant_id: merchantId,
        amount: amountInRial,
        authority: Authority,
      }),
    });

    const data = await response.json();

    if (data.data && (data.data.code === 100 || data.data.code === 101)) {
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true, ref_id: data.data.ref_id }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: false, message: 'پرداخت تأیید نشد.' }),
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ success: false, error: err.message }) };
  }
};
