
const apiKey = 'demo'; // استخدم مفتاح Alpha Vantage مجاني أو ضع مفتاحك الخاص
const symbol = 'BTCUSD';

async function fetchMarketData() {
  try {
    // Alpha Vantage لا يدعم BTCUSD بشكل مباشر في هذا API المجاني
    // لذلك سنحاكي البيانات مع مثال وهمي في هذا الكود
    // لو عندك API خاص تقدر تغير الرابط

    // محاكاة بيانات السوق
    const data = {
      symbol: 'BTC/USD',
      price: 61200,
      trend: 'صاعد',
      signal: 'شراء',
      support: 60500,
      resistance: 62000,
      pattern: 'Bullish Engulfing',
      confidence: 87 // نسبة ثقة مئوية
    };
    return data;
  } catch (error) {
    console.error('خطأ في جلب بيانات السوق:', error);
    return null;
  }
}

// دالة تحديث العرض في الصفحة
async function updateMarketInfo() {
  const info = await fetchMarketData();
  if (!info) {
    alert('فشل في جلب بيانات السوق.');
    return;
  }
  document.getElementById('symbol').textContent = info.symbol;
  document.getElementById('price').textContent = info.price.toLocaleString();
  document.getElementById('trend').textContent = info.trend;
  document.getElementById('signal').textContent = info.signal;
  document.getElementById('support').textContent = info.support.toLocaleString();
  document.getElementById('resistance').textContent = info.resistance.toLocaleString();
  document.getElementById('pattern').textContent = info.pattern;
  document.getElementById('confidence').textContent = info.confidence + '%';
}

// حدث عند الضغط على زر التحديث
document.getElementById('refresh-btn').addEventListener('click', updateMarketInfo);

// تحميل البيانات عند بداية تشغيل التطبيق
window.onload = () => {
  updateMarketInfo();
};
