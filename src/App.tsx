import { motion } from 'motion/react';
import { TeamSection } from './components/TeamSection';
import { AboutSection } from './components/AboutSection';
import './styles/globals.css';



const commonPhoto = 'https://images.unsplash.com/photo-1568585105565-e372998a195d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHN1aXQlMjBjb3Jwb3JhdGUlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NTg4MjYyNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

const teamData = [
  {
    title: 'CONVENER',
    members: [
      { name: 'ALEX JOHNSON', designation: 'PRESIDENT', photo: commonPhoto },
      { name: 'SARAH CHEN', designation: 'VICE PRESIDENT', photo: commonPhoto }
    ]
  },
  {
    title: 'ADVISORY',
    members: [
      { name: 'MICHAEL TORRES', designation: 'SENIOR ADVISOR', photo: commonPhoto },
      { name: 'EMILY RODRIGUEZ', designation: 'STRATEGIC ADVISOR', photo: commonPhoto },
      { name: 'DAVID PARK', designation: 'TECHNICAL ADVISOR', photo: commonPhoto }
    ]
  },
  {
    title: 'CHIEFS',
    members: [
      { name: 'JENNIFER WILLIAMS', designation: 'CHIEF EXECUTIVE', photo: commonPhoto },
      { name: 'ROBERT ANDERSON', designation: 'CHIEF OPERATIONS', photo: commonPhoto },
      { name: 'LISA THOMPSON', designation: 'CHIEF TECHNOLOGY', photo: commonPhoto },
      { name: 'JAMES MARTINEZ', designation: 'CHIEF MARKETING', photo: commonPhoto }
    ]
  },
  {
    title: 'LIAISONS',
    members: [
      { name: 'AMANDA GARCIA', designation: 'EXTERNAL LIAISON', photo: commonPhoto },
      { name: 'KEVIN LEE', designation: 'INTERNAL LIAISON', photo: commonPhoto }
    ]
  },
  {
    title: 'SECRETARIES',
    members: [
      { name: 'SOPHIA TAYLOR', designation: 'EXECUTIVE SECRETARY', photo: commonPhoto },
      { name: 'NATHAN BROWN', designation: 'ADMINISTRATIVE SECRETARY', photo: commonPhoto },
      { name: 'OLIVIA DAVIS', designation: 'OPERATIONS SECRETARY', photo: commonPhoto }
    ]
  },
  {
    title: 'CORPORATE RELATIONS AND EXTERNAL AFFAIRS',
    members: [
      { name: 'DANIEL WILSON', designation: 'CORPORATE RELATIONS HEAD', photo: commonPhoto },
      { name: 'RACHEL MOORE', designation: 'EXTERNAL AFFAIRS MANAGER', photo: commonPhoto }
    ]
  },
  {
    title: 'EVENT EXECUTION',
    members: [
      { name: 'CARLOS RIVERA', designation: 'EVENT MANAGER', photo: commonPhoto },
      { name: 'MAYA PATEL', designation: 'LOGISTICS COORDINATOR', photo: commonPhoto },
      { name: 'ETHAN CLARK', designation: 'EXECUTION SPECIALIST', photo: commonPhoto }
    ]
  },
  {
    title: 'FINANCE',
    members: [
      { name: 'GRACE KUMAR', designation: 'FINANCE HEAD', photo: commonPhoto },
      { name: 'TYLER HALL', designation: 'TREASURER', photo: commonPhoto }
    ]
  },
  {
    title: 'MARKETING AND OUTREACH',
    members: [
      { name: 'ARIA SINGH', designation: 'MARKETING HEAD', photo: commonPhoto },
      { name: 'LUCAS WRIGHT', designation: 'OUTREACH COORDINATOR', photo: commonPhoto },
      { name: 'ZARA ADAMS', designation: 'BRAND MANAGER', photo: commonPhoto }
    ]
  },
  {
    title: 'MULTIMEDIA & DESIGN SECRETARY',
    members: [
      { name: 'ISABELLA CHEN', designation: 'DESIGN HEAD', photo: commonPhoto },
      { name: 'MASON RODRIGUEZ', designation: 'MULTIMEDIA SECRETARY', photo: commonPhoto }
    ]
  },
  {
    title: 'OPERATIONS AND VENUE',
    members: [
      { name: 'NOAH MILLER', designation: 'OPERATIONS HEAD', photo: commonPhoto },
      { name: 'AVA JOHNSON', designation: 'VENUE COORDINATOR', photo: commonPhoto }
    ]
  },
  {
    title: 'PUBLIC RELATIONS',
    members: [
      { name: 'LIAM GARCIA', designation: 'PR HEAD', photo: commonPhoto },
      { name: 'EMMA TAYLOR', designation: 'COMMUNICATIONS MANAGER', photo: commonPhoto },
      { name: 'CONNOR LEWIS', designation: 'MEDIA RELATIONS', photo: commonPhoto }
    ]
  },
  {
    title: 'SOCIAL MEDIA',
    members: [
      { name: 'HARPER WALKER', designation: 'SOCIAL MEDIA HEAD', photo: commonPhoto },
      { name: 'ELIJAH HALL', designation: 'CONTENT MANAGER', photo: commonPhoto }
    ]
  },
  {
    title: 'SPONSORSHIP',
    members: [
      { name: 'CHARLOTTE YOUNG', designation: 'SPONSORSHIP HEAD', photo: commonPhoto },
      { name: 'OWEN MARTIN', designation: 'PARTNERSHIP MANAGER', photo: commonPhoto },
      { name: 'AMELIA WHITE', designation: 'SPONSOR RELATIONS', photo: commonPhoto }
    ]
  },
  {
    title: 'START-UP CONNECT',
    members: [
      { name: 'BENJAMIN HARRIS', designation: 'STARTUP LIAISON', photo: commonPhoto },
      { name: 'EVELYN GREEN', designation: 'CONNECT COORDINATOR', photo: commonPhoto }
    ]
  },
  {
    title: 'WEBSITE AND BROADCASTING',
    members: [
      { name: 'ALEXANDER BAKER', designation: 'WEB DEVELOPER', photo: commonPhoto },
      { name: 'VICTORIA NELSON', designation: 'BROADCAST MANAGER', photo: commonPhoto },
      { name: 'GABRIEL KING', designation: 'TECHNICAL LEAD', photo: commonPhoto }
    ]
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header Section */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-24 px-4"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold text-gray-200 mb-6 tracking-wider"
        >
          OUR TEAM
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto"
        >
          Contact for any queries, questions and ideas
        </motion.p>
      </motion.header>

      {/* Team Sections */}
      <div className="px-4 pb-32">
        {teamData.map((section, index) => (
          <TeamSection
            key={section.title}
            title={section.title}
            members={section.members}
            index={index}
          />
        ))}
      </div>

      {/* About Section */}
      <AboutSection />
    </div>
  );
}