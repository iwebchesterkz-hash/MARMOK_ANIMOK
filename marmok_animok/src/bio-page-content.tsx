'use client';

import {useState} from "react";

const TG_CHANNEL_URL = 'https://t.me/marmok_animok';
const YT_CHANNEL_URL = 'https://youtube.com/@marmok_animok';
const CONTACT_EMAIL = 'marmok.animok@gmail.com'; // Укажи свой актуальный email
const LOGO = "icon.jpg"


// Параметры снежинок
const SNOWFLAKES = [
    { left: '4%', size: 4, duration: 11, delay: 0, opacity: 0.7 },
    { left: '11%', size: 6, duration: 14, delay: 2, opacity: 0.5 },
    { left: '18%', size: 3, duration: 9, delay: 4, opacity: 0.8 },
    { left: '25%', size: 5, duration: 13, delay: 1, opacity: 0.6 },
    { left: '33%', size: 7, duration: 16, delay: 5, opacity: 0.4 },
    { left: '41%', size: 4, duration: 10, delay: 3, opacity: 0.75 },
    { left: '48%', size: 6, duration: 15, delay: 6, opacity: 0.5 },
    { left: '55%', size: 3, duration: 9.5, delay: 1.5, opacity: 0.85 },
    { left: '63%', size: 5, duration: 12.5, delay: 4.5, opacity: 0.65 },
    { left: '70%', size: 7, duration: 17, delay: 2.5, opacity: 0.35 },
    { left: '77%', size: 4, duration: 11.5, delay: 5.5, opacity: 0.7 },
    { left: '84%', size: 6, duration: 14.5, delay: 0.5, opacity: 0.55 },
    { left: '91%', size: 3, duration: 10.5, delay: 3.5, opacity: 0.8 },
    { left: '96%', size: 5, duration: 13.5, delay: 6.5, opacity: 0.6 },
    { left: '15%', size: 4, duration: 12, delay: 7, opacity: 0.65 },
    { left: '37%', size: 5, duration: 14, delay: 8, opacity: 0.5 },
    { left: '60%', size: 4, duration: 11, delay: 7.5, opacity: 0.75 },
    { left: '81%', size: 6, duration: 15.5, delay: 8.5, opacity: 0.45 },
];

