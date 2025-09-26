import { motion } from 'motion/react';
import { TeamMember } from './TeamMember';

interface TeamSectionProps {
  title: string;
  members: Array<{ name: string; designation: string; photo: string }>;
  index: number;
}

export function TeamSection({ title, members, index }: TeamSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="mb-32"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-200 uppercase tracking-widest">
          {title}
        </h2>
      </motion.div>
      
      <div className="flex flex-wrap justify-center gap-24 max-w-7xl mx-auto">
        {members.map((member, memberIndex) => (
          <TeamMember
            key={`${title}-${member.name}`}
            name={member.name}
            designation={member.designation}
            photo={member.photo}
            index={memberIndex}
          />
        ))}
      </div>
    </motion.section>
  );
}