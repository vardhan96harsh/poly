/* eslint-disable @typescript-eslint/no-unused-vars */
import { useApiContext } from '../contexts/ApiContext';
import { Popover, PopoverContent } from '../utility/Popover';
import { Tab } from '@headlessui/react';
import TabListItem from './TabListItem';
import TabPanel from './TabPanel';
import EditCourseComponent from './EditCourseComponent';
import FooterButtons from './FooterButtons';
import AdminPanelHeader from './AdminPanelHeader';

interface AdminPopoverProps {
  open: boolean;
  setIsAdminPanelOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AdminPopover = ({ open, setIsAdminPanelOpen }: AdminPopoverProps) => {
  const { data } = useApiContext();

  const handleCloseAdminPanel = () => {
    setIsAdminPanelOpen(false);
  };

  return (
    <Popover
      open={open}
      modal
      fixed
    >
      <PopoverContent className='fixed left-0 top-0 flex h-full w-full items-start overflow-hidden rounded-xl bg-black bg-opacity-10 py-8 backdrop-blur-md'>
        <div className='relative mx-auto flex max-h-[800px] w-full max-w-[1200px] flex-col bg-white bg-opacity-90 shadow-2xl'>
          <AdminPanelHeader onClose={handleCloseAdminPanel} />

          <div className='flex overflow-hidden border-b border-t border-black border-opacity-10'>
            <Tab.Group>
              <Tab.List className='flex=col flex max-w-[200px] flex-col overflow-auto border-r border-black border-opacity-10'>
                {data.map(({ code, title }) => (
                  <TabListItem
                    key={code}
                    label={title}
                  />
                ))}
              </Tab.List>
              <Tab.Panels className='flex-1'>
                {data.map((course, index) => (
                  <TabPanel key={course.code}>
                    <EditCourseComponent
                      key={course.code}
                      course={course}
                      index={index}
                    />
                  </TabPanel>
                ))}
              </Tab.Panels>
            </Tab.Group>
          </div>
          <FooterButtons data={data} />
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default AdminPopover;
