import { useEffect } from 'react';
import { firebaseEnv } from '../../services/firebase';

// Shown only on staging builds (npm run build:staging), never on the live admin.
// Small, fixed and click-through, so it never covers a button.
const style = {
  position: 'fixed',
  bottom: 12,
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 99999,
  pointerEvents: 'none',
  background: '#b3261e',
  color: '#fff',
  padding: '6px 14px',
  borderRadius: 999,
  font: '600 13px/1.3 system-ui, sans-serif',
  boxShadow: '0 2px 8px rgba(0,0,0,.25)',
  whiteSpace: 'nowrap',
};

function StagingBanner() {
  const isStaging = firebaseEnv === 'staging';
  useEffect(() => {
    if (isStaging && !document.title.startsWith('[TEST]')) {
      document.title = `[TEST] ${document.title}`;
    }
  }, [isStaging]);
  if (!isStaging) return null;
  return (
    <div role='status' style={style}>
      Test admin · staging data, not the live shop
    </div>
  );
}

export default StagingBanner;
