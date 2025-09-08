import { Button } from '../dataEntry';
import CloseIcon from '../icons/CloseIcon';

interface HeaderProps {
  onClose: () => void;
}

const AdminPanelHeader = ({ onClose }: HeaderProps) => {
  return (
    <>
      <header className='flex justify-between px-4 py-4'>
        <div>
          <h1 className='font-goodHeadlineXcond text-3xl uppercase text-black'>
            Admin panel
          </h1>
          <p className='text-black text-opacity-70'>
            Here you can easily edit courses
          </p>
        </div>
        <div>
          <Button
            className='h-8 w-8 px-0 py-0'
            onClick={onClose}
          >
            <CloseIcon />
          </Button>
        </div>
      </header>
      <div className='px-4 pb-2 font-goodHeadlineMedium uppercase tracking-wider text-indigo'>
        Courses
      </div>
    </>
  );
};

export default AdminPanelHeader;
