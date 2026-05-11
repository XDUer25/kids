"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const navItems = [
  { href: "#about", label: "园所简介" },
  { href: "#philosophy", label: "教育理念" },
  { href: "#courses", label: "特色课程" },
  { href: "#support", label: "园所保障" },
  { href: "#admission", label: "招生信息" },
  { href: "#contact", label: "联系方式" },
];

const features = [
  ["小班化照护", "关注每位孩子的生活节奏、情绪表达和习惯养成。"],
  ["五大领域融合", "健康、语言、社会、科学、艺术自然融入日常活动。"],
  ["家园共育", "园所与家庭保持沟通，共同陪伴孩子持续成长。"],
];

const philosophy = [
  ["01", "教育理念", "以幼儿身心健康和全面发展为本，家长与园所共同联手培养打造成素质的儿童。"],
  ["02", "课程设计", "让兴趣成为最好的老师，用实验、游戏、语言、社会、科学、艺术等课程促进成长。"],
  ["03", "硬件保障", "看得见的安全与看不见的用心，关注卫生、温度、区角、阅读和建构环境。"],
  ["04", "教师队伍", "用专业守护童心，持证上岗，理解孩子行为背后的情绪需要。"],
];

const courses = [
  ["science", "快乐玩科学", "在趣味实验中激发探索欲。"],
  ["art", "创意美术", "用材料和色彩表达想象。"],
  ["lego", "益智乐高", "发展建构、空间与逻辑能力。"],
  ["sports", "体能表达", "花样篮球、军体拳和快乐体智能。"],
];

