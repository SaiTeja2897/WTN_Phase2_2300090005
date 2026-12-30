import { useEffect, useRef } from 'react';

function withLogger(WrappedComponent, componentLabel) {
  function LoggedComponent(props) {
    const isMounted = useRef(false);
    const label =
      componentLabel || WrappedComponent.displayName || WrappedComponent.name || 'Component';

    useEffect(() => {
      console.log(`[withLogger] ${label} mounted with props:`, props);
      return () => {
        console.log(`[withLogger] ${label} unmounted`);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (!isMounted.current) {
        isMounted.current = true;
        return;
      }
      console.log(`[withLogger] ${label} props updated:`, props);
    });

    return (
      <div className="hoc-wrapper">
        <span className="hoc-badge">withLogger({label})</span>
        <WrappedComponent {...props} />
      </div>
    );
  }

  LoggedComponent.displayName = `withLogger(${componentLabel || WrappedComponent.name || 'Component'})`;
  return LoggedComponent;
}

export default withLogger;
