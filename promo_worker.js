const SB_URL = 'https://kbbhblysqkxcsbxwtoif.supabase.co';
const SB_KEY = 'sb_publishable_Kj1n_Y3ZDJjMP_V04_LdFQ_YfIxUq1S';
const ASSETS = 'https://raw.githubusercontent.com/Lev-Good/haluach-hub-data/main/assets';

const LANDING_HTML = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>מבצע האסימונים – ערוץ הלוח</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  :root{
    --royal-950:#021c52;
    --royal-900:#032f82;
    --royal-800:#0343aa;
    --royal-600:#1d4ed8;
    --royal-500:#2563eb;
    --royal-100:#dbeafe;
    --royal-50:#eff6ff;
    --gold-700:#b45309;
    --gold-600:#d97706;
    --gold-500:#f59e0b;
    --gold-400:#fbbf24;
    --gold-300:#fde047;
    --gold-100:#fef3c7;
    --gold-50:#fffbeb;
    --ink:#0f172a;
    --muted:#475569;
    --border:#e2e8f0;
    --surface:#ffffff;
    --shadow-sm:0 6px 20px rgba(3,47,130,.06);
    --shadow-md:0 14px 36px rgba(3,47,130,.1);
    --shadow-lg:0 24px 56px rgba(2,28,82,.26);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{
    font-family:Assistant,system-ui,-apple-system,sans-serif;
    background:
      radial-gradient(circle at 12% 8%, rgba(251,191,36,.15) 0%, transparent 34%),
      radial-gradient(circle at 88% 18%, rgba(37,99,235,.12) 0%, transparent 36%),
      linear-gradient(180deg,#eef5ff 0%,#f8fafc 40%,#ffffff 72%,#fffbeb 100%);
    color:var(--ink);
    min-height:100vh;
    overflow-x:hidden;
    -webkit-font-smoothing:antialiased;
  }
  #confetti-canvas{
    position:fixed;
    inset:0;
    width:100%;
    height:100%;
    pointer-events:none;
    z-index:60;
  }
  .wrap{max-width:1040px;margin:0 auto;padding:22px 16px 64px;position:relative;z-index:2}

  /* HERO */
  .hero{
    position:relative;
    border-radius:30px;
    padding:36px 34px 34px;
    color:#fff;
    background:
      linear-gradient(130deg,rgba(2,28,82,.9) 0%,rgba(3,67,170,.78) 54%,rgba(29,78,216,.76) 100%),
      url('${ASSETS}/hero.jpg') center/cover no-repeat;
    box-shadow:var(--shadow-lg), inset 0 1px 0 rgba(255,255,255,.22);
    overflow:hidden;
    border:1px solid rgba(253,224,71,.24);
  }
  .hero::before{
    content:"";
    position:absolute;
    inset:0;
    background:radial-gradient(circle at 22% 55%, rgba(253,224,71,.2), transparent 46%);
    pointer-events:none;
  }
  .hero-grid{
    position:relative;
    z-index:2;
    display:grid;
    grid-template-columns:1.25fr .85fr;
    align-items:center;
    gap:26px;
  }
  .hero-content{text-align:right}
  .hero-badge{
    display:inline-flex;
    align-items:center;
    gap:8px;
    background:rgba(255,255,255,.13);
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
    border:1px solid rgba(253,224,71,.55);
    color:#fef08a;
    padding:6px 16px;
    border-radius:999px;
    font-size:14px;
    font-weight:800;
    margin-bottom:14px;
    box-shadow:0 4px 14px rgba(0,0,0,.14);
  }
  .live-dot{
    width:9px;
    height:9px;
    border-radius:50%;
    background:#fde047;
    box-shadow:0 0 0 0 rgba(253,224,71,.8);
    animation:pulseDot 2s infinite;
  }
  .hero h1{
    font-size:clamp(30px,4.8vw,46px);
    font-weight:800;
    line-height:1.14;
    margin-bottom:12px;
    letter-spacing:-.01em;
    text-shadow:0 4px 22px rgba(2,20,66,.42);
  }
  .hero-lead{
    font-size:clamp(16px,2.1vw,19px);
    line-height:1.58;
    color:rgba(241,245,249,.95);
    max-width:560px;
    margin-bottom:20px;
  }
  .hero-lead strong{color:#fde047}
  .ref-banner{
    display:none;
    align-items:center;
    gap:12px;
    background:linear-gradient(135deg,rgba(254,243,199,.22),rgba(245,158,11,.22));
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
    border:1px solid rgba(253,224,71,.65);
    border-radius:16px;
    padding:11px 15px;
    margin-bottom:20px;
    max-width:540px;
    font-size:15px;
    font-weight:700;
    line-height:1.45;
    color:#fffbeb;
    box-shadow:0 10px 24px rgba(2,20,66,.22);
  }
  .ref-banner img{width:42px;height:42px;object-fit:contain;flex-shrink:0;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))}
  .hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
  .cta{
    position:relative;
    overflow:hidden;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:10px;
    background:linear-gradient(135deg,#fde047 0%,#fbbf24 45%,#f59e0b 100%);
    color:#0c1c3d;
    text-decoration:none;
    font-size:19px;
    font-weight:800;
    padding:15px 32px;
    border-radius:999px;
    box-shadow:0 12px 28px rgba(245,158,11,.48), inset 0 2px 0 rgba(255,255,255,.65);
    transition:transform .22s cubic-bezier(.22,1,.36,1), box-shadow .22s ease;
  }
  .cta::after{
    content:"";
    position:absolute;
    top:0;
    left:-120%;
    width:70%;
    height:100%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);
    transform:skewX(-24deg);
    animation:sheen 3.8s infinite;
  }
  .cta:hover{
    transform:translateY(-3px) scale(1.03);
    box-shadow:0 16px 36px rgba(245,158,11,.62), inset 0 2px 0 rgba(255,255,255,.8);
  }
  .cta:active{transform:translateY(0) scale(.99)}
  .cta-arrow{
    width:26px;
    height:26px;
    border-radius:50%;
    background:rgba(12,28,61,.12);
    display:inline-flex;
    align-items:center;
    justify-content:center;
    font-size:15px;
  }
  .countdown{
    margin-top:20px;
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    gap:10px;
    font-size:14px;
    color:#dbeafe;
    font-weight:700;
  }
  .cd-label{font-size:14px;color:#dbeafe;font-weight:700}
  .cd-boxes{display:inline-flex;gap:8px;direction:ltr}
  .cd-box{
    min-width:54px;
    padding:7px 8px;
    border-radius:12px;
    background:rgba(255,255,255,.13);
    border:1px solid rgba(255,255,255,.22);
    backdrop-filter:blur(6px);
    text-align:center;
  }
  .cd-num{display:block;font-size:19px;font-weight:800;color:#fde047;line-height:1.1}
  .cd-unit{display:block;font-size:11px;color:#e0f2fe;font-weight:600;margin-top:2px}
  .cd-ended{
    display:inline-block;
    background:rgba(255,255,255,.15);
    border:1px solid rgba(255,255,255,.28);
    padding:7px 14px;
    border-radius:999px;
    color:#fef08a;
    font-weight:800;
  }

  /* HERO VISUAL & MASCOT */
  .hero-visual{
    position:relative;
    display:flex;
    align-items:center;
    justify-content:center;
    min-height:290px;
  }
  .mascot-halo{
    position:absolute;
    width:255px;
    height:255px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(253,224,71,.42) 0%, rgba(245,158,11,.15) 45%, transparent 72%);
    filter:blur(6px);
    animation:haloPulse 4.5s ease-in-out infinite;
  }
  .mascot-img{
    position:relative;
    z-index:2;
    width:min(275px, 78%);
    height:auto;
    object-fit:contain;
    filter:drop-shadow(0 20px 28px rgba(2,20,66,.46));
    animation:floatSlow 4.8s ease-in-out infinite;
    user-select:none;
  }
  .float-coin{
    position:absolute;
    z-index:3;
    cursor:pointer;
    transition:transform .2s ease;
    filter:drop-shadow(0 10px 18px rgba(2,20,66,.4));
    user-select:none;
  }
  .float-coin:hover{transform:scale(1.16) rotate(-8deg)}
  .fc-50{width:76px;top:6px;right:8px;animation:coinBob 3.8s ease-in-out infinite}
  .fc-20{width:62px;bottom:24px;right:2px;animation:coinBob 4.4s ease-in-out .8s infinite}
  .fc-10{width:58px;top:46px;left:4px;animation:coinBob 4.1s ease-in-out 1.4s infinite}
  .coin-pop{
    position:fixed;
    z-index:90;
    pointer-events:none;
    font-weight:800;
    font-size:20px;
    color:#fde047;
    text-shadow:0 3px 10px rgba(2,28,82,.75);
    animation:popUp .9s cubic-bezier(.22,1,.36,1) forwards;
  }

  /* SECTIONS */
  .sec{margin-top:42px}
  .sec-head{text-align:center;margin-bottom:22px}
  .sec-kicker{
    display:inline-block;
    font-size:12.5px;
    font-weight:800;
    color:var(--royal-600);
    background:var(--royal-50);
    border:1px solid var(--royal-100);
    padding:4px 13px;
    border-radius:999px;
    margin-bottom:8px;
  }
  .sec-title{
    font-size:clamp(24px,3.4vw,31px);
    font-weight:800;
    color:var(--royal-950);
    line-height:1.2;
    display:flex;
    align-items:center;
    justify-content:center;
    gap:10px;
  }
  .sec-sub{
    font-size:15.5px;
    color:var(--muted);
    margin-top:6px;
    max-width:560px;
    margin-inline:auto;
  }

  /* PRIZES */
  .grid-3{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:18px;
    align-items:stretch;
  }
  .card{
    background:var(--surface);
    border:1px solid var(--border);
    border-radius:22px;
    padding:22px;
    box-shadow:var(--shadow-sm);
  }
  .prize-card{
    position:relative;
    text-align:center;
    padding:28px 20px 24px;
    display:flex;
    flex-direction:column;
    align-items:center;
    overflow:hidden;
    border:1px solid #e2e8f0;
    transition:transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s ease, border-color .25s ease;
  }
  .prize-card::before{
    content:"";
    position:absolute;
    top:0;
    inset-inline:0;
    height:5px;
    background:linear-gradient(90deg,var(--royal-800),var(--gold-400),var(--royal-600));
  }
  .prize-card:hover{
    transform:translateY(-6px);
    box-shadow:var(--shadow-md);
    border-color:rgba(245,158,11,.5);
  }
  .prize-card.prize-first{
    background:linear-gradient(180deg,#fffdf5 0%,#ffffff 48%);
    border:2px solid rgba(245,158,11,.55);
    box-shadow:0 16px 38px rgba(245,158,11,.16);
  }
  .prize-card.prize-first::before{
    height:6px;
    background:linear-gradient(90deg,#f59e0b,#fde047,#f59e0b);
  }
  .prize-rank-pill{
    display:inline-flex;
    align-items:center;
    gap:5px;
    font-size:12.5px;
    font-weight:800;
    padding:4px 12px;
    border-radius:999px;
    margin-bottom:14px;
    background:var(--royal-50);
    color:var(--royal-800);
    border:1px solid var(--royal-100);
  }
  .prize-first .prize-rank-pill{
    background:linear-gradient(135deg,#fef3c7,#fde68a);
    color:#92400e;
    border-color:#f59e0b;
  }
  .prize-visual{
    position:relative;
    width:116px;
    height:116px;
    display:flex;
    align-items:center;
    justify-content:center;
    margin-bottom:14px;
  }
  .prize-glow{
    position:absolute;
    inset:6px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(251,191,36,.32) 0%, transparent 70%);
  }
  .prize-first .prize-glow{
    background:radial-gradient(circle, rgba(245,158,11,.42) 0%, transparent 72%);
  }
  .prize-visual img{
    position:relative;
    z-index:2;
    width:104px;
    height:104px;
    object-fit:contain;
    filter:drop-shadow(0 12px 18px rgba(3,47,130,.18));
    transition:transform .3s ease;
  }
  .prize-card:hover .prize-visual img{transform:scale(1.09) translateY(-4px)}
  .prize-title{font-size:20px;font-weight:800;color:var(--royal-900);margin-bottom:8px;line-height:1.25}
  .prize-desc{font-size:15px;color:var(--muted);line-height:1.52}

  .more-prizes{
    margin-top:18px;
    display:flex;
    align-items:center;
    justify-content:center;
    gap:14px;
    text-align:right;
    background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);
    border:1.5px dashed #f59e0b;
    border-radius:18px;
    padding:14px 20px;
    box-shadow:0 8px 22px rgba(245,158,11,.1);
  }
  .more-prizes img{
    width:56px;
    height:56px;
    object-fit:contain;
    flex-shrink:0;
    animation:floatSlow 3.8s ease-in-out infinite;
  }
  .more-prizes-title{font-size:17px;font-weight:800;color:#92400e}
  .more-prizes-sub{font-size:14px;color:#b45309;margin-top:2px}

  /* STEPS */
  .steps{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:18px;
  }
  .step{
    position:relative;
    background:#fff;
    border:1px solid #dbeafe;
    border-radius:22px;
    padding:24px 20px;
    text-align:center;
    box-shadow:var(--shadow-sm);
    transition:transform .24s ease, box-shadow .24s ease, border-color .24s ease;
  }
  .step:hover{
    transform:translateY(-5px);
    box-shadow:var(--shadow-md);
    border-color:#93c5fd;
  }
  .step-num{
    position:absolute;
    top:16px;
    right:16px;
    width:32px;
    height:32px;
    border-radius:50%;
    background:linear-gradient(135deg,var(--royal-800),var(--royal-500));
    color:#fff;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    font-weight:800;
    font-size:15px;
    box-shadow:0 6px 14px rgba(3,67,170,.25);
  }
  .step-art{
    height:92px;
    display:flex;
    align-items:center;
    justify-content:center;
    margin-bottom:14px;
  }
  .step-art img{
    height:84px;
    width:auto;
    object-fit:contain;
    filter:drop-shadow(0 10px 16px rgba(3,47,130,.15));
    transition:transform .25s ease;
  }
  .step:hover .step-art img{transform:scale(1.08)}
  .coins-fan{
    position:relative;
    width:154px;
    height:88px;
    display:flex;
    align-items:center;
    justify-content:center;
  }
  .coins-fan img{
    position:absolute;
    height:66px;
    width:66px;
    transition:transform .28s cubic-bezier(.22,1,.36,1);
  }
  .coins-fan .cf-1{left:8px;transform:rotate(-14deg) translateY(5px);height:58px;width:58px}
  .coins-fan .cf-2{z-index:2;height:74px;width:74px}
  .coins-fan .cf-3{right:8px;transform:rotate(14deg) translateY(5px);height:62px;width:62px}
  .step:hover .coins-fan .cf-1{transform:rotate(-22deg) translate(-8px,-2px) scale(1.06)}
  .step:hover .coins-fan .cf-2{transform:translateY(-8px) scale(1.1)}
  .step:hover .coins-fan .cf-3{transform:rotate(22deg) translate(8px,-2px) scale(1.06)}
  .step h3{font-size:19px;font-weight:800;color:var(--royal-950);margin-bottom:7px}
  .step p{font-size:14.8px;color:var(--muted);line-height:1.55}
  .hl-pill{
    display:inline-block;
    background:var(--gold-100);
    color:#92400e;
    font-weight:800;
    padding:0 7px;
    border-radius:6px;
  }

  /* BONUS BAR */
  .bonus-bar{
    margin-top:20px;
    border-radius:22px;
    padding:20px 24px;
    background:linear-gradient(125deg,#022466 0%,#0343aa 58%,#1d4ed8 100%);
    color:#fff;
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    justify-content:space-between;
    gap:16px;
    box-shadow:0 16px 34px rgba(3,47,130,.22);
    border:1px solid rgba(253,224,71,.35);
  }
  .bonus-title{font-size:18px;font-weight:800;display:flex;align-items:center;gap:8px;color:#fef08a}
  .bonus-sub{font-size:14px;color:#dbeafe;margin-top:2px}
  .bonus-tiers{display:flex;flex-wrap:wrap;gap:10px}
  .tier-chip{
    background:rgba(255,255,255,.12);
    border:1px solid rgba(253,224,71,.48);
    border-radius:14px;
    padding:9px 14px;
    font-size:14.5px;
    font-weight:700;
    color:#fff;
  }
  .tier-chip strong{color:#fde047;font-weight:800}

  /* LEADERBOARDS */
  .lb-grid{
    display:grid;
    grid-template-columns:repeat(2,1fr);
    gap:20px;
  }
  .lb-card{
    padding:0;
    overflow:hidden;
    border:1px solid #dbeafe;
  }
  .lb-head{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:16px 20px;
    background:linear-gradient(135deg,#0343aa 0%,#1d4ed8 100%);
    color:#fff;
  }
  .lb-head h3{font-size:18px;font-weight:800;display:flex;align-items:center;gap:9px}
  .lb-head img{width:28px;height:28px;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,.25))}
  .lb-badge{font-size:12px;font-weight:800;background:rgba(255,255,255,.18);padding:4px 10px;border-radius:999px;color:#fef08a}
  .lb-body{padding:10px 14px 14px}
  .lb-row{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:10px;
    padding:10px 12px;
    border-radius:13px;
    margin-bottom:5px;
    font-size:15.5px;
    transition:background .18s ease;
  }
  .lb-row:last-child{margin-bottom:0}
  .lb-row:hover{background:#f8fafc}
  .lb-row.top-1{background:linear-gradient(90deg,rgba(254,243,199,.72),rgba(255,251,235,.4));border:1px solid rgba(245,158,11,.3)}
  .lb-row.top-2{background:rgba(241,245,249,.75)}
  .lb-row.top-3{background:rgba(255,247,237,.65)}
  .lb-user{display:flex;align-items:center;gap:10px;font-weight:700;color:var(--ink);min-width:0}
  .lb-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .lb-rank{
    width:30px;
    height:30px;
    border-radius:50%;
    background:var(--royal-50);
    color:var(--royal-800);
    font-weight:800;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    font-size:13.5px;
    flex-shrink:0;
  }
  .top-1 .lb-rank{background:linear-gradient(135deg,#fbbf24,#d97706);color:#fff;box-shadow:0 4px 10px rgba(217,119,6,.35)}
  .top-2 .lb-rank{background:linear-gradient(135deg,#94a3b8,#64748b);color:#fff}
  .top-3 .lb-rank{background:linear-gradient(135deg,#d97706,#92400e);color:#fff}
  .lb-val{
    font-weight:800;
    font-size:14.5px;
    color:var(--royal-800);
    background:var(--royal-50);
    padding:5px 12px;
    border-radius:999px;
    white-space:nowrap;
    flex-shrink:0;
  }
  .top-1 .lb-val{background:#fef3c7;color:#92400e}
  .lb-empty{padding:26px 12px;text-align:center;color:#64748b;font-size:15px}

  /* SPONSORS */
  .sponsors-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
    gap:14px;
  }
  .sponsor-card{
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:10px;
    text-decoration:none;
    color:var(--royal-950);
    background:#fff;
    border:1px solid var(--border);
    border-radius:18px;
    padding:18px 14px;
    font-weight:800;
    box-shadow:var(--shadow-sm);
    transition:transform .22s ease, box-shadow .22s ease, border-color .22s ease;
  }
  .sponsor-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-md);border-color:var(--gold-400)}
  .sponsor-card img{max-height:66px;max-width:100%;object-fit:contain}

  /* FINAL CTA BAND */
  .bottom-cta{
    margin-top:38px;
    border-radius:24px;
    padding:28px 24px;
    text-align:center;
    background:linear-gradient(135deg,#0343aa 0%,#1d4ed8 60%,#022466 100%);
    color:#fff;
    box-shadow:0 18px 40px rgba(3,47,130,.22);
    border:1px solid rgba(253,224,71,.28);
  }
  .bottom-cta h2{font-size:clamp(22px,3.2vw,28px);font-weight:800;margin-bottom:8px}
  .bottom-cta p{font-size:15.5px;color:#dbeafe;margin-bottom:18px}

  /* TERMS & FOOTER */
  .terms{
    font-size:13.5px;
    color:#475569;
    line-height:1.75;
    background:#fff;
    border:1px solid var(--border);
    border-radius:18px;
    padding:20px 22px;
    white-space:pre-line;
    box-shadow:var(--shadow-sm);
  }
  .footer{
    text-align:center;
    margin-top:30px;
    padding-top:16px;
    border-top:1px solid #e2e8f0;
    font-size:13px;
    color:#94a3b8;
  }
  .footer a{color:#64748b;text-decoration:none;font-weight:700}
  .footer a:hover{color:var(--royal-800);text-decoration:underline}

  /* REVEAL & KEYFRAMES */
  .reveal{opacity:0;transform:translateY(20px);transition:opacity .65s ease, transform .65s cubic-bezier(.22,1,.36,1)}
  .reveal.is-visible{opacity:1;transform:translateY(0)}

  @keyframes sheen{
    0%,68%{left:-120%}
    100%{left:145%}
  }
  @keyframes pulseDot{
    0%{box-shadow:0 0 0 0 rgba(253,224,71,.75)}
    70%{box-shadow:0 0 0 10px rgba(253,224,71,0)}
    100%{box-shadow:0 0 0 0 rgba(253,224,71,0)}
  }
  @keyframes floatSlow{
    0%,100%{transform:translateY(0)}
    50%{transform:translateY(-9px)}
  }
  @keyframes coinBob{
    0%,100%{transform:translateY(0) rotate(0deg)}
    50%{transform:translateY(-12px) rotate(6deg)}
  }
  @keyframes haloPulse{
    0%,100%{transform:scale(.96);opacity:.8}
    50%{transform:scale(1.06);opacity:1}
  }
  @keyframes popUp{
    0%{opacity:1;transform:translate(-50%,0) scale(.85)}
    100%{opacity:0;transform:translate(-50%,-56px) scale(1.25)}
  }

  /* RESPONSIVE */
  @media (max-width:860px){
    .hero{padding:28px 20px 26px;border-radius:24px}
    .hero-grid{grid-template-columns:1fr;text-align:center;gap:14px}
    .hero-content{text-align:center;order:2}
    .hero-visual{order:1;min-height:220px}
    .hero-lead{margin-inline:auto}
    .ref-banner{margin-inline:auto;text-align:right}
    .hero-actions,.countdown{justify-content:center}
    .mascot-img{width:195px}
    .mascot-halo{width:195px;height:195px}
    .fc-50{width:58px;right:12%}
    .fc-20{width:48px;right:14%;bottom:12px}
    .fc-10{width:48px;left:14%;top:22px}
    .grid-3,.steps,.lb-grid{grid-template-columns:1fr}
    .bonus-bar{justify-content:center;text-align:center}
    .bonus-title{justify-content:center}
    .bonus-tiers{justify-content:center}
  }
  @media (max-width:480px){
    .wrap{padding:14px 12px 48px}
    .cta{width:100%;font-size:17.5px;padding:14px 22px}
    .cd-box{min-width:48px;padding:6px 5px}
    .more-prizes{flex-direction:column;text-align:center}
  }
  @media (prefers-reduced-motion:reduce){
    *,*::before,*::after{animation:none !important;transition:none !important}
    .reveal{opacity:1;transform:none}
  }
</style>
</head>
<body>
<canvas id="confetti-canvas" aria-hidden="true"></canvas>
<div class="wrap">
  <section class="hero">
    <div class="hero-grid">
      <div class="hero-content">
        <div class="hero-badge"><span class="live-dot"></span><span>מבצע ענק בערוץ הלוח</span></div>
        <h1 id="c-title">מבצע האסימונים של ערוץ הלוח</h1>
        <p class="hero-lead">מצרפים חברים לערוץ הלוח, תופסים מטבעות הפתעה על המסך, צוברים אסימונים בארנק האישי — <strong>וזוכים ב-3 פרסים גדולים!</strong></p>
        <div id="ref-banner" class="ref-banner">
          <img src="${ASSETS}/gift.png" alt="מתנת הצטרפות">
          <div>הוזמנת ע״י חבר! התחבר לערוץ הלוח וקרא 3 הודעות כדי לקבל <strong>50 אסימונים</strong> מתנת הצטרפות.</div>
        </div>
        <div class="hero-actions">
          <a id="join-btn" class="cta js-join-link" href="https://haluach.clickgodev.com/">
            <span>הצטרף עכשיו לערוץ הלוח</span>
            <span class="cta-arrow">↗</span>
          </a>
        </div>
        <div id="countdown" class="countdown"></div>
      </div>
      <div class="hero-visual">
        <div class="mascot-halo"></div>
        <img class="mascot-img" src="${ASSETS}/mascot.png" alt="דמות ערוץ הלוח">
        <img class="float-coin fc-50" src="${ASSETS}/coin50.png" alt="מטבע 50" data-val="+50" title="תפוס 50 אסימונים!">
        <img class="float-coin fc-20" src="${ASSETS}/coin20.png" alt="מטבע 20" data-val="+20" title="תפוס 20 אסימונים!">
        <img class="float-coin fc-10" src="${ASSETS}/coin10.png" alt="מטבע 10" data-val="+10" title="תפוס 10 אסימונים!">
      </div>
    </div>
  </section>

  <section class="sec reveal">
    <div class="sec-head">
      <div class="sec-kicker">הזדמנות לזכות בגדול</div>
      <h2 class="sec-title">🏆 3 הפרסים הגדולים</h2>
      <p class="sec-sub">צוברים אסימונים, עולים לראש הטבלה ונכנסים למרוץ לפרסים השווים של ערוץ הלוח</p>
    </div>
    <div id="prizes-grid" class="grid-3">
      <div class="card prize-card"><div class="prize-desc">טוען פרסים...</div></div>
    </div>
    <div class="more-prizes">
      <img src="${ASSETS}/gift.png" alt="הפתעות נוספות" loading="lazy">
      <div>
        <div class="more-prizes-title">✨ פרסים נוספים ייחשפו בקרוב!</div>
        <div class="more-prizes-sub">הישארו מחוברים לערוץ הלוח — שווה לצבור אסימונים כבר מהיום.</div>
      </div>
    </div>
  </section>

  <section class="sec reveal">
    <div class="sec-head">
      <div class="sec-kicker">פשוט, מהיר ומשתלם</div>
      <h2 class="sec-title">🪙 איך צוברים אסימונים?</h2>
      <p class="sec-sub">3 דרכים קלות למלא את הארנק האישי שלכם באסימונים בכל יום</p>
    </div>
    <div class="steps">
      <div class="step">
        <div class="step-num">1</div>
        <div class="step-art"><img src="${ASSETS}/wallet.png" alt="ארנק אישי" loading="lazy"></div>
        <h3>קישור אישי בארנק</h3>
        <p>מתחברים לערוץ הלוח, פותחים את תפריט הפרופיל ומעתיקים את הקישור האישי שלכם לשיתוף.</p>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <div class="step-art"><img src="${ASSETS}/gift.png" alt="מתנת חבר מביא חבר" loading="lazy"></div>
        <h3>+100 אסימונים על כל חבר</h3>
        <p>כל חבר חדש שמצטרף מהקישור שלכם וקורא 3 הודעות מזכה אתכם ב-<span class="hl-pill">100 אסימונים</span> ואותו ב-<span class="hl-pill">50 אסימונים</span>!</p>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <div class="step-art">
          <div class="coins-fan">
            <img class="cf-1" src="${ASSETS}/coin10.png" alt="10 אסימונים" loading="lazy">
            <img class="cf-2" src="${ASSETS}/coin50.png" alt="50 אסימונים" loading="lazy">
            <img class="cf-3" src="${ASSETS}/coin20.png" alt="20 אסימונים" loading="lazy">
          </div>
        </div>
        <h3>תופסים מטבעות על המסך</h3>
        <p>מדי פעם קופצים בערוץ מטבעות של <strong>10, 20 ו-50 אסימונים</strong> ל-30 שניות — לוחצים ותופסים!</p>
      </div>
    </div>
    <div class="bonus-bar">
      <div>
        <div class="bonus-title">🔥 בונוס יומי למצטיינים!</div>
        <div class="bonus-sub">מצרפים חברים בקצב מהיר ומקבלים זינוק מיידי באסימונים</div>
      </div>
      <div class="bonus-tiers">
        <div class="tier-chip">10 חברים ב-24 שעות ← <strong>+100 אסימונים</strong></div>
        <div class="tier-chip">20 חברים ב-24 שעות ← <strong>+300 אסימונים</strong></div>
      </div>
    </div>
  </section>

  <section class="sec reveal">
    <div class="sec-head">
      <div class="sec-kicker">מתעדכן בזמן אמת</div>
      <h2 class="sec-title">📊 טבלת המובילים (טופ 10)</h2>
    </div>
    <div class="lb-grid">
      <div class="card lb-card">
        <div class="lb-head">
          <h3><img src="${ASSETS}/coin50.png" alt="" loading="lazy"><span>מובילי האסימונים</span></h3>
          <span class="lb-badge">TOP 10</span>
        </div>
        <div id="lb-coins" class="lb-body"><div class="lb-empty">טוען נתונים...</div></div>
      </div>
      <div class="card lb-card">
        <div class="lb-head">
          <h3><img src="${ASSETS}/gift.png" alt="" loading="lazy"><span>מצרפי החודש</span></h3>
          <span class="lb-badge">TOP 10</span>
        </div>
        <div id="lb-refs" class="lb-body"><div class="lb-empty">טוען נתונים...</div></div>
      </div>
    </div>
  </section>

  <section class="sec reveal" id="sponsors-sec" style="display:none">
    <div class="sec-head">
      <div class="sec-kicker">שותפים להצלחה</div>
      <h2 class="sec-title">🤝 נותני החסות שלנו</h2>
    </div>
    <div id="sponsors-grid" class="sponsors-grid"></div>
  </section>

  <section class="bottom-cta reveal">
    <h2>מוכנים להתחיל לצבור אסימונים?</h2>
    <p>הצטרפו עכשיו לערוץ הלוח, קבלו את הקישור האישי שלכם והתחילו לטפס לראש הטבלה!</p>
    <a class="cta js-join-link" href="https://haluach.clickgodev.com/">
      <span>כניסה לערוץ הלוח עכשיו</span>
      <span class="cta-arrow">↗</span>
    </a>
  </section>

  <section class="sec reveal">
    <div class="sec-head">
      <h2 class="sec-title" style="font-size:22px">📜 תקנון המבצע</h2>
    </div>
    <div id="terms-box" class="terms"></div>
  </section>

  <div class="footer">ערוץ הלוח · <a href="/admin">כניסת מנהלים</a></div>
</div>
<script>
const SB_URL = '${SB_URL}';
const SB_KEY = '${SB_KEY}';
const ASSETS = '${ASSETS}';
const TROPHIES = [ASSETS + '/trophy1.png', ASSETS + '/trophy2.png', ASSETS + '/trophy3.png'];
const RANK_LABELS = ['מקום 1 · הפרס הגדול', 'מקום 2', 'מקום 3'];

const params = new URLSearchParams(location.search);
const ref = (params.get('ref') || '').trim().toUpperCase();
if (ref) {
  document.getElementById('ref-banner').style.display = 'flex';
  const joinUrl = 'https://haluach.clickgodev.com/?ref=' + encodeURIComponent(ref);
  document.querySelectorAll('.js-join-link').forEach(function(el){ el.href = joinUrl; });
}

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

function startCountdown(endIso){
  const el = document.getElementById('countdown');
  const target = Date.parse(endIso);
  if (!target || isNaN(target)) return;
  function tick(){
    const diff = target - Date.now();
    if (diff <= 0) {
      el.innerHTML = '<span class="cd-ended">המבצע הסתיים</span>';
      return false;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = function(n){ return n < 10 ? '0' + n : String(n); };
    el.innerHTML =
      '<span class="cd-label">⏳ זמן לסיום המבצע:</span>' +
      '<div class="cd-boxes">' +
        '<div class="cd-box"><span class="cd-num">' + d + '</span><span class="cd-unit">ימים</span></div>' +
        '<div class="cd-box"><span class="cd-num">' + pad(h) + '</span><span class="cd-unit">שעות</span></div>' +
        '<div class="cd-box"><span class="cd-num">' + pad(m) + '</span><span class="cd-unit">דקות</span></div>' +
        '<div class="cd-box"><span class="cd-num">' + pad(s) + '</span><span class="cd-unit">שניות</span></div>' +
      '</div>';
    return true;
  }
  if (tick()) {
    const timer = setInterval(function(){ if (!tick()) clearInterval(timer); }, 1000);
  }
}

document.querySelectorAll('.float-coin').forEach(function(coin){
  coin.addEventListener('click', function(e){
    const pop = document.createElement('div');
    pop.className = 'coin-pop';
    pop.textContent = (coin.getAttribute('data-val') || '+10') + ' 🪙';
    pop.style.left = e.clientX + 'px';
    pop.style.top = e.clientY + 'px';
    document.body.appendChild(pop);
    setTimeout(function(){ pop.remove(); }, 920);
  });
});

(function initReveal(){
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }
  const io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function(el){ io.observe(el); });
})();

(function initConfetti(){
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const colors = ['#fde047', '#f59e0b', '#2563eb', '#60a5fa', '#ffffff'];
  const pieces = [];
  for (let i = 0; i < 42; i++) {
    pieces.push({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.6,
      r: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.8 + Math.random() * 2.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      color: colors[i % colors.length]
    });
  }
  const start = Date.now();
  function draw(){
    const elapsed = Date.now() - start;
    if (elapsed > 3200) {
      ctx.clearRect(0, 0, w, h);
      canvas.remove();
      return;
    }
    const alpha = elapsed > 2200 ? Math.max(0, 1 - (elapsed - 2200) / 1000) : 0.85;
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = alpha;
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

fetch(SB_URL + '/rest/v1/rpc/campaign_public_state', {
  method: 'POST',
  headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify({})
}).then(function(r){ return r.json(); }).then(function(d){
  const s = d.settings || {};
  const cur = s.currency_name || 'אסימונים';
  if (s.title) {
    document.getElementById('c-title').textContent = s.title;
    document.title = s.title;
  }
  if (s.end_date) {
    startCountdown(s.end_date);
  }
  const prizes = Array.isArray(s.prizes) ? s.prizes : [];
  document.getElementById('prizes-grid').innerHTML = prizes.length
    ? prizes.map(function(p, idx){
        const imgSrc = TROPHIES[idx] || TROPHIES[2];
        const label = RANK_LABELS[idx] || ('פרס ' + (idx + 1));
        return '<div class="card prize-card' + (idx === 0 ? ' prize-first' : '') + '">' +
          '<div class="prize-rank-pill">' + esc(label) + '</div>' +
          '<div class="prize-visual"><div class="prize-glow"></div><img src="' + imgSrc + '" alt="' + esc(p.title || '') + '" loading="lazy"></div>' +
          '<div class="prize-title">' + esc(p.title) + '</div>' +
          '<div class="prize-desc">' + esc(p.desc) + '</div>' +
        '</div>';
      }).join('')
    : '<div class="card prize-card"><div class="prize-desc">הפרסים ייחשפו בקרוב!</div></div>';

  const coinsArr = Array.isArray(d.top_coins) ? d.top_coins : [];
  document.getElementById('lb-coins').innerHTML = coinsArr.length
    ? coinsArr.map(function(u, i){
        const topCls = i < 3 ? ' top-' + (i + 1) : '';
        return '<div class="lb-row' + topCls + '">' +
          '<div class="lb-user"><span class="lb-rank">' + (i + 1) + '</span><span class="lb-name">' + esc(u.name) + '</span></div>' +
          '<div class="lb-val">' + Number(u.coins).toLocaleString('he-IL') + ' ' + esc(cur) + '</div>' +
        '</div>';
      }).join('')
    : '<div class="lb-empty">עדיין אין משתתפים – היו הראשונים!</div>';

  const refsArr = Array.isArray(d.top_refs) ? d.top_refs : [];
  document.getElementById('lb-refs').innerHTML = refsArr.length
    ? refsArr.map(function(u, i){
        const topCls = i < 3 ? ' top-' + (i + 1) : '';
        return '<div class="lb-row' + topCls + '">' +
          '<div class="lb-user"><span class="lb-rank">' + (i + 1) + '</span><span class="lb-name">' + esc(u.name) + '</span></div>' +
          '<div class="lb-val">' + Number(u.referrals_count).toLocaleString('he-IL') + ' חברים</div>' +
        '</div>';
      }).join('')
    : '<div class="lb-empty">עדיין אין צירופים – התחילו לשתף!</div>';

  const sponsors = Array.isArray(s.sponsors) ? s.sponsors : [];
  if (sponsors.length) {
    document.getElementById('sponsors-sec').style.display = 'block';
    document.getElementById('sponsors-grid').innerHTML = sponsors.map(function(sp){
      return '<a class="sponsor-card" href="' + esc(sp.link_url || '#') + '" target="_blank" rel="noopener">' +
        (sp.image_url ? '<img src="' + esc(sp.image_url) + '" alt="' + esc(sp.name || '') + '" loading="lazy">' : '') +
        '<span>' + esc(sp.name) + '</span></a>';
    }).join('');
  }
  document.getElementById('terms-box').textContent = s.terms_text || '';
}).catch(function(){
  document.getElementById('lb-coins').innerHTML = '<div class="lb-empty">לא ניתן לטעון כרגע את הטבלה</div>';
  document.getElementById('lb-refs').innerHTML = '<div class="lb-empty">לא ניתן לטעון כרגע את הטבלה</div>';
});
</script>
</body>
</html>`;

const ADMIN_HTML = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>לוח בקרה למנהל – מבצע ערוץ הלוח</title>
<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Assistant,system-ui,sans-serif;background:#f1f5f9;color:#0f172a;padding:20px 14px 60px}
  .wrap{max-width:980px;margin:0 auto}
  .hdr{display:flex;align-items:center;justify-content:space-between;background:#0343aa;color:#fff;padding:16px 20px;border-radius:16px;margin-bottom:18px}
  .hdr h1{font-size:21px;font-weight:800}
  .card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px;margin-bottom:16px;box-shadow:0 4px 14px rgba(15,23,42,.04)}
  .card h2{font-size:18px;font-weight:800;color:#0343aa;margin-bottom:12px}
  label{display:block;font-size:13.5px;font-weight:700;color:#334155;margin:8px 0 4px}
  input,select,textarea{width:100%;padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;font-family:inherit;font-size:14px}
  .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 18px;border:0;border-radius:10px;background:#0343aa;color:#fff;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;margin-top:10px}
  .btn:hover{background:#1d4ed8}
  .btn-gold{background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff}
  .btn-red{background:#dc2626;padding:5px 10px;font-size:12px;margin-top:0}
  .btn-gray{background:#64748b;padding:5px 10px;font-size:12px;margin-top:0}
  table{width:100%;border-collapse:collapse;font-size:13.5px}
  th,td{padding:8px;border-bottom:1px solid #e2e8f0;text-align:right}
  th{background:#f8fafc;color:#475569;font-weight:800}
  .msg{padding:10px 14px;border-radius:10px;margin-bottom:12px;font-weight:700;display:none}
  .msg.ok{display:block;background:#dcfce7;color:#166534}
  .msg.err{display:block;background:#fee2e2;color:#991b1b}
  #login-box{max-width:380px;margin:70px auto;text-align:center}
  #app{display:none}
</style>
</head>
<body>
<div class="wrap">
  <div id="login-box" class="card">
    <h2>🔐 כניסה ללוח הבקרה של מנהל הערוץ</h2>
    <label>סיסמת מנהל</label>
    <input id="pin-input" type="password" placeholder="הכנס סיסמת מנהל">
    <button class="btn" style="width:100%" onclick="doLogin()">כניסה</button>
    <div id="login-err" class="msg err" style="margin-top:10px"></div>
  </div>

  <div id="app">
    <div class="hdr">
      <h1>לוח בקרה – מבצע האסימונים והסקרים</h1>
      <button class="btn btn-gray" onclick="loadDash()">↻ רענן נתונים</button>
    </div>
    <div id="status-msg" class="msg"></div>

    <div class="card">
      <h2>🪙 שחרור מטבעות למסך עכשיו (Coin Drop)</h2>
      <div class="row">
        <div><label>שווי המטבעות על המסך (מופרד בפסיקים)</label><input id="d-coins" value="10, 20, 50"></div>
        <div><label>מצב תפיסה</label><select id="d-mode"><option value="all">אפשר לתפוס את כל המטבעות</option><option value="single">אפשר לתפוס רק מטבע אחד</option></select></div>
        <div><label>משך הצגה (שניות)</label><input id="d-dur" type="number" value="30"></div>
        <div><label>מקסימום תופסים</label><input id="d-max" type="number" value="500"></div>
      </div>
      <button class="btn btn-gold" onclick="launchDrop()">🚀 שחרר מטבעות למסך עכשיו!</button>
    </div>

    <div class="card">
      <h2>📊 ניהול סקרים אמיתיים</h2>
      <div class="row">
        <div><label>שאלת הסקר</label><input id="p-q" placeholder="לדוגמה: איזה תוכן הכי אהבתם השבוע?"></div>
        <div><label>תשובות (שורה לכל תשובה)</label><textarea id="p-opts" rows="3" placeholder="אפשרות 1&#10;אפשרות 2&#10;אפשרות 3"></textarea></div>
        <div><label>בונוס אסימונים למצביע (0 = ללא)</label><input id="p-rew" type="number" value="0"></div>
      </div>
      <button class="btn" onclick="createPoll()">+ צור סקר חדש</button>
      <div id="polls-list" style="margin-top:14px"></div>
    </div>

    <div class="card">
      <h2>⚙️ הגדרות מבצע, פרסים וחסויות</h2>
      <div class="row">
        <div><label>שם המבצע</label><input id="s-title"></div>
        <div><label>שם המטבע/אסימון</label><input id="s-cur"></div>
        <div><label>תאריך סיום</label><input id="s-end" type="date"></div>
        <div><label>שחרור מטבעות אוטומטי</label><select id="s-auto"><option value="false">כבוי (ידני בלבד)</option><option value="true">פעיל</option></select></div>
      </div>
      <label>3 הפרסים הגדולים (JSON)</label>
      <textarea id="s-prizes" rows="4" dir="ltr"></textarea>
      <label>נותני חסות (JSON: [{"name":"שם","image_url":"קישור לתמונה","link_url":"קישור לאתר"}])</label>
      <textarea id="s-sponsors" rows="3" dir="ltr"></textarea>
      <label>תקנון המבצע</label>
      <textarea id="s-terms" rows="3"></textarea>
      <button class="btn" onclick="saveSettings()">💾 שמור הגדרות</button>
    </div>

    <div class="card">
      <h2>🏆 מובילים מלא (כולל אימייל ליצירת קשר)</h2>
      <div style="overflow-x:auto"><table id="tbl-users"><thead><tr><th>#</th><th>שם</th><th>אימייל</th><th>קוד</th><th>אסימונים</th><th>צירופים</th></tr></thead><tbody></tbody></table></div>
    </div>

    <div class="card">
      <h2>🔍 יומן צירופים (לאימות זוכים ומניעת רמאויות)</h2>
      <div style="overflow-x:auto"><table id="tbl-refs"><thead><tr><th>מזמין</th><th>מצטרף חדש</th><th>אימייל</th><th>סטטוס</th><th>פעולה</th></tr></thead><tbody></tbody></table></div>
    </div>
  </div>
</div>
<script>
const SB_URL = '${SB_URL}';
const SB_KEY = '${SB_KEY}';
let PIN = sessionStorage.getItem('hl_admin_pin') || '';
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function flash(txt, ok=true){const m=document.getElementById('status-msg');m.className='msg '+(ok?'ok':'err');m.textContent=txt;setTimeout(()=>{m.className='msg';},3500);}
async function rpcAdmin(action, payload={}){
  const r = await fetch(SB_URL + '/rest/v1/rpc/campaign_admin_action', {
    method:'POST',
    headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'},
    body: JSON.stringify({ p_pin: PIN, p_action: action, p_payload: payload })
  });
  return await r.json();
}
async function doLogin(){
  PIN = document.getElementById('pin-input').value.trim();
  const res = await rpcAdmin('dashboard');
  if (!res.ok) { const e=document.getElementById('login-err'); e.style.display='block'; e.textContent=res.error||'שגיאה'; return; }
  sessionStorage.setItem('hl_admin_pin', PIN);
  document.getElementById('login-box').style.display='none';
  document.getElementById('app').style.display='block';
  renderDash(res);
}
async function loadDash(){ const res = await rpcAdmin('dashboard'); if (res.ok) renderDash(res); }
function renderDash(d){
  const s = d.settings || {};
  document.getElementById('s-title').value = s.title || '';
  document.getElementById('s-cur').value = s.currency_name || '';
  document.getElementById('s-end').value = (s.end_date || '').slice(0,10);
  document.getElementById('s-auto').value = String(!!s.auto_drop_enabled);
  document.getElementById('s-prizes').value = JSON.stringify(s.prizes || [], null, 2);
  document.getElementById('s-sponsors').value = JSON.stringify(s.sponsors || [], null, 2);
  document.getElementById('s-terms').value = s.terms_text || '';

  document.querySelector('#tbl-users tbody').innerHTML = (d.top_users||[]).map((u,i)=>
    '<tr><td>'+(i+1)+'</td><td>'+esc(u.display_name)+'</td><td>'+esc(u.email)+'</td><td>'+esc(u.ref_code)+'</td><td><b>'+u.coins+'</b></td><td>'+u.referrals_count+'</td></tr>'
  ).join('');

  document.querySelector('#tbl-refs tbody').innerHTML = (d.referrals||[]).map(r=>
    '<tr><td>'+esc(r.referrer_name||r.referrer_id)+'</td><td>'+esc(r.referred_name)+'</td><td>'+esc(r.referred_email)+'</td><td>'+esc(r.status)+'</td><td>'+
    (r.status==='verified'?'<button class="btn btn-red" onclick="rejectRef('+r.id+')">פסול</button>':'')+'</td></tr>'
  ).join('');

  document.getElementById('polls-list').innerHTML = (d.polls||[]).map(p=>{
    const total = Number(p.total_votes||0) || 1;
    const opts = (p.options||[]).map((o,i)=>{
      const c = (p.counts&&p.counts[i])||0;
      return esc(o)+' ('+c+' קולות, '+Math.round(c*100/total)+'%)';
    }).join(' · ');
    return '<div style="padding:10px;border:1px solid #e2e8f0;border-radius:10px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:10px">'+
      '<div><b>'+esc(p.question)+'</b> ('+(p.is_active?'פעיל':'סגור')+', סה״כ '+Number(p.total_votes||0)+' הצבעות)<div style="font-size:12.5px;color:#475569;margin-top:4px">'+opts+'</div></div>'+
      '<div style="display:flex;gap:6px"><button class="btn btn-gray" onclick="togglePoll('+p.id+')">'+(p.is_active?'סגור':'הפעל')+'</button><button class="btn btn-red" onclick="delPoll('+p.id+')">מחק</button></div></div>';
  }).join('');
}
async function launchDrop(){
  const coins = document.getElementById('d-coins').value.split(',').map(x=>parseInt(x.trim(),10)).filter(n=>n>0);
  const res = await rpcAdmin('launch_drop', {
    coins: coins.length ? coins : [10,20,50],
    catch_mode: document.getElementById('d-mode').value,
    duration_sec: parseInt(document.getElementById('d-dur').value,10) || 30,
    max_claims: parseInt(document.getElementById('d-max').value,10) || 500
  });
  flash(res.ok ? 'המטבעות שוחררו למסך בהצלחה!' : (res.error||'שגיאה'), res.ok);
}
async function createPoll(){
  const q = document.getElementById('p-q').value.trim();
  const opts = document.getElementById('p-opts').value.split('\\n').map(x=>x.trim()).filter(Boolean);
  if (!q || opts.length < 2) return flash('יש להזין שאלה ולפחות 2 תשובות', false);
  const res = await rpcAdmin('create_poll', { question: q, options: opts, reward_coins: parseInt(document.getElementById('p-rew').value,10)||0 });
  if (res.ok) { document.getElementById('p-q').value=''; document.getElementById('p-opts').value=''; flash('הסקר נוצר ופעיל!'); loadDash(); }
}
async function togglePoll(id){ await rpcAdmin('toggle_poll', { id }); loadDash(); }
async function delPoll(id){ if(confirm('למחוק סקר זה?')){ await rpcAdmin('delete_poll', { id }); loadDash(); } }
async function rejectRef(id){ if(confirm('לפסול צירוף זה ולהפחית אסימונים?')){ await rpcAdmin('reject_referral', { id }); loadDash(); } }
async function saveSettings(){
  try {
    const res = await rpcAdmin('update_settings', {
      title: document.getElementById('s-title').value.trim(),
      currency_name: document.getElementById('s-cur').value.trim(),
      end_date: document.getElementById('s-end').value ? (document.getElementById('s-end').value + 'T23:59:59Z') : null,
      auto_drop_enabled: document.getElementById('s-auto').value === 'true',
      prizes: JSON.parse(document.getElementById('s-prizes').value || '[]'),
      sponsors: JSON.parse(document.getElementById('s-sponsors').value || '[]'),
      terms_text: document.getElementById('s-terms').value
    });
    flash(res.ok ? 'ההגדרות נשמרו בהצלחה!' : (res.error||'שגיאה'), res.ok);
  } catch (e) { flash('שגיאה במבנה ה-JSON של הפרסים/חסויות', false); }
}
if (PIN) { document.getElementById('pin-input').value = PIN; doLogin(); }
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const html = url.pathname.startsWith('/admin') ? ADMIN_HTML : LANDING_HTML;
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' }
    });
  }
};