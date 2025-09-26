import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TeamMemberProps {
  name: string;
  designation: string;
  photo: string;
  index: number;
}

export function TeamMember({ name, designation, photo, index }: TeamMemberProps) {
  const [isHovered, setIsHovered] = useState(false);
  const nameParts = name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="flex flex-col items-center"
    >
      <div
        className="relative w-72 h-72 rounded-2xl overflow-hidden cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <ImageWithFallback
          src={photo}
          alt={name}
          className="w-full h-full object-cover object-center"
        />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ y: -30, opacity: 0, scale: 0.8 }}
              animate={{ 
                y: isHovered ? 0 : -30,
                opacity: isHovered ? 1 : 0,
                scale: isHovered ? 1 : 0.8
              }}
              transition={{ duration: 0.3, delay: 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="p-2 rounded-full bg-gray-900/70 hover:bg-blue-500 transition-colors duration-300 backdrop-blur-sm cursor-pointer"
            >
              <Linkedin className="w-5 h-5 text-gray-200" />
            </motion.div>
            
            <motion.div
              initial={{ y: 30, opacity: 0, scale: 0.8 }}
              animate={{ 
                y: isHovered ? 0 : 30,
                opacity: isHovered ? 1 : 0,
                scale: isHovered ? 1 : 0.8
              }}
              transition={{ duration: 0.3, delay: 0.15 }}
              whileHover={{ scale: 1.1 }}
              className="p-2 rounded-full bg-gray-900/70 hover:bg-red-500 transition-colors duration-300 backdrop-blur-sm cursor-pointer"
            >
              <Mail className="w-5 h-5 text-gray-200" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
        className="mt-8 text-center"
      >
        <div className="text-gray-200 uppercase tracking-wider mb-2">
          <div className="text-lg font-semibold">{firstName}</div>
          <div className="text-lg font-semibold">{lastName}</div>
        </div>
        <div className="text-gray-400 text-sm uppercase tracking-wide px-2">
          {designation}
        </div>
      </motion.div>
    </motion.div>
  );
}