const support = [
  ["膳食", "带量食谱 · 三餐两点", "园所关注幼儿每日营养摄入，提供带量食谱，安排三餐两点。", ["科学配餐", "营养均衡", "关注饮食习惯"]],
  ["安全", "看得见的安全", "全园监控覆盖，关注活动巡护、区角管理、卫生清洁和环境维护。", ["班级区角活动", "户外活动不少于两小时", "环境清洁消毒"]],
  ["环境", "舒适活动空间", "活动室保持适宜温度，阅读角、建构区等空间定期整理维护。", ["中央空调", "阅读绘本角", "积木建构区"]],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const sectionIds = useMemo(() => navItems.map((item) => item.href.slice(1)), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let current = "";
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 140) current = id;
      });
      setActive(current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [sectionIds]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={scrolled ? "scrolled" : ""}>
        <nav className="container">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-logo">
              <Image
                src="/images/kindergarten-logo.jpg"
                alt="罗山县天蓝蓝幼儿园园徽"
                width={58}
                height={58}
                priority
              />
            </span>
            <span>
              <strong>罗山县天蓝蓝幼儿园</strong>
              <small>科学与艺术共生的童年</small>
            </span>
          </a>
          <div className={`links ${menuOpen ? "open" : ""}`} id="navLinks">
            {navItems.map((item) => (
              <a
                className={active === item.href.slice(1) ? "active" : ""}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a className="btn primary nav-call" href="tel:18336253113">
            电话咨询
          </a>
          <button
            aria-controls="navLinks"
            aria-expanded={menuOpen}
            aria-label="打开导航"
            className={`menu ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="badge">
                <i />
                九周年感恩钜惠
              </div>
              <h1>给孩子一个科学与艺术共生的童年</h1>
              <p>
                罗山县天蓝蓝幼儿园倡导生活即教育思想，通过科学实验、创意美术、体能表达和生活照护，陪伴孩子在安全、温暖、有探索感的环境里成长。
              </p>
              <div className="actions">
                <a className="btn primary" href="#admission">
                  查看招生信息
                </a>
                <a className="btn ghost" href="#contact">
                  预约到园参观
                </a>
              </div>
            </div>
            <div className="hero-card reveal d1">
              <div className="hero-visual">
                <Image
                  src="/images/kindergarten-wordmark.jpg"
                  alt="罗山县天蓝蓝幼儿园横版标识"
                  width={680}
                  height={227}
                  priority
                />
              </div>
              <div className="quick">
                <article>
                  <strong>8</strong>
                  <span>特色课程</span>
                </article>
                <article>
                  <strong>3+2</strong>
                  <span>三餐两点</span>
                </article>
                <article>
                  <strong>2h+</strong>
                  <span>户外活动</span>
                </article>
                <article>
                  <strong>9年</strong>
                  <span>初心陪伴</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section white" id="about">
          <div className="container grid2">
            <div className="wide-brand reveal">
              <div className="brand-mark">
                <Image
                  src="/images/kindergarten-logo.jpg"
                  alt="罗山县天蓝蓝幼儿园园徽"
                  width={823}
                  height={823}
                />
              </div>
            </div>
            <div className="reveal d1">
              <p className="eyebrow">About Us</p>
              <h2>九年初心不改，十年品质如一</h2>
              <p>
                园所位于天湖大道欣荣花园西侧，关注孩子的生活习惯、表达能力、探索精神和艺术感受力，把安全、卫生、营养、作息和课程细节落到每天。
              </p>
              <div className="feature-list">
                {features.map(([title, text]) => (
                  <article className="card feature" key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="philosophy">
          <div className="container">
            <SectionHead eyebrow="Education Philosophy" title="倡导生活即教育思想">
              教育要为孩子终身可持续发展服务。园所以主题活动形式进行健康、语言、社会、科学、艺术等五大领域教育，鼓励幼儿保持探索热情。
            </SectionHead>
            <div className="info-grid">
              {philosophy.map(([num, title, text], index) => (
                <article className={`card info-card reveal d${index}`} key={title}>
                  <div className="num">{num}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section white" id="courses">
          <div className="container">
            <SectionHead eyebrow="Courses" title="八大特色课程">
              园所设置快乐玩科学、创意美术、益智乐高、花样篮球、军体拳、快乐体智能、逻辑思维、奇趣口才等特色课程。
            </SectionHead>
            <div className="activities">
              {courses.map(([theme, title, text], index) => (
                <article className={`activity activity-${theme} reveal d${index}`} key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="support">
          <div className="container">
            <SectionHead eyebrow="Features & Care" title="园所特色与日常保障">
              把膳食、作息、安全、硬件和师资内容拆解为家长更容易阅读的官网信息。
            </SectionHead>
            <div className="support-grid">
              {support.map(([tag, title, text, items], index) => (
                <article className={`card support-card reveal d${index}`} key={title as string}>
                  <span className="tag">{tag as string}</span>
                  <h3>{title as string}</h3>
                  <p>{text as string}</p>
                  <ul>
                    {(items as string[]).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="admission">
          <div className="container admission">
            <div className="admission-main reveal">
              <p className="eyebrow">Admission</p>
              <h2>九周年感恩钜惠，礼献新老生</h2>
              <p>新生报名赠送材料包、生活用品等，具体以园所最新公示为准。</p>
              <div className="price-grid">
                <Price label="每学期学费" value="5200元" />
                <Price label="生活费" value="2600元" />
                <Price label="保教费" value="2600元" />
                <Price label="优惠项目" value="两项保险" />
              </div>
              <div className="actions">
                <a className="btn light" href="tel:18336253113">
                  赵园长 18336253113
                </a>
                <a className="btn outline" href="tel:19713020958">
                  黄园长 19713020958
                </a>
              </div>
            </div>
            <div className="card schedule reveal d1">
              <p className="eyebrow">Schedule</p>
              <h2>园所时间</h2>
              <ul>
                <li>入园时段：07:30-08:00</li>
                <li>离园时段：夏 17:30-18:00</li>
                <li>离园时段：冬 17:10-17:40</li>
                <li>静园时段：18:00</li>
                <li>园所地址：天湖大道欣荣花园西侧</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section alt" id="contact">
          <div className="container contact-wrap">
            <div className="card contact-card reveal">
              <p className="eyebrow">Contact</p>
              <h2>联系我们</h2>
              <p>欢迎电话咨询或预约到园参观，了解园所环境、课程安排、膳食与接送细节。</p>
              <div className="contact-list">
                <Contact label="电话咨询" title="赵园长" value="18336253113" href="tel:18336253113" />
                <Contact label="电话咨询" title="黄园长" value="19713020958" href="tel:19713020958" />
                <Contact label="园所地址" title="天湖大道" value="欣荣花园西侧" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div>
            <strong>罗山县天蓝蓝幼儿园</strong>
            <p>给孩子一个科学与艺术共生的童年。</p>
          </div>
          <div className="footer-links">
            {navItems
              .filter((item) => item.href !== "#support")
              .map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
          </div>
        </div>
      </footer>
      <button
        aria-label="返回顶部"
        className={`top ${scrolled ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        type="button"
      >
        ↑
      </button>
    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function Price({ label, value }: { label: string; value: string }) {
  return (
    <article className="price">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function Contact({
  label,
  title,
  value,
  href,
}: {
  label: string;
  title: string;
  value: string;
  href?: string;
}) {
  return (
    <article className="contact-item">
      <small>{label}</small>
      <strong>{title}</strong>
      <span>{href ? <a href={href}>{value}</a> : value}</span>
    </article>
  );
}
