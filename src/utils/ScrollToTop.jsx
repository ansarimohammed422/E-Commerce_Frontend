import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  console.log('[ScrollToTop - Simplified] Component rendered. Current pathname:', pathname);

  useEffect(() => {
    console.log('[ScrollToTop - Simplified] useEffect triggered for pathname:', pathname);
    console.log('[ScrollToTop - Simplified] Attempting INSTANT scroll to top.');
    window.scrollTo(0, 0); // Only instant scroll
  }, [pathname]);

  return null;
};

export default ScrollToTop;