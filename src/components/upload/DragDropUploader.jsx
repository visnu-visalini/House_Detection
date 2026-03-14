import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, ImagePlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { uid } from '../../utils/helpers';

export default function DragDropUploader() {
  const { dispatch } = useApp();

  const onDrop = useCallback(accepted => {
    const images = accepted.map(file => ({
      id: uid(),
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
    }));
    dispatch({ type: 'ADD_IMAGES', payload: images });
  }, [dispatch]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    multiple: true,
  });

  return (
    <motion.div
      {...getRootProps()}
      whileHover={{ scale: 1.01 }}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-16 text-center transition-all duration-300
        ${isDragActive
          ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_40px_rgba(99,102,241,0.3)]'
          : 'border-white/20 hover:border-indigo-500/60 bg-white/[0.02]'}`}>
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ y: isDragActive ? -8 : 0 }}
          className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
          {isDragActive ? <Upload size={28} className="text-indigo-400" /> : <ImagePlus size={28} className="text-indigo-400" />}
        </motion.div>
        <div>
          <p className="text-white font-semibold text-lg">
            {isDragActive ? 'Drop images here' : 'Drag & drop property images'}
          </p>
          <p className="text-slate-500 text-sm mt-1">or click to browse — JPG, PNG, WEBP supported</p>
        </div>
        <span className="badge bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs">
          Multiple images supported
        </span>
      </div>
    </motion.div>
  );
}
