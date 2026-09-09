import React from "react";

export default function ZygnModularProductionSection() {
  return (
    <section className="py-[110px] bg-white border-b border-[#d9d4c6] text-[#151719]">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[720px] mb-[60px]">
          <span className="inline-block text-[12px] tracking-[0.14em] uppercase text-[#8f5c1e] px-3 py-1.5 bg-[#f4e6cf] rounded-full font-medium">
            New · Modular Production
          </span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[54px] leading-[1.02] tracking-[-0.035em] font-bold my-[22px]">
            From Cut List to production-ready,{" "}
            <span className="text-[#c58940]">without the manual math.</span>
          </h2>
          <p className="text-[18px] text-[#45484f] max-w-[60ch]">
            For modular furniture and design-build teams running factories:
            Zygn turns approved designs into structured production data. A
            connected workflow, from cut list to the machine floor, replaces
            scattered spreadsheets, forgotten hardware, and re-calculated board
            layouts.
          </p>
        </div>

        {/* Stage Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border border-[#d9d4c6] rounded-[6px] overflow-hidden bg-[#fbfaf6]">
          {/* Stage 1 */}
          <div className="p-[32px_24px_28px] border-b sm:border-b-0 lg:border-r border-[#d9d4c6] relative bg-[#fbfaf6] group">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#c58940] font-semibold block mb-[20px]">
              Stage 01
            </span>
            <h4 className="text-[18px] font-bold tracking-[-0.01em] mb-[8px]">
              Cut List
            </h4>
            <p className="text-[13px] text-[#45484f] leading-[1.5] min-h-[60px]">
              Approved designs generate an itemised cut list, every panel, every
              dimension, sourced from the same project data.
            </p>
            <div className="font-mono text-[11px] text-[#7a7e86] mt-[18px] pt-[16px] border-t border-[#d9d4c6] tracking-[0.02em]">
              Panels · Dimensions · Grain
            </div>
            <span className="hidden lg:block absolute -right-[8px] top-[34px] z-10 bg-[#fbfaf6] px-1 text-[#c58940] font-semibold text-[14px]">
              →
            </span>
          </div>

          {/* Stage 2 */}
          <div className="p-[32px_24px_28px] border-b sm:border-b-0 lg:border-r border-[#d9d4c6] relative bg-[#fbfaf6]">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#c58940] font-semibold block mb-[20px]">
              Stage 02
            </span>
            <h4 className="text-[18px] font-bold tracking-[-0.01em] mb-[8px]">
              Board Optimisation
            </h4>
            <p className="text-[13px] text-[#45484f] leading-[1.5] min-h-[60px]">
              Zygn arranges panels across boards to minimise wastage. See yield
              percentage before you buy the sheet.
            </p>
            <div className="font-mono text-[11px] text-[#7a7e86] mt-[18px] pt-[16px] border-t border-[#d9d4c6] tracking-[0.02em]">
              Nesting · Yield % · Waste map
            </div>
            <span className="hidden lg:block absolute -right-[8px] top-[34px] z-10 bg-[#fbfaf6] px-1 text-[#c58940] font-semibold text-[14px]">
              →
            </span>
          </div>

          {/* Stage 3 */}
          <div className="p-[32px_24px_28px] border-b sm:border-b-0 lg:border-r border-[#d9d4c6] relative bg-[#fbfaf6]">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#c58940] font-semibold block mb-[20px]">
              Stage 03
            </span>
            <h4 className="text-[18px] font-bold tracking-[-0.01em] mb-[8px]">
              BOM
            </h4>
            <p className="text-[13px] text-[#45484f] leading-[1.5] min-h-[60px]">
              A full Bill of Materials, panels, hardware, laminates, adhesives —
              assembled against project cost with no manual entry.
            </p>
            <div className="font-mono text-[11px] text-[#7a7e86] mt-[18px] pt-[16px] border-t border-[#d9d4c6] tracking-[0.02em]">
              Materials · Hardware · Cost
            </div>
            <span className="hidden lg:block absolute -right-[8px] top-[34px] z-10 bg-[#fbfaf6] px-1 text-[#c58940] font-semibold text-[14px]">
              →
            </span>
          </div>

          {/* Stage 4 */}
          <div className="p-[32px_24px_28px] border-b sm:border-b-0 lg:border-r border-[#d9d4c6] relative bg-[#fbfaf6]">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#c58940] font-semibold block mb-[20px]">
              Stage 04
            </span>
            <h4 className="text-[18px] font-bold tracking-[-0.01em] mb-[8px]">
              Edge Banding
            </h4>
            <p className="text-[13px] text-[#45484f] leading-[1.5] min-h-[60px]">
              Every panel edge is specified, colour, thickness, and side — so
              nothing gets missed on the machine floor.
            </p>
            <div className="font-mono text-[11px] text-[#7a7e86] mt-[18px] pt-[16px] border-t border-[#d9d4c6] tracking-[0.02em]">
              Edges · Colour · Thickness
            </div>
            <span className="hidden lg:block absolute -right-[8px] top-[34px] z-10 bg-[#fbfaf6] px-1 text-[#c58940] font-semibold text-[14px]">
              →
            </span>
          </div>

          {/* Stage 5 */}
          <div className="p-[32px_24px_28px] relative bg-[#0f3e35] text-[#f4f2ee]">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#f2c988] font-semibold block mb-[20px]">
              Stage 05
            </span>
            <h4 className="text-[18px] font-bold tracking-[-0.01em] mb-[8px] text-[#f2c988]">
              Production
            </h4>
            <p className="text-[13px] text-[#d5dcd7] leading-[1.5] min-h-[60px]">
              Production-ready output your factory team can act on directly.
              Design decisions become machine-floor reality.
            </p>
            <div className="font-mono text-[11px] text-[#a4b0aa] mt-[18px] pt-[16px] border-t border-white/15 tracking-[0.02em]">
              Ready · Assigned · Tracked
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-[44px] flex flex-col md:flex-row gap-8 items-start md:items-center p-8 bg-[#fbfaf6] rounded-[6px]">
          <div className="flex-1">
            <div className="font-mono text-[11px] tracking-[0.08em] text-[#7a7e86] mb-2">
              Before Zygn
            </div>
            <p className="text-[#45484f] text-[15px] line-through decoration-[#c58940]">
              Design team hands over PDFs. Factory team re-measures,
              re-calculates, and hopes the hardware list is complete.
            </p>
          </div>
          <div className="text-[24px] text-[#c58940] self-center rotate-90 md:rotate-0">
            →
          </div>
          <div className="flex-1">
            <div className="font-mono text-[11px] tracking-[0.08em] text-[#7a7e86] mb-2">
              With Zygn Modular Production
            </div>
            <p className="text-[#151719] text-[15px] font-medium">
              Approved design becomes a nested board layout, a costed BOM, and
              edge-banding instructions, in one connected flow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
