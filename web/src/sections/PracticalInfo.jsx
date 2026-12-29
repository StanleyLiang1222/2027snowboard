import { packingList, emergencyInfo, luggageShipping as ship } from "../data/itinerary";
import { SectionContainer } from "../components/SectionContainer";
import { Card } from "../components/Card";
import { PendingBadge } from "../components/Badge";

function Label({ children }) {
  return <p className="text-xs uppercase tracking-wide text-ash-text">{children}</p>;
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 flex flex-col gap-1.5 text-sm text-ivory-text/90">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-ash-text">–</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// Yamato 宅急便：神戶 → 金澤／越後中里
function LuggageShipping() {
  return (
    <div className="mb-10">
      <h3 className="font-display mb-4 text-lg font-medium text-ivory-text">
        Yamato 宅急便：從神戶把行李寄到金澤與越後中里
      </h3>
      <Card className="flex flex-col gap-6">
        <p className="text-sm leading-relaxed text-ivory-text/90">{ship.summary}</p>

        <div>
          <Label>在哪裡寄</Label>
          <Bullets items={ship.where} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {ship.shipments.map((s) => (
            <div key={s.to} className="rounded-lg border border-slate-border/40 p-4">
              <p className="text-sm font-semibold text-champagne-gold">
                寄到{s.to}｜{s.lodging}
              </p>
              <dl className="mt-3 flex flex-col gap-2 text-sm">
                <div>
                  <dt className="text-xs text-ash-text">收件地址（照抄到送り状）</dt>
                  <dd lang="ja" className="text-ivory-text">
                    〒{s.zip} {s.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ash-text">收件電話</dt>
                  <dd className="text-ivory-text">{s.phone}</dd>
                </div>
                <div>
                  <dt className="text-xs text-ash-text">收件人寫法</dt>
                  <dd lang="ja" className="text-ivory-text">
                    {s.lodging} フロント気付
                    <br />
                    （訂房人英文姓名）様　{s.deliveryDate}チェックイン
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ash-text">指定到貨</dt>
                  <dd className="text-ivory-text">
                    <span lang="ja">
                      {s.deliveryDate}・{s.timeSlot}
                    </span>
                    （入住日 {s.checkIn}）
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ash-text">天數</dt>
                  <dd className="text-ivory-text/90">{s.eta}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <div>
          <Label>運費（每件）</Label>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-border/40 text-xs font-semibold tracking-wide text-ash-text">
                  <th className="py-2 pr-4">尺寸</th>
                  <th className="py-2 pr-4">長寬高合計・重量</th>
                  <th className="py-2 pr-4 text-right">到金澤</th>
                  <th className="py-2 text-right">到越後中里</th>
                </tr>
              </thead>
              <tbody className="text-ivory-text/90">
                {ship.fares.rows.map((r) => (
                  <tr key={r.size} className="border-b border-slate-border/20">
                    <td className="py-2 pr-4">{r.size}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">{r.limit}</td>
                    <td className="py-2 pr-4 text-right text-champagne-gold">¥{r.kanazawa}</td>
                    <td className="py-2 text-right text-champagne-gold">¥{r.nakazato}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ash-text">{ship.fares.note}</p>
        </div>

        <div>
          <Label>送り状（宅急便單）怎麼填</Label>
          <dl className="mt-2 flex flex-col gap-2 text-sm">
            {ship.formFields.map((f) => (
              <div key={f.field} className="sm:flex sm:gap-4">
                <dt lang="ja" className="shrink-0 font-semibold text-ivory-text sm:w-44">
                  {f.field}
                </dt>
                <dd className="text-ivory-text/90">{f.how}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <Label>注意事項</Label>
          <Bullets items={ship.tips} />
        </div>

        <div className="rounded-lg border border-champagne-gold/40 bg-champagne-gold/10 p-3">
          <p className="text-xs font-semibold tracking-wide text-champagne-gold">寄出前先問飯店（email 或電話）</p>
          <p lang="ja" className="mt-1 text-base leading-relaxed text-ivory-text">
            {ship.confirmJa}
          </p>
        </div>
      </Card>
    </div>
  );
}

export function PracticalInfo() {
  return (
    <SectionContainer id="info" eyebrow="Prep" title="實用工具與補充資訊">
      <h3 className="font-display mb-4 text-lg font-medium text-ivory-text">
        9 歲兒童與家庭冬季行李裝備清單
      </h3>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {packingList.map((group) => (
          <Card key={group.category} className="p-5 sm:p-6">
            <h4 className="text-sm font-semibold text-champagne-gold">{group.category}</h4>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-ivory-text/90">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-ash-text">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <LuggageShipping />

      <h3 className="font-display mb-4 text-lg font-medium text-ivory-text">緊急聯絡與預訂資訊</h3>
      <Card className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-ash-text">住宿訂單編號</p>
          <div className="mt-1">{emergencyInfo.bookingRef ?? <PendingBadge />}</div>

          <p className="mt-4 text-xs uppercase tracking-wide text-ash-text">海外旅遊與突發疾病保險專線</p>
          <div className="mt-1">{emergencyInfo.insuranceHotline ?? <PendingBadge />}</div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-ash-text">日本緊急求助</p>
          <ul className="mt-1 flex flex-col gap-1.5 text-sm text-ivory-text/90">
            {emergencyInfo.japanEmergency.map((e) => (
              <li key={e.label} className="flex justify-between gap-4">
                <span className="text-ash-text">{e.label}</span>
                <span>{e.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </SectionContainer>
  );
}
