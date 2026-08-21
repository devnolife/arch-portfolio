import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './views/Home';
import { About } from './views/About';
import { Projects } from './views/Projects';
import { Contact } from './views/Contact';
import { Resume } from './views/Resume';
import { Page } from './types';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (page) {
      case Page.HOME: return <Home />;
      case Page.ABOUT: return <About />;
      case Page.PROJECTS: return <Projects />;
      case Page.CONTACT: return <Contact />;
      case Page.RESUME: return <Resume />;
      default: return <Home />;
    }
  };

  return (
    <Layout activePage={page} onNavigate={setPage}>
       <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 20, scale: 0.95, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, scale: 0.95, filter: "blur(4px)" }}
            transition={{ 
              duration: 0.4, 
              ease: [0.22, 1, 0.36, 1]
            }}
            className="h-full w-full"
          >
            {renderPage()}
          </motion.div>
       </AnimatePresence>
    </Layout>
  );
};

export default App;