import { transit } from "../data/itinerary";
import { SectionContainer } from "../components/SectionContainer";
import { Card } from "../components/Card";
import { ThemeBadge, PendingBadge } from "../components/Badge";

function RouteGuide({ routes }) {
  return (
    <div className="mb-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h3 className="font-display text-lg font-medium text-ivory-text">{routes.title}</h3>
        <ThemeBadge theme="pass">{routes.date}</ThemeBadge>
      </div>
      <div className={`grid gap-4 ${routes.options.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {routes.options.map((opt) => (
          <Card key={opt.id}>
            <div className="flex flex-wrap items-center gap-2">
              <ThemeBadge theme="gold">{opt.tag}</ThemeBadge>
              <h4 className="font-display text-base font-medium text-ivory-text">{opt.name}</h4>
            </div>
            {opt.summary && <p className="mt-3 text-sm leading-relaxed text-champagne-gold">{opt.summary}</p>}
            <ol className="mt-5 flex flex-col gap-5">
              {opt.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cobalt bg-cobalt/15 text-xs font-medium text-ivory-text">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-ash-text">{step.leg}</p>
                    <p className="font-display text-base font-medium text-ivory-text">{step.station}</p>
                    <ul className="mt-1 flex flex-col gap-0.5 text-sm text-champagne-gold">
                      {step.platforms.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    {step.elevator && (
                      // 大件行李動線：最近的電梯位置
                      <div className="mt-2 rounded-lg border border-cobalt/40 bg-cobalt/10 px-3 py-2">
                        <p className="text-xs font-semibold tracking-wide text-ash-text">電梯／行李動線</p>
                        <ul className="mt-1 flex flex-col gap-1 text-sm leading-relaxed text-ivory-text/90">
                          {step.elevator.map((e, j) => (
                            <li key={j} className="flex gap-2">
                              <span className="text-ash-text">・</span>
                              {e}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <ul className="mt-2 flex flex-col gap-1 text-sm leading-relaxed text-ivory-text/90">
                      {step.notes.map((n, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-ash-text">・</span>
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>
      <Card className="mt-4 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-ash-text">現場確認小提醒</p>
        <ul className="mt-2 flex flex-col gap-2 text-sm leading-relaxed text-ivory-text/90">
          {routes.tips.map((t, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-champagne-gold">・</span>
              {t}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export function Transit() {
  return (
    <SectionContainer id="transit" eyebrow="Flights & Rail Pass" title="航班與交通票券配置">
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {transit.flights.map((f) => (
          <Card key={f.id}>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ash-text">
              <span>{f.label}</span>
              <span>・</span>
              <span>{f.dayLabel}</span>
              <span>・</span>
              <span>{f.date}</span>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              {[f.depart, f.arrive].map((end, i) => (
                <div key={end.code} className={i === 0 ? "text-left" : "text-right"}>
                  <p className="font-display text-2xl font-medium text-ivory-text">{end.time}</p>
                  <p className="text-sm font-semibold text-ash-text">{end.code}</p>
                  <p className="mt-1 text-sm text-ivory-text/90">{end.airport}</p>
                  <p className="text-xs text-ash-text">{end.terminal}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-border/40 pt-3 text-sm text-ivory-text/90">
              <span className="font-semibold text-ivory-text">{f.airline} {f.flightNo}</span>
              <span>{f.type}</span>
              <span>飛行時間 {f.duration}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="mb-6 flex flex-col gap-4">
        {transit.passes.map((pass) => (
          <Card key={pass.id}>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-lg font-medium text-ivory-text">{pass.name}</h3>
              <ThemeBadge theme="pass">{pass.validRange}</ThemeBadge>
              {pass.price ? <ThemeBadge theme="gold">{pass.price}</ThemeBadge> : <PendingBadge label="待補・票價" />}
            </div>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-ivory-text/90">
              {pass.coverage.map((line, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-champagne-gold">・</span>
                  {line}
                </li>
              ))}
            </ul>
            {pass.fares && (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-xl text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-border/40 text-xs font-semibold uppercase tracking-wide text-ash-text">
                      <th className="py-2 pr-4">日期</th>
                      <th className="py-2 pr-4">路段</th>
                      <th className="py-2 pr-4 text-right">大人</th>
                      <th className="py-2 text-right">兒童</th>
                    </tr>
                  </thead>
                  {pass.fares.map((f) => (
                    // 多段路線（Day 2、Day 6）：先列各段單買價，再列建議的通票價
                    <tbody key={f.route} className="border-b border-slate-border/20 text-ivory-text/90">
                      <tr className="align-top">
                        <td className="pt-3 pr-4 whitespace-nowrap" rowSpan={1 + (f.legs ? f.legs.length + 2 : 0) + (f.ja ? 1 : 0)}>
                          <p className="font-medium text-ivory-text">{f.day}</p>
                          <p className="text-xs text-ash-text">{f.date}</p>
                        </td>
                        <td className={`${f.legs ? "pt-3" : "py-3"} pr-4`}>
                          <p className="font-medium text-ivory-text">{f.route}</p>
                          <p className="text-xs text-ash-text">{f.trains}</p>
                          {!f.legs && <p className="text-xs text-ash-text">{f.breakdown}</p>}
                        </td>
                        <td className={`${f.legs ? "pt-3" : "py-3"} pr-4 text-right whitespace-nowrap text-champagne-gold`}>
                          {!f.legs && f.adult}
                        </td>
                        <td className={`${f.legs ? "pt-3" : "py-3"} text-right whitespace-nowrap text-champagne-gold`}>
                          {!f.legs && f.child}
                        </td>
                      </tr>
                      {f.legs?.map((l, i) => (
                        <tr key={l.leg} className="align-top">
                          <td className="py-1.5 pr-4 pl-3">
                            <p className="text-ivory-text">
                              <span className="text-champagne-gold">{i + 1}. </span>
                              {l.leg}
                            </p>
                            <p className="text-xs text-ash-text">{l.trains}</p>
                            <p className="text-xs text-ash-text">{l.breakdown}</p>
                          </td>
                          <td className="py-1.5 pr-4 text-right whitespace-nowrap">{l.adult}</td>
                          <td className="py-1.5 text-right whitespace-nowrap">{l.child}</td>
                        </tr>
                      ))}
                      {f.legs && (
                        <>
                          <tr className="text-ash-text">
                            <td className="py-1.5 pr-4 pl-3 text-xs">分開買合計</td>
                            <td className="py-1.5 pr-4 text-right whitespace-nowrap line-through">{f.legsTotal.adult}</td>
                            <td className="py-1.5 text-right whitespace-nowrap line-through">{f.legsTotal.child}</td>
                          </tr>
                          <tr className="align-top">
                            <td className="pt-1.5 pb-3 pr-4 pl-3">
                              <p className="font-medium text-ivory-text">通票價（通しのきっぷ）</p>
                              <p className="text-xs text-ash-text">{f.breakdown}</p>
                            </td>
                            <td className="pt-1.5 pb-3 pr-4 text-right whitespace-nowrap text-champagne-gold">{f.adult}</td>
                            <td className="pt-1.5 pb-3 text-right whitespace-nowrap text-champagne-gold">{f.child}</td>
                          </tr>
                        </>
                      )}
                      {f.ja && (
                        // 給站務員看的日文：放大字級，方便直接出示螢幕
                        <tr>
                          <td colSpan={3} className="pb-4 pl-3">
                            <div className="rounded-lg border border-champagne-gold/40 bg-champagne-gold/10 p-3">
                              <p className="text-xs font-semibold tracking-wide text-champagne-gold">給站務員看（みどりの窓口）</p>
                              <p lang="ja" className="mt-1 text-base leading-relaxed text-ivory-text">
                                {f.ja}
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  ))}
                  {pass.fareTotal && (
                    <tfoot>
                      <tr className="font-medium text-ivory-text">
                        <td className="pt-3 pr-4">合計</td>
                        <td className="pt-3 pr-4 text-xs text-ash-text">全家 {pass.fareTotal.family}</td>
                        <td className="pt-3 pr-4 text-right whitespace-nowrap">{pass.fareTotal.adult}</td>
                        <td className="pt-3 text-right whitespace-nowrap">{pass.fareTotal.child}</td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            )}
          </Card>
        ))}
      </div>

      {transit.routeGuides?.map((g) => (
        <RouteGuide key={g.id} routes={g} />
      ))}

      <div className="grid gap-4 sm:grid-cols-2">
        {transit.selfPay.map((item) => (
          <Card key={item.label} className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ash-text">自費/單買</p>
            <h4 className="font-display mt-1 text-base font-medium text-ivory-text">{item.label}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ivory-text/90">{item.desc}</p>
          </Card>
        ))}
      </div>

      {transit.passes
        .filter((pass) => pass.guide)
        .map((pass) => (
          // 預設收合：點標題展開
          <Card key={`${pass.id}-guide`} className="mt-4">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <h3 className="font-display text-lg font-medium text-ivory-text">{pass.name}・購買與使用指南</h3>
                <span className="shrink-0 text-sm text-champagne-gold transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="mt-4 grid gap-5 lg:grid-cols-2">
                {pass.guide.map((sec) => (
                  <div key={sec.title}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ash-text">{sec.title}</p>
                    <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-ivory-text/90">
                      {sec.items.map((item, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-champagne-gold">・</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          </Card>
        ))}
    </SectionContainer>
  );
}
