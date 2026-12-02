import { AnimatePresence, motion } from 'framer-motion';
import { Download, Share, X } from 'lucide-react';
import { useEffect, useState } from 'react';

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

export default function InstallButton() {
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);

  useEffect(() => {
    const onPrompt = (event) => {
      event.preventDefault();
      setPrompt(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function install() {
    if (prompt) {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') setInstalled(true);
      setPrompt(null);
    } else if (isIos) {
      setShowIosHelp(true);
    }
  }

  if (installed) return null;
  return (
    <>
      <motion.button className="install-button" type="button" onClick={install} whileTap={{ scale: 0.96 }}>
        <Download size={15} /> Install app
      </motion.button>
      <AnimatePresence>
        {showIosHelp && (
          <motion.div className="install-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowIosHelp(false)}>
            <motion.div className="install-modal" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" className="install-modal-close" onClick={() => setShowIosHelp(false)} aria-label="Close"><X size={18} /></button>
              <div className="install-modal-icon"><Share size={23} /></div>
              <h2>Add to your Home Screen</h2>
              <p>In Safari, tap <Share size={14} className="inline-icon" /> <strong>Share</strong>, then choose <strong>Add to Home Screen</strong> to install Emerald Calc.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
