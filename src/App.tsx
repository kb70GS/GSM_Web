import { useEffect, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Check,
  Compass,
  GraduationCap,
  Lightbulb,
  Menu,
  MessageCircle,
  RefreshCcw,
  Target,
  UsersRound,
  Video,
  X,
} from 'lucide-react';

const navItems = [
  { label: '私たちについて', href: '#about' },
  { label: '事業内容', href: '#business' },
  { label: '当社の特徴', href: '#features' },
  { label: '入社後の流れ', href: '#career' },
  { label: '会社情報', href: '#company' },
];

const services = [
  {
    title: 'SNSマーケティング',
    description:
      '企業や店舗の発信を、企画・制作・運用・改善まで一貫して支援します。',
    icon: Camera,
    note: '企画・運用・改善',
  },
  {
    title: 'SNSメディア',
    description:
      'SNSメディアを企画・制作・運営し、届けたい情報を必要な人へつなげます。',
    icon: Video,
    note: '企画・制作・運営',
  },
  {
    title: 'SNSマーケ研修',
    description:
      '基礎から企画、制作、運用まで。現場経験をもとに実践力を育てます。',
    icon: BookOpen,
    note: '知識を実践へ',
  },
];

const features = [
  {
    title: '現場で得た知見を、次の仕事へ',
    description:
      '現場で働いたメンバーが、仕事と研修に実務の視点を持ち込みます。',
    icon: Target,
  },
  {
    title: '学びを、実践につなげる',
    description:
      '知識で終わらせず、企画・制作・運用を通して試しながら身につけます。',
    icon: Lightbulb,
  },
  {
    title: '相談しながら、一歩ずつ',
    description:
      '目標や課題をチームで共有し、一人ひとりに合ったペースで進めます。',
    icon: MessageCircle,
  },
];

const onboardingSteps = [
  {
    title: 'オリエンテーション',
    description:
      '会社と事業を理解し、経験や挑戦したいことを共有します。',
    icon: Compass,
  },
  {
    title: 'SNSマーケティング研修',
    description:
      'SNSの特徴、企画、制作、運用の基本を学びます。',
    icon: GraduationCap,
  },
  {
    title: 'チームで実務に参加',
    description:
      '企画・制作・運用に参加し、チームと相談しながら経験を積みます。',
    icon: BriefcaseBusiness,
  },
  {
    title: '振り返りとキャリア相談',
    description:
      '取り組みを振り返り、担当業務と身につけたいスキルを一緒に考えます。',
    icon: RefreshCcw,
  },
];

