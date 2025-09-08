import ExpertMap from './ExpertMap';
import Header from './Header';
import NavigationTabs from './NavigationTabs';
import WhatIsIt from './WhatIsIt';
import { useApiContext } from './contexts/ApiContext';
import { useCallback, useEffect, useState } from 'react';
import AdminPopover from './admin/AdminPopover';

const AppWrapper = () => {
  const { isOwner } = useApiContext();
  const [adminPanelOpen, setIsAdminPanelOpen] = useState(false);

  const handleKeydown = useCallback(
    (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === ',') {
        if (isOwner) {
          setIsAdminPanelOpen(!adminPanelOpen);
        }
      }
    },
    [adminPanelOpen, isOwner]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeydown);

    return () => {
      window.removeEventListener('keydown', handleKeydown);
    };
  }, [handleKeydown]);

  return (
    <main>
      <section>
        <Header
          backgroundImage='bg-header'
          title='Poly Technical Expert Program'
          description='To help our customers and partners to acquire and demonstrate technical competency on Poly solutions, Poly University offers a training and certification program that provides a flexible, modular approach to learning.'
        />
      </section>
      <section className='bg-backgroundGray'>
        <WhatIsIt />
        <ExpertMap />
      </section>
      <section>
        <NavigationTabs />
      </section>
      <AdminPopover
        open={adminPanelOpen}
        setIsAdminPanelOpen={setIsAdminPanelOpen}
      />
    </main>
  );
};

export default AppWrapper;
