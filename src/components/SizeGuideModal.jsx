import Modal from './Modal'
import { BANGLE_SIZES, cn } from '../lib/utils'
import { Check, Ruler } from 'lucide-react'

export default function SizeGuideModal({ open, onClose, selectedSize, onSelect }) {
  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-xl">
      <div className="p-6 sm:p-9">
        <p className="eyebrow">Find Your Fit</p>
        <h3 className="mt-2 font-display text-3xl font-medium">Bangle Size Guide</h3>
        <p className="mt-2 text-sm font-light leading-relaxed text-taupe">
          Measure the inner diameter of a bangle that already fits you comfortably, and match it to
          the chart below.
        </p>

        <div className="mt-6 overflow-hidden border border-espresso/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream/70 text-[11px] uppercase tracking-wide2 text-cocoa">
              <tr>
                <th className="px-4 py-3 font-medium">Size</th>
                <th className="px-4 py-3 font-medium">Diameter (mm)</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Fit</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/8">
              {BANGLE_SIZES.map((row) => {
                const active = selectedSize === row.size
                return (
                  <tr
                    key={row.size}
                    onClick={() => onSelect?.(row.size)}
                    className={cn(
                      'transition-colors',
                      onSelect && 'cursor-pointer hover:bg-cream/50',
                      active && 'bg-gold/8'
                    )}
                  >
                    <td className="px-4 py-3 font-medium">{row.size}</td>
                    <td className="px-4 py-3 font-light">{row.mm} mm</td>
                    <td className="hidden px-4 py-3 font-light text-taupe sm:table-cell">
                      {row.fit}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {active && <Check className="ml-auto h-4 w-4 text-gold" />}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex gap-4 bg-cream/70 p-5">
          <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wide2">Measuring by hand</p>
            <ol className="mt-2 list-decimal space-y-1 pl-4 text-[13px] font-light leading-relaxed text-cocoa">
              <li>Bring your thumb and little finger together, as if slipping on a bangle.</li>
              <li>Wrap a measuring tape around the widest part of your knuckles.</li>
              <li>Divide that circumference (in mm) by 3.14 to find your inner diameter.</li>
            </ol>
          </div>
        </div>

        <button onClick={onClose} className="btn-primary mt-6 w-full">
          {selectedSize ? `Continue with size ${selectedSize}` : 'Got it'}
        </button>
      </div>
    </Modal>
  )
}
