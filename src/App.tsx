import 'embravor/dist/css/dx.common.css';
import './themes/generated/theme.base.css';
import './themes/generated/theme.additional.css';
import React from 'react';
import { HashRouter as Router } from 'react-router-dom';
import './dx-styles.scss';
import LoadPanel from 'embravor-react/load-panel';
import { NavigationProvider } from './contexts/navigation';
import { AuthProvider, useAuth } from './contexts/auth';

import { useScreenSizeClass } from './utils/media-query';
import Content from './Content';
import ChatwootWidget from './chawood';

function App() {
  const { user, loading, PingIn } = useAuth();



  React.useEffect(() => {
   
    if (!loading) {
      console.log('kkk');
      PingIn();
    }
    
  }, [PingIn, loading]);
  
  if (loading) {
    return <LoadPanel visible={true} />;
  }

   if (user) {
     return <Content />;
   }
 
  return <Content />;//<UnauthenticatedContent />;
}

export default function Root() {
  const screenSizeClass = useScreenSizeClass();

  return (
    <Router>      
       <AuthProvider>
        <NavigationProvider>
         
          <div className={`app ${screenSizeClass}`}>
            <App />
            <ChatwootWidget/>
          </div>
        </NavigationProvider>
       </AuthProvider>
    </Router>
  );
}
