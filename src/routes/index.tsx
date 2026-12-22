import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiTiktok, SiWhatsapp } from "react-icons/si";
import type { IconType } from "react-icons";

const CASH_NUMBER = "01091840187";
const WHATSAPP_URL = "https://wa.me/201141990282";

const socialLinks: { name: string; detail: string; href: string; Icon: IconType }[] = [
  {
    name: "فيسبوك",
    detail: "كن قريبًا من مجتمعنا",
    href: "https://www.facebook.com/share/1KVmVvYAvL/",
    Icon: SiFacebook,
  },
  {
    name: "تيك توك",
    detail: "شاهد لمحات من أعمالنا",
    href: "https://vm.tiktok.com/ZS9aGkbVReS83-hFT7Y/",
    Icon: SiTiktok,
  },
  {
    name: "إنستغرام",
    detail: "تابع أحدث أعمالنا",
    href: "https://www.instagram.com/elmoez01",
    Icon: SiInstagram,
  },
  {
    name: "واتساب",
    detail: "+20 114 199 0282",
    href: WHATSAPP_URL,
    Icon: SiWhatsapp,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EL MOEZ | Laser Services" },
      {
        name: "description",
        content: "تواصل مع EL MOEZ – Laser Services عبر حساباتنا الرسمية أو واتساب.",
      },
      { property: "og:title", content: "EL MOEZ | Laser Services" },
      {
        property: "og:description",
        content: "كل روابط EL MOEZ – Laser Services في مكان واحد.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [copyMessage, setCopyMessage] = useState("");

  const copyCashNumber = async () => {
    try {
      await navigator.clipboard.writeText(CASH_NUMBER);
      setCopyMessage("تم نسخ رقم الكاش بنجاح");
    } catch {
      setCopyMessage("تعذر النسخ تلقائيًا، يمكنك تحديد الرقم ونسخه");
    }
  };

  return (
    <div className="luxury-page" dir="rtl">
      <main className="site-shell">
        <header className="brand-intro">
          <div className="brand-kicker">
            <span className="kicker-line" />
            <Sparkles size={14} aria-hidden="true" />
            <span>فنّ التفاصيل، بإتقان</span>
            <span className="kicker-line" />
          </div>

          <div className="logo-medallion">
            <img
              className="brand-logo"
              src="/el-moez-logo.webp"
              alt="شعار EL MOEZ – Laser Services"
              width={512}
              height={512}
              fetchPriority="high"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/favicon-192.png";
              }}
            />
          </div>

          <h1 className="brand-name" dir="ltr">
            EL MOEZ
          </h1>
          <p className="brand-service" dir="ltr">
            LASER SERVICES
          </p>
          <p className="brand-welcome">يسعدنا تواصلك معنا عبر منصاتنا المختلفة</p>
        </header>

        <div className="content-stack">
          <section className="luxury-panel social-panel" aria-labelledby="social-title">
            <div className="section-heading">
              <div>
                <span className="section-overline">ابقَ على تواصل</span>
                <h2 id="social-title">منصاتنا الاجتماعية</h2>
              </div>
              <span className="heading-mark" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </div>

            <div className="social-grid">
              {socialLinks.map(({ name, detail, href, Icon }) => (
                <a
                  className="social-card"
                  href={href}
                  key={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="social-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="social-copy">
                    <span className="social-name" dir="rtl">
                      {name}
                    </span>
                    <span className="social-detail" dir={name === "واتساب" ? "ltr" : "rtl"}>
                      {detail}
                    </span>
                  </span>
                  <ArrowUpRight className="social-arrow" size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          <section className="luxury-panel cash-panel" aria-labelledby="cash-title">
            <div className="cash-copy">
              <span className="section-overline">CASH NUMBER</span>
              <h2 id="cash-title">رقم الكاش</h2>
              <p className="cash-number" dir="ltr">
                <bdi>{CASH_NUMBER}</bdi>
              </p>
            </div>
            <button className="copy-button" onClick={copyCashNumber} type="button">
              {copyMessage.startsWith("تم") ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              <span>{copyMessage.startsWith("تم") ? "تم النسخ" : "نسخ الرقم"}</span>
            </button>
            <p className="copy-message" aria-live="polite">
              {copyMessage}
            </p>
          </section>
        </div>

        <footer className="site-footer">
          <span className="footer-rule" />
          <span dir="ltr">
            EL MOEZ <span aria-hidden="true">·</span> LASER SERVICES
          </span>
          <span className="footer-rule" />
        </footer>
      </main>
    </div>
  );
}
