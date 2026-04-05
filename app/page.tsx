import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Section from "@/components/Section";
import StickyCTA from "@/components/StickyCTA";

const diagnosticUrl = "https://logistics-diagnostic-dice-link-co-j.vercel.app";

export default function Home() {
  return (
    <main className="pb-24">
      <section className="navy-gradient relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[var(--dl-gold)] blur-3xl" />
          <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-sky-400 blur-3xl" />
        </div>

        <div className="section-shell relative py-20 md:py-28">
          <div className="relative mb-10 h-10 w-44 md:mb-12 md:h-12 md:w-52">
            <Image
              src="/logo-dice-link.png"
              alt="DICE LINK"
              fill
              className="object-contain object-left"
              sizes="(max-width: 768px) 176px, 208px"
              priority
            />
          </div>
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="max-w-4xl text-4xl font-bold leading-tight text-balance md:text-6xl">
                そのままでは、あなたの会社の利益は確実に削られていきます
              </h1>
              <p className="section-subtitle max-w-3xl">
                原油高・人件費上昇・需要変動。
                <br className="hidden md:block" />
                この環境下で、物流・在庫・生産の構造を見直さない企業は、
                <br />
                数年以内に競争力を失います。
              </p>

              <div className="mt-8 border-l-4 border-[var(--dl-gold)] pl-5">
                <p className="text-lg font-semibold md:text-xl">問題は努力ではありません。</p>
                <p className="mt-1 text-2xl font-bold text-[var(--dl-gold)] md:text-3xl">構造です。</p>
              </div>

              <div className="mt-10 max-w-xl">
                <CTAButton
                  href={diagnosticUrl}
                  label="あなたの会社の利益損失額を確認する（無料・3分）"
                  sublabel="※営業連絡なし / 結果のみ確認可能"
                />
              </div>
            </div>

            <div className="soft-panel p-6 md:p-8">
              <p className="text-sm font-semibold tracking-[0.08em] text-[var(--dl-gold)]">
                想定される構造課題
              </p>
              <ul className="list-dot mt-6 space-y-4 text-base leading-8 md:text-lg">
                <li>配送ルートが最適化されていない</li>
                <li>拠点配置が過去前提のまま固定化している</li>
                <li>在庫の過不足が利益を削っている</li>
                <li>生産と物流が分断されている</li>
              </ul>

              <div className="mt-8 rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-white/80">放置した場合の影響</p>
                <p className="mt-2 text-3xl font-bold text-[var(--dl-gold)] md:text-4xl">
                  年間
                  <br />
                  <span className="whitespace-nowrap">数千万円〜数億円規模</span>
                </p>
                <p className="mt-2 text-sm text-white/80">の利益損失につながる可能性があります</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="なぜ、改善しても利益が残らないのか？">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <p className="text-lg leading-8 text-slate-700">
              多くの企業が改善活動を続けています。
              <br />
              しかし、結果はこうです。
            </p>
            <ul className="list-dot mt-6 space-y-4 text-lg leading-8 text-slate-800">
              <li>コストは下がらない</li>
              <li>在庫は増減を繰り返す</li>
              <li>現場は疲弊する</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-50 p-8">
            <p className="text-base font-semibold text-slate-500">本質</p>
            <p className="mt-4 text-xl leading-9 text-slate-800">
              これは現場の問題ではありません。
            </p>
            <p className="mt-6 text-3xl font-bold leading-tight text-[var(--dl-navy)] md:text-4xl">
              構造が最適化されていないからです。
            </p>
          </div>
        </div>
      </Section>

      <Section title="あなたの会社でも、すでに起きています">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="card p-8">
            <p className="text-lg leading-8">
              最適化されていない企業では、
            </p>
            <ul className="list-dot mt-6 space-y-4 text-lg leading-8">
              <li>非効率な配送ルート</li>
              <li>不適切な拠点配置</li>
              <li>過剰・不足在庫</li>
              <li>分断された生産・物流</li>
            </ul>
            <p className="mt-8 text-lg leading-8 text-slate-700">
              が発生しています。
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--dl-border)] bg-[var(--dl-navy)] p-8 text-white">
            <p className="text-base font-semibold text-[var(--dl-gold)]">結論</p>
            <p className="mt-4 text-2xl font-bold leading-tight md:text-3xl">
              これらはすべて、
              <br />
              利益を削っています。
            </p>
            <p className="mt-8 text-4xl font-bold text-[var(--dl-gold)] md:text-5xl">
              年間
              <br />
              <span className="whitespace-nowrap">数千万円〜数億円規模で</span>
            </p>
          </div>
        </div>

        <div className="mt-10 max-w-xl">
          <CTAButton
            href={diagnosticUrl}
            label="あなたの会社の利益損失額を確認する（無料・3分）"
            sublabel="※営業連絡なし / 結果のみ確認可能"
          />
        </div>
      </Section>

      <Section title="もし、構造が最適化されたらどうなるか？" dark>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="soft-panel p-8">
            <ul className="list-dot space-y-4 text-lg leading-8">
              <li>原油高でも利益が残る</li>
              <li>人手不足でも回る</li>
              <li>在庫が適正化される</li>
              <li>意思決定が数字でできる</li>
            </ul>
          </div>
          <div className="flex items-center rounded-2xl bg-white/10 p-8">
            <p className="text-3xl font-bold leading-tight text-balance md:text-4xl">
              経営が「安定」ではなく
              <br />
              「優位」に変わる
            </p>
          </div>
        </div>
      </Section>

      <Section title="そのための唯一の方法">
        <div className="rounded-2xl bg-slate-50 p-8 md:p-10">
          <p className="text-center text-sm font-bold leading-snug text-[var(--dl-gold)] sm:text-lg md:text-2xl">
            <span className="whitespace-nowrap border-b-2 border-[var(--dl-gold)] pb-1">
              経験や勘ではなく、構造を数理的に解くことです。
            </span>
          </p>
        </div>
      </Section>

      <Section title="DICE LINKの約束" dark>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="soft-panel p-8">
            <p className="text-xl leading-9">私たちは単なる分析を行いません。</p>
          </div>
          <div className="soft-panel p-8">
            <p className="text-base font-semibold text-[var(--dl-gold)]">コミットメント</p>
            <ul className="list-dot mt-6 space-y-4 text-lg leading-8">
              <li>改善余地の算出だけでなく</li>
              <li>実行可能な最適シナリオまで設計し</li>
              <li>意思決定できる状態を作ります</li>
            </ul>
            <p className="mt-8 text-2xl font-bold text-[var(--dl-gold)]">
              「分かる」で終わらせません
            </p>
          </div>
        </div>
      </Section>

      <Section title="なぜ、それが可能なのか">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <p className="text-lg leading-8 text-slate-700">
              人間の経験ではなく、
              <br />
              数理モデルで全体最適を解くからです。
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--dl-border)] bg-white p-8">
            <p className="text-3xl font-bold leading-tight text-[var(--dl-navy)] md:text-4xl">
              従来の改善では到達できない解を導きます
            </p>
          </div>
        </div>
      </Section>

      <Section title="リスクは一切ありません">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "完全無料",
            "3分で完了",
            "営業連絡なし",
            "結果のみ確認可能",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[var(--dl-border)] bg-slate-50 px-6 py-8 text-center text-lg font-semibold text-[var(--dl-navy)]"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section title="これは単なる診断ではありません" dark>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="soft-panel p-8">
            <p className="text-lg leading-8">
              この診断では、
            </p>
            <ul className="list-dot mt-6 space-y-4 text-lg leading-8">
              <li>改善余地（円）</li>
              <li>改善率（%）</li>
              <li>最適化の方向性</li>
            </ul>
            <p className="mt-8 text-lg leading-8">
              を即時に算出します。
            </p>
          </div>

          <div className="flex items-center rounded-2xl bg-white/10 p-8">
            <p className="text-3xl font-bold leading-tight text-[var(--dl-gold)] md:text-4xl">
              あなたの会社専用の最適化の起点です
            </p>
          </div>
        </div>
      </Section>

      <Section title="まずは、現状を把握してください">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[var(--dl-border)] bg-slate-50 p-8 text-center md:p-12">
          <div className="mx-auto max-w-xl">
            <CTAButton
              href={diagnosticUrl}
              label="あなたの会社の利益損失額を今すぐ算出する"
              sublabel="※無料 / 3分 / 営業連絡なし"
            />
          </div>
        </div>
      </Section>

      <Section title="意思決定をしない企業は、取り残されます" dark>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-lg leading-8 text-white/90 md:text-xl">
            今この瞬間も、最適化を進めている企業は存在します。
            <br />
            差は、確実に広がります。
          </p>

          <div className="mt-10 flex justify-center">
            <div className="w-full max-w-xl">
              <CTAButton
                href={diagnosticUrl}
                label="今すぐ確認する"
                sublabel="※無料 / 3分 / 営業連絡なし"
              />
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-[var(--dl-border)] bg-slate-50 py-10 text-center text-sm text-slate-500">
        <p>© DICE LINK, Inc.</p>
      </footer>

      <StickyCTA href={diagnosticUrl} />
    </main>
  );
}
