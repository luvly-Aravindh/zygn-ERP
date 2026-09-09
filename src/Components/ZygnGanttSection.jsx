import React from "react";

export default function ZygnGanttSection() {
  return (
    <section className="py-[110px] bg-[#fbfaf6] border-b border-[#d9d4c6] text-[#151719]">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[720px] mb-[60px]">
          <span className="inline-block text-[12px] tracking-[0.14em] uppercase text-[#0f3e35] px-3 py-1.5 bg-[#e7f1ea] rounded-full font-medium">
            New · Visual Project Execution
          </span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[54px] leading-[1.02] tracking-[-0.035em] font-bold my-[20px]">
            Plan the project. Watch it move. Catch delays before they{" "}
            <span className="text-[#0f3e35]">cascade.</span>
          </h2>
          <p className="text-[18px] text-[#45484f] max-w-[60ch]">
            Zygn's project execution command centre gives every project a single
            visual timeline, with dependencies, assignments, daily progress
            reports and site images all in one view. Site delays and cost overruns
            become visible the moment they happen, not two weeks later.
          </p>
        </div>

        {/* Workflow chip row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-[48px] font-mono text-[12px] tracking-[0.04em]">
          <span className="px-3.5 py-2 bg-[#0f3e35] color-white border border-[#0f3e35] rounded-full font-medium text-white">
            Plan
          </span>
          <span className="text-[#c58940] font-semibold">→</span>
          <span className="px-3.5 py-2 bg-white border border-[#d9d4c6] rounded-full text-[#45484f] font-medium">
            Assign
          </span>
          <span className="text-[#c58940] font-semibold">→</span>
          <span className="px-3.5 py-2 bg-white border border-[#d9d4c6] rounded-full text-[#45484f] font-medium">
            Track
          </span>
          <span className="text-[#c58940] font-semibold">→</span>
          <span className="px-3.5 py-2 bg-white border border-[#d9d4c6] rounded-full text-[#45484f] font-medium">
            Update
          </span>
          <span className="text-[#c58940] font-semibold">→</span>
          <span className="px-3.5 py-2 bg-white border border-[#d9d4c6] rounded-full text-[#45484f] font-medium">
            Identify Delays
          </span>
          <span className="text-[#c58940] font-semibold">→</span>
          <span className="px-3.5 py-2 bg-white border border-[#d9d4c6] rounded-full text-[#45484f] font-medium">
            Complete
          </span>
        </div>

        {/* Gantt Visual */}
        <div className="bg-white border border-[#d9d4c6] rounded-[8px] p-[28px] shadow-[0_12px_40px_-20px_rgba(15,62,53,0.15)] overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="flex items-center justify-between pb-[18px] border-b border-[#d9d4c6] mb-[20px]">
              <div>
                <div className="font-bold text-[15px]">
                  Prestige Whitefield · 3BHK
                </div>
                <small className="block text-[12px] text-[#7a7e86] font-normal mt-0.5">
                  Site: Bengaluru · Project Manager: Kavya R. · 12 weeks
                </small>
              </div>
              <div className="flex gap-4 text-[12px] text-[#7a7e86]">
                <span className="before:content-[''] before:inline-block before:w-[10px] before:h-[10px] before:rounded-[2px] before:mr-1.5 before:bg-[#0f3e35]">
                  Complete
                </span>
                <span className="before:content-[''] before:inline-block before:w-[10px] before:h-[10px] before:rounded-[2px] before:mr-1.5 before:bg-[#c58940]">
                  In progress
                </span>
                <span className="before:content-[''] before:inline-block before:w-[10px] before:h-[10px] before:rounded-[2px] before:mr-1.5 before:bg-[#e8e4da]">
                  Upcoming
                </span>
                <span className="before:content-[''] before:inline-block before:w-[10px] before:h-[10px] before:rounded-[2px] before:mr-1.5 before:bg-[#d95c5c]">
                  Delayed
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[190px_repeat(12,1fr)] items-center text-[12px]">
              <div></div>
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className="text-[#7a7e86] font-mono text-center py-1.5 text-[11px] border-b border-[#d9d4c6]"
                >
                  W{i + 1}
                </div>
              ))}

              {/* Row 1 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Civil work
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Assigned: Ramesh &amp; team
                </small>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-[4%] right-[2%] rounded-[4px] bg-[#0f3e35]"></div>
              </div>
              {Array.from({ length: 11 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}

              {/* Row 2 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Electrical
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Depends on: Civil
                </small>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-0 rounded-[4px] bg-[#0f3e35]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[2%] rounded-[4px] bg-[#0f3e35]"></div>
              </div>
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}

              {/* Row 3 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Plumbing
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Depends on: Civil
                </small>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-[20%] right-0 rounded-[4px] bg-[#0f3e35]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[10%] rounded-[4px] bg-[#0f3e35]"></div>
              </div>
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}

              {/* Row 4 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Flooring
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Depends on: Plumbing
                </small>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-0 rounded-[4px] bg-gradient-to-r from-[#c58940] from-60% to-[#f4e6cf] to-60%"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[20%] rounded-[4px] bg-gradient-to-r from-[#c58940] from-60% to-[#f4e6cf] to-60%"></div>
              </div>
              {Array.from({ length: 7 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}

              {/* Row 5 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Modular furniture
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Depends on: Flooring
                </small>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-[40%] right-0 rounded-[4px] bg-[#d95c5c] after:content-['delayed'] after:absolute after:top-full after:left-1 after:mt-1 after:text-[10px] after:text-[#d95c5c] after:font-mono"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-0 rounded-[4px] bg-[#d95c5c]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[30%] rounded-[4px] bg-[#d95c5c]"></div>
              </div>
              {Array.from({ length: 5 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}

              {/* Row 6 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Painting &amp; finishes
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Depends on: Furniture
                </small>
              </div>
              {Array.from({ length: 7 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-[20%] right-0 rounded-[4px] bg-[#e8e4da]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-0 rounded-[4px] bg-[#e8e4da]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[40%] rounded-[4px] bg-[#e8e4da]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative"></div>

              {/* Row 7 */}
              <div className="py-3.5 pr-3 font-medium text-[#151719] border-t border-[#d9d4c6]">
                Handover
                <small className="block text-[#7a7e86] font-normal text-[11px] mt-0.5">
                  Client walkthrough
                </small>
              </div>
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className="h-[44px] border-t border-[#d9d4c6] relative"
                ></div>
              ))}
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-[30%] right-0 rounded-[4px] bg-[#e8e4da]"></div>
              </div>
              <div className="h-[44px] border-t border-[#d9d4c6] relative">
                <div className="absolute top-3 bottom-3 left-0 right-[30%] rounded-[4px] bg-[#e8e4da]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Below-Gantt outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-[40px]">
          <div className="p-6 bg-white border border-[#d9d4c6] rounded-[6px]">
            <span className="font-mono text-[11px] text-[#c58940] tracking-[0.08em] mb-3 block">
              01
            </span>
            <strong className="block mb-1.5 text-[15px] tracking-[-0.01em] font-semibold">
              Dependencies you can see.
            </strong>
            <p className="text-[14px] text-[#45484f] leading-[1.55]">
              When flooring slips, everything downstream updates automatically.
              Your project manager knows before your client asks.
            </p>
          </div>
          <div className="p-6 bg-white border border-[#d9d4c6] rounded-[6px]">
            <span className="font-mono text-[11px] text-[#c58940] tracking-[0.08em] mb-3 block">
              02
            </span>
            <strong className="block mb-1.5 text-[15px] tracking-[-0.01em] font-semibold">
              DPRs against real tasks.
            </strong>
            <p className="text-[14px] text-[#45484f] leading-[1.55]">
              Site teams log daily progress reports and photos against the exact
              task they're working on. Head office sees it live.
            </p>
          </div>
          <div className="p-6 bg-white border border-[#d9d4c6] rounded-[6px]">
            <span className="font-mono text-[11px] text-[#c58940] tracking-[0.08em] mb-3 block">
              03
            </span>
            <strong className="block mb-1.5 text-[15px] tracking-[-0.01em] font-semibold">
              One project. One truth.
            </strong>
            <p className="text-[14px] text-[#45484f] leading-[1.55]">
              No more chasing status across WhatsApp groups. Every task, delay
              reason, and update is attached to its stage on the timeline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
