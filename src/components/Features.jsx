import {
  BriefcaseBusiness,
  Check,
  Code2,
  FolderGit2,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { features } from '../data/content'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

const iconMap = {
  MessagesSquare,
  FolderGit2,
  GraduationCap,
  BriefcaseBusiness,
  LifeBuoy,
}

function ChatVisual() {
  return (
    <div className="feature-visual feature-visual--chat" aria-hidden="true">
      <div className="chat-bubble chat-bubble--mentor">
        <span className="chat-avatar">م</span>
        <div>
          <strong>منتور کدکیپ</strong>
          <p>کدهات خیلی تمیز شده! فقط این بخش رو با هوک ساده‌تر کن 👇</p>
        </div>
      </div>
      <div className="chat-bubble chat-bubble--student">
        <p>مرسی از بازخوردت، الان اصلاحش می‌کنم ✨</p>
      </div>
      <div className="chat-typing">
        <i />
        <i />
        <i />
      </div>
      <div className="chat-review-tag">
        <ShieldCheck size={15} />
        ریویو هفتگی کد
      </div>
    </div>
  )
}

function CodeVisual() {
  return (
    <div className="feature-visual feature-visual--code" aria-hidden="true">
      <div className="mini-editor">
        <div className="mini-editor__bar">
          <span className="mini-editor__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mini-editor__file">
            <Code2 size={13} /> project / app.jsx
          </span>
        </div>
        <div className="mini-editor__body" dir="ltr">
          <div>
            <span className="tok tok--kw">function</span> <span className="tok tok--fn">Project</span>
            <span className="tok tok--op">() {'{'}</span>
          </div>
          <div className="mini-editor__indent">
            <span className="tok tok--kw">return</span> <span className="tok tok--op">{'<'}</span>
            <span className="tok tok--cls">RealSkills</span> <span className="tok tok--var">built</span>
            <span className="tok tok--op">{'={'}</span>
            <span className="tok tok--str">"true"</span> <span className="tok tok--op">{'/>'}</span>
          </div>
          <div>
            <span className="tok tok--op">{'}'}</span>
          </div>
        </div>
      </div>
      <div className="mini-editor__checks">
        <span>
          <Check size={13} /> ۶ پروژه عملی
        </span>
        <span>
          <Check size={13} /> نمونه‌کار حرفه‌ای
        </span>
        <span>
          <Check size={13} /> تجربه کار تیمی
        </span>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <section className="section features" id="about">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="چرا کدکیپ؟"
            title={
              <>
                یادگیری برنامه‌نویسی، <span className="text-accent">حرفه‌ای‌تر</span> از همیشه
              </>
            }
            description="ما فقط ویدیو نمی‌فروشیم؛ یک مسیر کامل یادگیری با پشتیبانی انسانی و تجربه‌های واقعی طراحی کرده‌ایم تا مطمئن شوی مهارتت را واقعاً بلد هستی."
          />
        </Reveal>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Sparkles
            return (
              <Reveal
                key={feature.id}
                delay={index * 70}
                className={`feature-card feature-card--${feature.size}`}
              >
                <div className="feature-card__content">
                  <span className="feature-card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
                {feature.visual === 'chat' && <ChatVisual />}
                {feature.visual === 'code' && <CodeVisual />}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
