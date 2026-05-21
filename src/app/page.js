export default function PlayTimeLanding() {
  const games = [
    'EA FC 25',
    'Spider‑Man 2',
    'Mortal Kombat 1',
    'God of War Ragnarok',
    'UFC 5',
    'Call of Duty'
  ]

  const tariffs = [
    { title: '1 сутки', price: '1500₽', text: 'Идеально попробовать PS5' },
    { title: '2 дня', price: '3500₽', text: 'Пятница — воскресенье' },
    { title: '3 дня', price: '6900₽', text: 'Максимум выгоды' },
    { title: '5 дней', price: '6900₽', text: 'Максимум выгоды' },
    { title: 'Неделя', price: '6900₽', text: 'Максимум выгоды' },
    { title: 'Месяц', price: '6900₽', text: 'Максимум выгоды' },
  ]

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white font-sans overflow-hidden">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0D12]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl border border-white/20 flex items-center justify-center bg-[#151922]">
              <span className="text-xl font-black">P</span>
            </div>
            <div>
              <div className="font-black text-xl tracking-wide">PLAY TIME</div>
              <div className="text-xs text-white/50">Прокат PlayStation 5</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#tariffs" className="hover:text-white transition">Тарифы</a>
            <a href="#games" className="hover:text-white transition">Игры</a>
            <a href="#how" className="hover:text-white transition">Как это работает</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </nav>

          <button className="px-5 py-3 rounded-2xl bg-[#ff2f92] hover:scale-105 transition font-bold shadow-[0_0_30px_rgba(255,47,146,0.35)]">
            Арендовать
          </button>
        </div>
      </header>

      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#151922] border border-white/10 mb-6 text-sm text-white/70">
            <div className="w-2 h-2 rounded-full bg-[#00D26A] animate-pulse"></div>
            Сегодня доступно 7 консолей
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] mb-6">
            PS5
            <br />
            С ДОСТАВКОЙ
            <br />
            ЗА 1 ЧАС
          </h1>

          <p className="text-white/70 text-lg leading-relaxed max-w-xl mb-8">
            Играй в топовые эксклюзивы без покупки консоли. Игры уже установлены,
            два DualSense входят в комплект.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button className="px-7 py-4 rounded-2xl bg-[#13c9e8] text-black font-black hover:scale-105 transition shadow-[0_0_40px_rgba(19,201,232,0.35)]">
              Взять в аренду
            </button>

            <div>
              <div className="text-4xl font-black">от 1500₽</div>
              <div className="text-white/50 text-sm">за сутки</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-lg">
            {[
              'Игры включены',
              'Поддержка 24/7',
              'Без скрытых платежей',
              'Быстрая доставка'
            ].map((item) => (
              <div
                key={item}
                className="bg-[#151922] border border-white/10 rounded-2xl px-4 py-4 text-sm text-white/80"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute w-[420px] h-[420px] rounded-full bg-[#13c9e8]/20 blur-3xl"></div>
          <div className="absolute w-[320px] h-[320px] rounded-full bg-[#ff2f92]/20 blur-3xl right-10 bottom-0"></div>

          <div className="relative bg-[#151922] border border-white/10 rounded-[40px] p-10 w-full max-w-xl shadow-2xl">
            <div className="aspect-[4/3] rounded-[30px] bg-gradient-to-br from-[#13c9e8]/20 to-[#ff2f92]/20 border border-white/10 flex items-center justify-center text-center">
              <div>
                <div className="text-8xl mb-4">🎮</div>
                <div className="text-3xl font-black">PLAY TIME</div>
                <div className="text-white/60 mt-2">Прокат PlayStation 5 в Томске</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-[#0B0D12] rounded-2xl p-4 border border-white/10">
                <div className="text-white/50 text-xs mb-2">VK</div>
                <div className="font-bold text-sm">playtime_70</div>
              </div>

              <div className="bg-[#0B0D12] rounded-2xl p-4 border border-white/10">
                <div className="text-white/50 text-xs mb-2">Telegram</div>
                <div className="font-bold text-sm">@playtime70</div>
              </div>

              <div className="bg-[#0B0D12] rounded-2xl p-4 border border-white/10">
                <div className="text-white/50 text-xs mb-2">Телефон</div>
                <div className="font-bold text-sm">+7 923 346‑18‑63</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tariffs" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-[#13c9e8] font-bold mb-3">ТАРИФЫ</div>
            <h2 className="text-4xl md:text-5xl font-black">Выбери формат игры</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tariffs.map((tariff) => (
            <div
              key={tariff.title}
              className="bg-[#151922] border border-white/10 rounded-[32px] p-8 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-white/50 mb-3">{tariff.title}</div>
              <div className="text-5xl font-black mb-4">{tariff.price}</div>
              <div className="text-white/70 mb-8">{tariff.text}</div>

              <button className="w-full py-4 rounded-2xl bg-white text-black font-black hover:opacity-90 transition">
                Забронировать
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="games" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="text-[#ff2f92] font-bold mb-3">ТОП ИГРЫ</div>
            <h2 className="text-4xl md:text-5xl font-black">Играй в главные хиты</h2>
          </div>

          <div className="hidden md:flex gap-3 text-sm">
            <button className="px-4 py-2 rounded-full bg-[#151922] border border-white/10">Sports</button>
            <button className="px-4 py-2 rounded-full bg-[#151922] border border-white/10">Action</button>
            <button className="px-4 py-2 rounded-full bg-[#151922] border border-white/10">Co‑op</button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {games.map((game) => (
            <div
              key={game}
              className="group relative overflow-hidden rounded-[28px] aspect-[3/4] bg-gradient-to-b from-[#13c9e8]/20 to-[#ff2f92]/20 border border-white/10"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"></div>
              <div className="absolute bottom-0 p-4">
                <div className="font-black text-lg leading-tight">{game}</div>
                <div className="text-white/60 text-sm mt-1">Входит в аренду</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="text-[#13c9e8] font-bold mb-3">КАК ЭТО РАБОТАЕТ</div>
          <h2 className="text-4xl md:text-5xl font-black">4 простых шага</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            ['01', 'Выбери тариф'],
            ['02', 'Оставь заявку'],
            ['03', 'Получи PS5'],
            ['04', 'Играй без ограничений']
          ].map(([num, text]) => (
            <div
              key={num}
              className="bg-[#151922] border border-white/10 rounded-[30px] p-8"
            >
              <div className="text-5xl font-black text-[#ff2f92] mb-6">{num}</div>
              <div className="text-xl font-bold leading-snug">{text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="rounded-[40px] overflow-hidden bg-gradient-to-r from-[#ff2f92] to-[#13c9e8] p-[1px]">
          <div className="bg-[#0B0D12] rounded-[40px] px-8 py-16 text-center">
            <div className="text-[#13c9e8] font-bold mb-4">PLAY TIME</div>
            <h2 className="text-4xl md:text-6xl font-black leading-tight max-w-4xl mx-auto mb-6">
              Забронируй PS5 уже сегодня
            </h2>

            <p className="text-white/70 max-w-2xl mx-auto mb-10 text-lg">
              Доставка по Томску, топовые игры и полный комплект для комфортной игры.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-4 rounded-2xl bg-[#ff2f92] font-black hover:scale-105 transition">
                Telegram
              </button>

              <button className="px-8 py-4 rounded-2xl bg-[#13c9e8] text-black font-black hover:scale-105 transition">
                Позвонить
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 md:hidden border-t border-white/10 bg-[#0B0D12]/95 backdrop-blur-xl px-4 py-3 flex items-center justify-between">
        <div>
          <div className="text-sm text-white/50">от</div>
          <div className="font-black text-xl">1500₽</div>
        </div>

        <button className="px-6 py-3 rounded-2xl bg-[#ff2f92] font-black">
          Арендовать
        </button>
      </div>
    </div>
  )
}
