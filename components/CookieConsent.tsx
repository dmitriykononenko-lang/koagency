'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

/**
 * Согласие на необязательную аналитику (Яндекс Метрика, Google Analytics).
 * Пока посетитель не нажал «Разрешить аналитику», счётчики не загружаются.
 * Выбор хранится в localStorage; ссылка «Настройки cookie» в подвале открывает окно снова
 * (событие window 'ko:cookie-settings'). Так описано в /legal/cookies.
 */
const KEY = 'ko-cookie-consent'; // 'analytics' | 'necessary'
const GA_ID = 'G-F3XEVMHM2B';
const YM_ID = 112550385;

type Choice = 'analytics' | 'necessary' | null;

export function openCookieSettings() {
  window.dispatchEvent(new Event('ko:cookie-settings'));
}

export function CookieConsent() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);

  useEffect(() => {
    let saved: Choice = null;
    try {
      const v = localStorage.getItem(KEY);
      if (v === 'analytics' || v === 'necessary') saved = v;
    } catch {
      /* приватный режим — спросим заново */
    }
    setChoice(saved);
    setAnalyticsOn(saved === 'analytics');
    setOpen(saved === null);
    setReady(true);
    const reopen = () => { setCustom(true); setOpen(true); };
    window.addEventListener('ko:cookie-settings', reopen);
    return () => window.removeEventListener('ko:cookie-settings', reopen);
  }, []);

  function save(c: Exclude<Choice, null>) {
    const wasAnalytics = choice === 'analytics';
    try { localStorage.setItem(KEY, c); } catch { /* не сохранится — спросим в следующий раз */ }
    setChoice(c);
    setAnalyticsOn(c === 'analytics');
    setOpen(false);
    setCustom(false);
    // отзыв согласия: счётчики уже загружены на странице — перезагружаем без них
    if (wasAnalytics && c === 'necessary') window.location.reload();
  }

  const allowed = choice === 'analytics';

  return (
    <>
      {allowed ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
          <Script id="yandex-metrika" strategy="afterInteractive">
            {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}','ym');ym(${YM_ID},'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',accurateTrackBounce:true,trackLinks:true});`}
          </Script>
        </>
      ) : null}

      {ready && open ? (
        <div
          role="dialog"
          aria-label="Настройки cookie"
          className="fixed inset-x-3 bottom-3 z-[2147483000] mx-auto max-w-[720px] rounded-xl border border-black/10 bg-white p-4 text-[#101010] shadow-[0_12px_40px_rgba(16,16,16,0.18)] sm:p-5"
        >
          <p className="text-sm leading-relaxed">
            Сайт использует обязательные cookie для работы. Аналитику (Яндекс Метрика, Google Analytics) включаем только с вашего согласия.{' '}
            <a href="/legal/cookies" className="text-[#E60000] underline-offset-2 hover:underline">Подробнее о cookie</a>
          </p>
          {custom ? (
            <label className="mt-3 flex items-center justify-between gap-4 rounded-lg bg-[#F4F5F7] px-3 py-2.5 text-sm">
              <span>
                <b className="font-semibold">Аналитика</b>
                <span className="block text-xs text-[#5B6B82]">Яндекс Метрика и Google Analytics: посещения, клики, вебвизор</span>
              </span>
              <input
                type="checkbox"
                className="h-5 w-5 shrink-0 accent-[#E60000]"
                checked={analyticsOn}
                onChange={(e) => setAnalyticsOn(e.target.checked)}
              />
            </label>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            {custom ? (
              <button type="button" onClick={() => save(analyticsOn ? 'analytics' : 'necessary')} className="h-10 rounded-md bg-[#101010] px-4 text-sm font-semibold text-white hover:bg-black">
                Сохранить выбор
              </button>
            ) : (
              <>
                <button type="button" onClick={() => save('necessary')} className="h-10 rounded-md border border-[#101010] px-4 text-sm font-semibold hover:bg-[#F4F5F7]">
                  Отклонить необязательные
                </button>
                <button type="button" onClick={() => save('analytics')} className="h-10 rounded-md border border-[#101010] px-4 text-sm font-semibold hover:bg-[#F4F5F7]">
                  Разрешить аналитику
                </button>
                <button type="button" onClick={() => setCustom(true)} className="h-10 rounded-md px-3 text-sm font-semibold text-[#101010] underline-offset-2 hover:underline">
                  Настроить
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