export default function BioPage() {
    const [copied, setCopied] = useState(false);

    async function handleCopyEmail() {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback, если буфер обмена недоступен
        }
    }

    return (
        <main className="relative min-h-dvh text-white flex justify-center px-4 py-8 overflow-x-hidden selection:bg-amber-400 selection:text-black">
            <style jsx>{`
        /* Анимация переливающегося градиента */
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animated-gradient-bg {
          background: linear-gradient(
            -45deg,
            #090a10,
            #1e1035,
            #2c0e26,
            #0c223a,
            #130b24
          );
          background-size: 400% 400%;
          animation: gradientShift 14s ease infinite;
        }

        /* Анимация падения снега */
        @keyframes snowfall {
          0% {
            transform: translate3d(0, -20px, 0);
          }
          50% {
            transform: translate3d(18px, 50vh, 0);
          }
          100% {
            transform: translate3d(-12px, 105vh, 0);
          }
        }

        .snowflake {
          position: absolute;
          top: -20px;
          border-radius: 9999px;
          background: radial-gradient(circle, #ffffff 40%, rgba(255, 255, 255, 0.2) 100%);
          box-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
      `}</style>

            {/* Анимированный градиент + световые пятна + снег */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none animated-gradient-bg">
                {/* Мягкие плавающие блики поверх градиента */}
                <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#ff2a5f]/25 blur-[90px] animate-pulse" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#24A1DE]/25 blur-[90px] animate-pulse [animation-delay:2s]" />

                {/* Слой снежинок */}
                {SNOWFLAKES.map((flake, idx) => (
                    <span
                        key={idx}
                        className="snowflake"
                        style={{
                            left: flake.left,
                            width: `${flake.size}px`,
                            height: `${flake.size}px`,
                            opacity: flake.opacity,
                            animationDuration: `${flake.duration}s`,
                            animationDelay: `-${flake.delay}s`,
                        }}
                    />
                ))}
            </div>

            <div className="w-full max-w-[440px] flex flex-col items-center">
                {/* Аватарка с левитацией */}
                <div className="relative w-28 h-28 mb-4 animate-[bounce_4s_ease-in-out_infinite]">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#ff2a5f] via-amber-400 to-[#24A1DE] animate-spin [animation-duration:6s]" />
                    <img
                        src={LOGO}
                        alt="Мармок анимок"
                        className="relative z-10 w-full h-full rounded-full object-cover border-[3px] border-[#090a10] bg-[#181b2a]"
                    />
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 bg-gradient-to-r from-[#ff2a5f] to-orange-500 text-[11px] font-extrabold px-3 py-0.5 rounded-full whitespace-nowrap shadow-lg shadow-rose-500/40 tracking-wide">
            2D АНИМАЦИЯ
          </span>
                </div>

                {/* Заголовок */}
                <h1 className="text-2xl font-black tracking-tight text-center mb-1.5">
                    Мармок Анимок
                </h1>
                <p className="text-sm text-slate-300 text-center leading-relaxed mb-6 max-w-[360px]">
                    МАРМОК АНИМОК — авторская юмористическая анимация по мотивам видео и игровых приключений Мармока!
                    <br /> Выбирай площадку или пиши на почту 👇
                </p>

                {/* Кнопки площадок */}
                <div className="w-full flex flex-col gap-3 mb-7">
                    <a
                        href={TG_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden flex items-center justify-between w-full p-4 rounded-2xl bg-gradient-to-r from-[#24A1DE] to-[#197eb3] border border-sky-300/40 shadow-lg shadow-sky-500/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                ✈️
              </span>
                            <div>
                                <span className="block font-extrabold text-[15px]">Telegram-канал</span>
                                <span className="block text-xs text-white/80">
                  Эксклюзивы, бэкстейджи и голосования
                </span>
                            </div>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-sm font-bold transition-transform group-hover:translate-x-0.5">
              →
            </span>
                    </a>

                    <a
                        href={YT_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between w-full p-4 rounded-2xl bg-[#181b2a]/70 backdrop-blur-md border border-white/15 hover:border-rose-500/50 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-rose-500/15 flex items-center justify-center text-xl">
                ▶️
              </span>
                            <div>
                                <span className="block font-extrabold text-[15px]">YouTube-канал</span>
                                <span className="block text-xs text-slate-300">
                  Полные выпуски и сборники в HD
                </span>
                            </div>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold transition-transform group-hover:translate-x-0.5">
              →
            </span>
                    </a>
                </div>

                {/* Блок связи по Email */}
                <section className="w-full rounded-3xl bg-[#181b2a]/70 backdrop-blur-xl border border-white/15 p-5 shadow-2xl">
                    <div className="flex items-center justify-between mb-2">
                        <h2 className="text-[17px] font-extrabold">✉️ Написать мне</h2>
                        <span className="text-[11px] font-bold text-slate-200 bg-white/10 px-2.5 py-1 rounded-lg">
              Сотрудничество и идеи
            </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        По любым вопросам, коллаборациям и предложениям пиши на электронную почту:
                    </p>

                    <div className="flex items-center gap-2">
                        <a
                            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Вопрос / предложение с сайта')}`}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:brightness-105 active:scale-[0.98] transition"
                        >
                            <span>Написать на Email</span>
                            <span>↗</span>
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            title="Скопировать адрес"
                            className="py-3.5 px-3.5 rounded-xl bg-[#0b0d16]/80 border border-white/15 hover:border-amber-400/50 text-xs font-bold text-slate-200 active:scale-[0.98] transition whitespace-nowrap"
                        >
                            {copied ? '✅ Скопировано' : '📋 Копия'}
                        </button>
                    </div>

                    <p className="text-center text-[11px] text-slate-400 mt-3 select-all">
                        {CONTACT_EMAIL}
                    </p>
                </section>
            </div>
        </main>
    );
}
