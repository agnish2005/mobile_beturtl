import { Outlet } from 'react-router-dom';
import Topbar from './Topbar';
import Bottombar from './Bottombar';

const DashboardLayout = () => {
  return (
    <div>
      <Topbar />
      <div style={styles.content}>
        <Outlet />
      </div>
      <Bottombar />
    </div>
  );
};

const styles = {
  content: {
  
    marginBottom: '60px',
    minHeight: 'calc(100vh - 120px)',
    backgroundColor: '#f5f5f5',
  },
};

export default DashboardLayout; // Make sure this line exists