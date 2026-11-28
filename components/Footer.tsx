'use client';

import { Mail, Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from '@/lib/router-shim';
import { useLanguage } from '../lib/i18n/LanguageContext';
import { CONTACTS_PAGE_URL, CONTACT_EMAILS, LEGAL_ENTITY } from '@/lib/contacts';
import { openCookieSettings } from './CookieConsent';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleScroll = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#101010] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Бренд + краткое описание */}
        <div className="mb-10 max-w-md">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-[#E60000] rounded-lg flex items-center justify-center">
              <span className="text-white font-mono text-xs">ko</span>
            </div>
            <span className="text-lg font-mono">ko:agency</span>
          </div>
          <p className="text-sm text-white/70">
            {t('footer.description')}
          </p>
        </div>

        {/* Карта сайта: 4 колонки */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Услуги — главные посадочные для SEO */}
          <div>
            <h4 className="text-white mb-4 font-mono uppercase text-xs tracking-wider">Услуги</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services/amocrm-implementation" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Внедрение amoCRM
                </Link>
              </li>
              <li>
                <Link to="/services/kommo-implementation" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Внедрение Kommo
                </Link>
              </li>
              <li>
                <Link to="/services/ai-qualifiers" className="text-white/70 hover:text-[#E60000] transition-colors">
                  AI-квалификация лидов
                </Link>
              </li>
              <li>
                <Link to="/services/crm-support" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Поддержка CRM
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Сопровождение amoCRM
                </Link>
              </li>
              <li className="pt-2">
                <Link to="/services" className="text-white hover:text-[#E60000] transition-colors font-medium">
                  Все услуги →
                </Link>
              </li>
            </ul>
          </div>

          {/* Инструменты — калькуляторы и lead magnets */}
          <div>
            <h4 className="text-white mb-4 font-mono uppercase text-xs tracking-wider">Инструменты</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/calculator" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Калькулятор внедрения
                </Link>
              </li>
              <li>
                <Link to="/calculator-amocrm" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Калькулятор amoCRM
                </Link>
              </li>
              <li>
                <Link to="/excel-amocrm" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Excel → amoCRM
                </Link>
              </li>
              <li>
                <Link to="/brief" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Онлайн-бриф на внедрение
                </Link>
              </li>
              <li>
                <Link to="/enterprise" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Enterprise-внедрение
                </Link>
              </li>
              <li>
                <Link to="/widgets" className="text-white/70 hover:text-[#E60000] transition-colors">
                  Наши виджеты
                </Link>
              </li>
              <li>
                <Link to="/widgets/raspredelenie" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Распределение сделок
                </Link>
              </li>
              <li>
                <Link to="/widgets/dubli" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Поиск дублей
                </Link>
              </li>
              <li>
                <Link to="/widgets/client-time" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Время и страна клиента
                </Link>
              </li>
              <li>
                <Link to="/widgets/task-templates" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Шаблоны задач
                </Link>
              </li>
              <li>
                <Link to="/widgets/autoru" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Чаты Авто.ру
                </Link>
              </li>
              <li>
                <Link to="/widgets/hidden-field" className="text-white/70 hover:text-[#E60000] transition-colors pl-3 text-xs">
                  ↳ Скрытие полей
                </Link>
              </li>
            </ul>
          </div>

          {/* Компания */}
          <div>
            <h4 className="text-white mb-4 font-mono uppercase text-xs tracking-wider">Компания</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-white/70 hover:text-[#E60000] transition-colors">
                  О компании
                </Link>
              </li>
              <li>
                <Link to="/cases" className="text-white/70 hover:text-[#E60000] transition-colors text-left">
                  Кейсы
                </Link>
              </li>
              <li>
                <button onClick={() => handleScroll('pricing')} className="text-white/70 hover:text-[#E60000] transition-colors text-left">
                  Цены
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('contact')} className="text-white/70 hover:text-[#E60000] transition-colors text-left">
                  Контакты
                </button>
              </li>
            </ul>
          </div>

          {/* Связь */}
          <div>
            <h4 className="text-white mb-4 font-mono uppercase text-xs tracking-wider">Связаться</h4>
            <ul className="space-y-3 text-sm">
              {CONTACT_EMAILS.map((e) => (
                <li key={e.address}>
                  <a
                    href={`mailto:${e.address}`}
                    className="group flex items-start gap-2 text-white/70 hover:text-[#E60000] transition-colors"
                    title={e.purpose}
                  >
                    <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                    <span className="flex flex-col leading-tight">
                      <span>{e.address}</span>
                      <span className="text-[11px] text-white/40 group-hover:text-[#E60000]/70">
                        {e.label}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <a href="tel:+79912223880" className="flex items-center gap-2 text-white/70 hover:text-[#E60000] transition-colors">
                  <Phone className="w-4 h-4" />
                  +7 991 222-38-80
                </a>
              </li>
              <li>
                <a href="tel:+447835212468" className="flex items-center gap-2 text-white/70 hover:text-[#E60000] transition-colors">
                  <Phone className="w-4 h-4" />
                  +44 7835 212468
                </a>
              </li>
              <li>
                <a href="https://t.me/ko_agency" className="flex items-center gap-2 text-white/70 hover:text-[#E60000] transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-[#E60000] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  {t('footer.allContacts')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Юр. блок для WABA / Meta verification */}
        <div className="border-t border-white/10 pt-6 pb-4 text-[11px] text-white/50 leading-relaxed">
          <p className="mb-1">
            ko:agency · {LEGAL_ENTITY.legalNameShort} · ИНН {LEGAL_ENTITY.inn} · ОГРНИП{' '}
            {LEGAL_ENTITY.ogrnip}
          </p>
          <p>{LEGAL_ENTITY.address}</p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/70">
            © {currentYear} ko:agency. {t('footer.rights')}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm justify-center sm:justify-end">
            <Link to="/privacy" className="hover:text-[#E60000] transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/legal/consent" className="hover:text-[#E60000] transition-colors">
              Согласие на заявку
            </Link>
            <Link to="/legal/cookies" className="hover:text-[#E60000] transition-colors">
              Cookie
            </Link>
            <Link to="/legal/company" className="hover:text-[#E60000] transition-colors">
              Юр. информация
            </Link>
            <Link to="/legal/offer" className="hover:text-[#E60000] transition-colors">
              Оферта
            </Link>
            <button type="button" onClick={openCookieSettings} className="hover:text-[#E60000] transition-colors">
              Настройки cookie
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}