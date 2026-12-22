import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiTiktok, SiWhatsapp } from "react-icons/si";
import type { IconType } from "react-icons";

import logoAsset from "@/assets/el-moez-logo.png.asset.json";

const CASH_NUMBER = "01091840187";
const WHATSAPP_URL = "https://wa.me/201141990282";

const socialLinks: { name: string; detail: string; href: string; Icon: IconType }[] = [
  {
    name: "Instagram",
    detail: "تابع أعمالنا الجديدة",
    href: "https://www.instagram.com/_el_moez?fqnt=MWw2aTYzeHc4OHIxZA==",
    Icon: SiInstagram,
  },
  {
    name: "Facebook",
    detail: "كن قريبًا من مجتمعنا",
    href: "https://www.facebook.com/share/1KVmVvYAvL/",
    Icon: SiFacebook,
  },
  {
    name: "TikTok",
    detail: "شاهد لمحات من أعمالنا",
    href: "https://vm.tiktok.com/ZS9aGkbVReS83-hFT7Y/",
    Icon: SiTiktok,
  },
  {
    name: "WhatsApp",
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
  const qrRef = useRef<SVGSVGElement>(null);
  const [pageUrl, setPageUrl] = useState("");
  const [isPreviewHost, setIsPreviewHost] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const [downloadMessage, setDownloadMessage] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setPageUrl(new URL("/", window.location.href).toString());
    setIsPreviewHost(window.location.hostname.includes("preview"));
  }, []);

  const copyCashNumber = async () => {
    try {
      await navigator.clipboard.writeText(CASH_NUMBER);
      setCopyMessage("تم نسخ رقم الكاش بنجاح");
    } catch {
      setCopyMessage("تعذر النسخ تلقائيًا، يمكنك تحديد الرقم ونسخه");
    }
  };

  const downloadQr = async (format: "png" | "svg") => {
    if (!qrRef.current || !pageUrl || isPreviewHost) return;

    setIsDownloading(true);
    setDownloadMessage("");

    try {
      const svg = qrRef.current.cloneNode(true) as SVGSVGElement;
      svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const logoImage = svg.querySelector("image");

      if (logoImage) {
        const logoUrl = new URL(logoAsset.url, window.location.origin);
        const response = await fetch(logoUrl);
        if (!response.ok) throw new Error("Logo image could not be loaded");

        const logoBlob = await response.blob();
        const logoDataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === "string") resolve(reader.result);
            else reject(new Error("Logo image could not be prepared"));
          };
          reader.onerror = () => reject(new Error("Logo image could not be read"));
          reader.readAsDataURL(logoBlob);
        });
        logoImage.setAttribute("href", logoDataUrl);
      }

      const svgBlob = new Blob([new XMLSerializer().serializeToString(svg)], {
        type: "image/svg+xml;charset=utf-8",
      });

      if (format === "svg") {
        saveFile(svgBlob, "el-moez-qr.svg");
      } else {
        const svgUrl = URL.createObjectURL(svgBlob);
        try {
          const image = new Image();
          await new Promise<void>((resolve, reject) => {
            image.onload = () => resolve();
            image.onerror = () => reject(new Error("QR image could not be rendered"));
            image.src = svgUrl;
          });

          const canvas = document.createElement("canvas");
          canvas.width = 1200;
          canvas.height = 1200;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Canvas is unavailable");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);

          const pngBlob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob((blob) => {
              if (blob) resolve(blob);
              else reject(new Error("PNG image could not be created"));
            }, "image/png");
          });
          saveFile(pngBlob, "el-moez-qr.png");
        } finally {
          URL.revokeObjectURL(svgUrl);
        }
      }

      setDownloadMessage(`تم تجهيز رمز QR بصيغة ${format.toUpperCase()}`);
    } catch {
      setDownloadMessage("تعذر تنزيل الرمز الآن، يرجى المحاولة مرة أخرى");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="luxury-page" dir="rtl">
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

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
              src={logoAsset.url}
              alt="شعار EL MOEZ – Laser Services"
              fetchPriority="high"
            />
          </div>

          <h1 className="brand-name" dir="ltr">EL MOEZ</h1>
          <p className="brand-service" dir="ltr">LASER SERVICES</p>
          <p className="brand-welcome">يسعدنا تواصلك معنا عبر منصاتنا المختلفة</p>
        </header>

        <div className="content-grid">
          <div className="contact-stack">
            <section className="luxury-panel social-panel" aria-labelledby="social-title">
              <div className="section-heading">
                <div>
                  <span className="section-overline">ابقَ على تواصل</span>
                  <h2 id="social-title">منصاتنا الاجتماعية</h2>
                </div>
                <span className="heading-mark" aria-hidden="true"><ArrowUpRight size={17} /></span>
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
                    <span className="social-icon"><Icon size={21} aria-hidden="true" /></span>
                    <span className="social-copy">
                      <span className="social-name" dir="ltr">{name}</span>
                      <span className="social-detail" dir={name === "WhatsApp" ? "ltr" : "rtl"}>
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
                <span className="section-overline">وسيلة دفع مباشرة</span>
                <h2 id="cash-title">Cash Number</h2>
                <p className="cash-number" dir="ltr"><bdi>{CASH_NUMBER}</bdi></p>
              </div>
              <button className="copy-button" onClick={copyCashNumber} type="button">
                {copyMessage.startsWith("تم") ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copyMessage.startsWith("تم") ? "تم النسخ" : "نسخ الرقم"}</span>
              </button>
              <p className="copy-message" aria-live="polite">{copyMessage}</p>
            </section>
          </div>

          <section className="luxury-panel qr-panel" aria-labelledby="qr-title">
            <div className="section-heading qr-heading">
              <div>
                <span className="section-overline">شاركنا بسهولة</span>
                <h2 id="qr-title">امسح الرمز للتواصل</h2>
              </div>
              <span className="qr-corner-mark" aria-hidden="true">✳</span>
            </div>

            <p className="qr-description">كل عالم EL MOEZ في مسحٍ واحد.</p>

            <div className="qr-frame">
              <div className="qr-art" role="img" aria-label="رمز QR لصفحة EL MOEZ">
                {pageUrl ? (
                  <QRCodeSVG
                    ref={qrRef}
                    value={pageUrl}
                    size={220}
                    level="H"
                    marginSize={4}
                    bgColor="oklch(0.93 0.055 88)"
                    fgColor="oklch(0.12 0.018 75)"
                    title="رمز QR لموقع EL MOEZ"
                    imageSettings={{
                      src: logoAsset.url,
                      width: 38,
                      height: 38,
                      excavate: true,
                      crossOrigin: "anonymous",
                    }}
                  />
                ) : (
                  <span className="qr-loading">جارٍ تجهيز الرمز…</span>
                )}
              </div>
            </div>

            <p className="qr-url" dir="ltr">{pageUrl || "EL MOEZ · LASER SERVICES"}</p>

            <div className="download-actions">
              <button
                className="download-button download-primary"
                type="button"
                disabled={!pageUrl || isDownloading || isPreviewHost}
                onClick={() => void downloadQr("png")}
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>{isDownloading ? "جارٍ التجهيز" : "تنزيل PNG"}</span>
              </button>
              <button
                className="download-button download-secondary"
                type="button"
                disabled={!pageUrl || isDownloading || isPreviewHost}
                onClick={() => void downloadQr("svg")}
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>تنزيل SVG</span>
              </button>
            </div>

            <p className="qr-note" aria-live="polite">
              {downloadMessage || (isPreviewHost
                ? "تظهر التنزيلات بعد النشر؛ ليحمل الرمز رابطك المجاني الفعلي."
                : "الرمز مرتبط بعنوان هذه الصفحة الحالي، وجاهز للطباعة." )}
            </p>
          </section>
        </div>

        <footer className="site-footer">
          <span className="footer-rule" />
          <span dir="ltr">EL MOEZ <span aria-hidden="true">·</span> LASER SERVICES</span>
          <span className="footer-rule" />
        </footer>
      </main>
    </div>
  );
}

function saveFile(blob: Blob, fileName: string) {
  const fileUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
}
