import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ImagePreviewGrid() {
  const { state, dispatch } = useApp();
  const { uploadedImages } = state;

  if (!uploadedImages.length) return null;

  return (
    <div className="mt-6">
      <p className="text-slate-400 text-sm mb-3">{uploadedImages.length} image{uploadedImages.length > 1 ? 's' : ''} selected</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        <AnimatePresence>
          {uploadedImages.map(img => (
            <motion.div key={img.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative group aspect-square rounded-xl overflow-hidden border border-white/10">
              <img src={img.preview} alt={img.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <button
                onClick={() => dispatch({ type: 'REMOVE_IMAGE', payload: img.id })}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X size={10} className="text-white" />
              </button>
              <p className="absolute bottom-0 left-0 right-0 text-[9px] text-white bg-black/60 px-1 py-0.5 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                {img.name}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
