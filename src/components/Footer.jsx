import { useState } from 'react'
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react'
import Logo from './ui/Logo'
import FooterInfoModal from './FooterInfoModal'
import { footerLinks } from '../data/content'

const socials = [
  { label: 'اینستاگرام کدکیپ', icon: Instagram, href: 'https://instagram.com/codekeep.ir' },
  { label: 'تلگرام کدکیپ', icon: Send, href: 'https://telegram.org/codekeep.ir' },
  { label: 'لینکدین کدکیپ', icon: Linkedin, href: 'https://linkedin.com' },
  { label: 'گیت‌هاب کدکیپ', icon: Github, href: 'https://github.com' },

]

export default function Footer() {
  const [activeInfo, setActiveInfo] = useState(null)

  return (
    <>
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-col--brand">
            <Logo size="lg" />
            <p className="footer-tagline">جایی که کد زدن، حرفه‌ای شدن است.</p>
            <p className="footer-about">
              کدکیپ یک پلتفرم آموزش برنامه‌نویسی پروژه‌محور است که با منتورینگ تخصصی و مسیرهای شغلی
              شفاف، به علاقه‌مندان کمک می‌کند وارد بازار کار فناوری شوند.
            </p>
            <div className="footer-socials">
              {socials.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" aria-label={label}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3>دسترسی سریع</h3>
            <ul>
              {footerLinks.access.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>پشتیبانی</h3>
            <ul>
              {footerLinks.support.map((link) => (
                <li key={link.type}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    aria-haspopup="dialog"
                    onClick={() => setActiveInfo(link.type)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col--contact">
            <h3>راه‌های ارتباطی</h3>
            <ul className="footer-contact">
              <li>
                <span className="footer-contact__icon">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <a href="tel:+989171168750" dir="ltr">
                  0917 116 8750
                </a>
              </li>
              <li>
                <span className="footer-contact__icon">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <a href="mailto:codekeep.ir@gmail.com" dir="ltr">
                  codekeep.ir@gmail.com
                </a>
              </li>
              <li>
                <span className="footer-contact__icon">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <span>فارس ،شیراز، سپاه ، بلوار رحمت ، خیابان شهید سپاسی
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" id="rules">
          <p>© ۱۴۰۵ کدکیپ (CodeKeep). تمامی حقوق محفوظ است.</p>
          <p className="footer-bottom__note">ساخته‌شده با عشق برای برنامه‌نویسان فردا</p>
        </div>
      </div>
    </footer>
    <FooterInfoModal type={activeInfo} onClose={() => setActiveInfo(null)} />
    </>
  )
}
