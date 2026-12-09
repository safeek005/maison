import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const rows = [
  { size: 'XS', chest: '84–88 cm', waist: '66–70 cm', hip: '90–94 cm', uk: '6 / 34' },
  { size: 'S', chest: '89–93 cm', waist: '71–75 cm', hip: '95–99 cm', uk: '8–10 / 36–38' },
  { size: 'M', chest: '94–99 cm', waist: '76–81 cm', hip: '100–105 cm', uk: '12 / 40' },
  { size: 'L', chest: '100–106 cm', waist: '82–88 cm', hip: '106–112 cm', uk: '14 / 42' },
  { size: 'XL', chest: '107–113 cm', waist: '89–95 cm', hip: '113–119 cm', uk: '16 / 44' },
  { size: 'XXL', chest: '114–120 cm', waist: '96–102 cm', hip: '120–126 cm', uk: '18 / 46' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#090909]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="dialog"
            aria-modal="true"
            aria-label="MAISON Size Guide"
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-[#F5F3EE] p-6 sm:p-10 border border-[#D9D1C5] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between border-b border-[#D9D1C5] pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#81796F]">
                  Fit &amp; Proportions
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[#171717]">Size Guide</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="p-1.5 text-[#81796F] hover:text-[#171717]"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#81796F]">
              MAISON silhouettes are tailored with subtle architectural drape. For oversized
              streetwear and outerwear, take your regular size for an intentional relaxed fit,
              or size down for closer proportions.
            </p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#171717] text-[10px] uppercase tracking-[0.2em] text-[#81796F]">
                    <th className="py-3 pr-4 font-medium">Size</th>
                    <th className="py-3 px-4 font-medium">Chest</th>
                    <th className="py-3 px-4 font-medium">Waist</th>
                    <th className="py-3 px-4 font-medium">Hip</th>
                    <th className="py-3 pl-4 font-medium">Intl / EU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9D1C5]">
                  {rows.map((row) => (
                    <tr key={row.size} className="text-[#171717]">
                      <td className="py-3 pr-4 font-medium">{row.size}</td>
                      <td className="py-3 px-4">{row.chest}</td>
                      <td className="py-3 px-4">{row.waist}</td>
                      <td className="py-3 px-4">{row.hip}</td>
                      <td className="py-3 pl-4 text-[#81796F]">{row.uk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
