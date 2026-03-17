
import ScrollView from 'embravor-react/scroll-view';
import React, { useRef } from 'react';
import { Footer } from '../../components';
import './side-nav-inner-toolbar.scss';
import type { SideNavToolbarProps } from '../../types';

export default function SideNavInnerToolbar({ title, children }: React.PropsWithChildren<SideNavToolbarProps>) {
  const scrollViewRef = useRef<ScrollView>(null);
  return (            
    <ScrollView ref={scrollViewRef} className={'layout-body with-footer'}>
      <div className={'content'}>
        {React.Children.map(children, (item: any) => {
          return item.type !== Footer && item;
        })}
      </div>
      <div className={'content-block'}>
        {React.Children.map(children, (item: any) => {
          return item.type === Footer && item;
        })}
      </div>
    </ScrollView>   
  );
}

