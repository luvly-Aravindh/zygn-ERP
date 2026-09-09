import React from "react";

export default function ZygnChatGPTSection() {
  return (
    <section className="bg-[#151719] text-[#f4f2ee] py-[110px] border-b border-[#2a2c30]">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[80px] items-center">
          <div>
            <span className="inline-block text-[12px] tracking-[0.14em] uppercase text-[#c58940] px-3 py-1.5 bg-[#c58940]/15 rounded-full font-medium">
              New · Zygn + ChatGPT
            </span>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[54px] leading-[1.02] tracking-[-0.035em] font-bold my-[22px] text-[#f7f5f0]">
              Ask ChatGPT about your business, and get answers from your{" "}
              <span className="text-[#c58940] font-bold">live Zygn data.</span>
            </h2>
            <p className="text-[18px] text-[#b8b9bd] leading-[1.6] max-w-[52ch] mb-[30px]">
              Zygn now connects your business data to ChatGPT. Ask questions in
              plain language, about projects, procurement, sales, or
              profitability, and get real answers pulled from your live
              operations, not last month's spreadsheet.
            </p>
            <p className="text-[18px] text-[#b8b9bd] leading-[1.6] max-w-[52ch] mb-[30px]">
              No dashboards to build. No reports to hunt through. Just
              conversations with the business you already run.
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-[32px] font-mono text-[12px] tracking-[0.02em]">
              <span className="px-3 py-1.5 border border-[#3a3c40] rounded-full color-[#a4a5a9]">
                Your Zygn data
              </span>
              <span className="px-1 py-1.5 text-[#c58940]">→</span>
              <span className="px-3 py-1.5 border border-[#3a3c40] rounded-full color-[#a4a5a9]">
                Ask ChatGPT
              </span>
              <span className="px-1 py-1.5 text-[#c58940]">→</span>
              <span className="px-3 py-1.5 border border-[#3a3c40] rounded-full color-[#a4a5a9]">
                Business answers
              </span>
            </div>
          </div>

          {/* Chat Mockup */}
          <div className="bg-[#1e2024] border border-[#2f3238] rounded-[10px] p-[20px] text-[14px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-[10px] pb-[16px] border-b border-[#2f3238] mb-[20px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#e35d5b]"></span>
              <span className="w-[10px] h-[10px] rounded-full bg-[#f2c988]"></span>
              <span className="w-[10px] h-[10px] rounded-full bg-[#7fbf82]"></span>
              <span className="ml-[12px] text-[12px] text-[#8a8c92] font-mono">
                chatgpt · connected to zygn
              </span>
            </div>

            <div className="mb-[16px]">
              <div className="bg-[#2c2f34] text-[#f4f2ee] p-[12px_16px] rounded-[12px_12px_2px_12px] max-w-[85%] ml-auto leading-[1.45]">
                Which projects are losing money this quarter?
              </div>
            </div>

            <div className="mb-[16px]">
              <div className="text-[#d5d6da] leading-[1.55] max-w-full px-1">
                <span className="inline-block font-mono text-[11px] text-[#c58940] mb-[8px] tracking-[0.06em]">
                  / zygn data · Q3 2026
                </span>
                <p className="mb-2">
                  Three active projects are running below margin right now:
                </p>
                <ul className="list-none mt-[8px]">
                  <li className="py-1 text-[13px] text-[#b8b9bd]">
                    <strong className="text-[#f4f2ee] font-semibold">
                      Prestige Whitefield · 3BHK
                    </strong>{" "}
                    - spent ₹8.2L over BOQ, driven by unplanned civil rework.
                  </li>
                  <li className="py-1 text-[13px] text-[#b8b9bd]">
                    <strong className="text-[#f4f2ee] font-semibold">
                      Sobha Turquoise · Villa
                    </strong>{" "}
                    - ₹4.6L procurement overrun. Two vendor POs duplicated in
                    July.
                  </li>
                  <li className="py-1 text-[13px] text-[#b8b9bd]">
                    <strong className="text-[#f4f2ee] font-semibold">
                      Mantri Espana · Penthouse
                    </strong>{" "}
                    - labour costs 22% above estimate; timeline slipped 3 weeks.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-[20px] pt-[20px] border-t border-dashed border-[#2f3238]">
              <div className="text-[11px] text-[#6e7076] mb-[12px] font-mono tracking-[0.06em]">
                Try asking Zygn
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-2 bg-[#262a2f] border border-[#363a40] rounded-full text-[12px] text-[#b8b9bd]">
                  Where did we overspend this month?
                </span>
                <span className="px-3.5 py-2 bg-[#262a2f] border border-[#363a40] rounded-full text-[12px] text-[#b8b9bd]">
                  Which salespeople are performing best?
                </span>
                <span className="px-3.5 py-2 bg-[#262a2f] border border-[#363a40] rounded-full text-[12px] text-[#b8b9bd]">
                  What is our pending procurement value?
                </span>
                <span className="px-3.5 py-2 bg-[#262a2f] border border-[#363a40] rounded-full text-[12px] text-[#b8b9bd]">
                  Which projects are delayed?
                </span>
                <span className="px-3.5 py-2 bg-[#262a2f] border border-[#363a40] rounded-full text-[12px] text-[#b8b9bd]">
                  Give me a management summary of my business.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