const experienceStats = [
  { value: '100,000', unit: '人', label: 'フォロワー獲得事例' },
  { value: '300万円', unit: '以上', label: 'SNSスクール開発投資' },
  { value: '3', unit: '事業', label: 'マーケティング・スクール・採用支援' },
  { value: '1年', unit: 'で独立', label: '実務から次のキャリアへ' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="GSマーケティング トップ">
          <img className="header-logo" src="/images/gs-logo-full.svg" alt="GSマーケティング" />
        </a>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="メインナビゲーション">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span /> GSマーケティング</p>
            <h1>伝えたいを、<br />届くものへ。<br /><em>SNSで動かす。</em></h1>
            <p className="hero-lead">
              現場発想の企画と発信で、<br className="mobile-break" />
              人と企業の未来を動かす。
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#business">
                事業内容を見る <ArrowDown size={17} />
              </a>
              <a className="text-link" href="#about">
                GSマーケティングについて <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="hero-board" data-reveal>
            <p className="board-caption">SNSマーケティングの現場から</p>
            <div className="board-type" aria-label="企画、発信、学び">
              <span>企画</span>
              <span>発信</span>
              <span>学び</span>
            </div>
            <div className="board-rule" />
            <p className="board-copy">SNSの現場から、<br />必要な人へ届く仕事を。</p>
            <span className="board-mark" aria-hidden="true">GS.</span>
          </div>
        </section>

        <section className="about-section section-wrap" id="about" data-reveal>
          <div className="section-label">私たちについて</div>
          <div className="about-grid">
            <h2>現場を知るから、<br /><span>届く発信をつくれる。</span></h2>
            <div className="about-copy">
              <p className="lead-copy">
                SNSマーケティングの最前線から、企画、運用、人材育成まで。一つのチームでつなぎます。
              </p>
              <p>
                SNSマーケティング、SNSメディア、SNSマーケ研修。現場で磨いた知見を、企業の成長と個人の挑戦へ。
              </p>
              <p>
                発信する側も、受け取る側も大切にする。その両方を知るからこそ、人や企業の想いを正しく届かせます。
              </p>
            </div>
          </div>
        </section>

        <section className="business-section" id="business">
          <div className="section-wrap">
            <div className="business-heading" data-reveal>
              <div>
                <div className="section-label">事業内容</div>
                <h2>発想から実行まで。<br /><span>発信を、成果へ。</span></h2>
              </div>
              <p>企画力と制作力をかけ合わせ、企業のSNSを次のステージへ進めます。</p>
            </div>
            <div className="service-list">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-row" key={service.title} data-reveal>
                    <div className="service-title">
                      <Icon size={25} strokeWidth={1.6} />
                      <h3>{service.title}</h3>
                    </div>
                    <p>{service.description}</p>
                    <span className="service-note">{service.note}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="features-section section-wrap" id="features">
          <div className="features-intro" data-reveal>
            <div className="section-label">当社の特徴</div>
            <h2>知識を、<br /><span>行動力へ変える。</span></h2>
            <p>経験者同士がアイデアをぶつけ、試し、磨き、次の成果へつなげます。</p>
          </div>
          <div className="feature-list">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-row" key={feature.title} data-reveal>
                  <div className="feature-item-icon" aria-hidden="true">
                    <Icon size={23} strokeWidth={2} />
                  </div>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="experience-stats" data-reveal>
            <p className="experience-stats-title">実務経験を、学びと事業へ。</p>
            <div className="experience-stat-grid">
              {experienceStats.map((stat) => (
                <div className="experience-stat" key={stat.label}>
                  <strong>{stat.value}<span>{stat.unit}</span></strong>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="career-section" id="career">
          <div className="section-wrap">
            <div className="career-heading" data-reveal>
              <div>
                <div className="section-label">入社後の流れ</div>
                <h2>学ぶ、試す、<br /><span>自分の武器にする。</span></h2>
              </div>
              <p>
                あなたの経験や挑戦したいことを起点に。研修から実務へ、自分らしい成長を加速します。
              </p>
            </div>
            <ol className="onboarding-list">
              {onboardingSteps.map((step) => (
                <li className="onboarding-step" key={step.title} data-reveal>
                  {(() => {
                    const Icon = step.icon;
                    return (
                      <div className="step-icon" aria-hidden="true">
                        <Icon size={23} strokeWidth={2} />
                      </div>
                    );
                  })()}
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="career-support" data-reveal>
              <div className="support-heading">
                <UsersRound size={23} strokeWidth={1.5} />
                <h3>一緒に進めるサポート</h3>
              </div>
              <p>研修と実務を見据えた相談の機会で、実践力とキャリアを支えます。</p>
              <div className="support-tags">
                <span><Check size={14} /> 新人研修・サポート</span>
                <span><Check size={14} /> SNS研修</span>
                <span><Check size={14} /> チームでの相談</span>
                <span><Check size={14} /> キャリア支援</span>
              </div>
            </div>
          </div>
        </section>

        <section className="company-section section-wrap" id="company" data-reveal>
          <div className="company-title">
            <div className="section-label">会社情報</div>
            <h2>会社概要</h2>
          </div>
          <dl className="company-details">
            <div><dt>社名</dt><dd>GSマーケティング<br /><span className="company-english-name">（Global Social Marketing）</span></dd></div>
            <div><dt>代表者</dt><dd>深川慎之介</dd></div>
            <div>
              <dt>事業内容</dt>
              <dd>
                <span>SNSマーケティング</span>
                <span>SNSメディア</span>
                <span>SNSマーケ研修</span>
              </dd>
            </div>
            <div><dt>資本金</dt><dd>1,000,000円</dd></div>
            <div>
              <dt>住所</dt>
              <dd>東京都新宿区西新宿一丁目２６番２号<br />新宿野村ビル３９F</dd>
            </div>
          </dl>
        </section>

      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-grid" aria-label="フッターナビゲーション">
            <nav className="footer-column footer-column-one" aria-label="私たち・入社の流れ">
              <a href="#about">私たちについて</a>
              <a href="#career">入社後の流れ</a>
            </nav>
            <nav className="footer-column footer-column-two" aria-label="事業・会社情報">
              <a href="#business">事業内容</a>
              <a href="#company">会社情報</a>
            </nav>
            <nav className="footer-column footer-column-three" aria-label="当社の特徴">
              <a href="#features">当社の特徴</a>
            </nav>
            <div className="footer-column footer-column-four" aria-hidden="true" />
            <div className="footer-column footer-column-five">
              <a className="back-to-top" href="#top">ページトップへ</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} GSマーケティング</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
