import React from 'react';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';

interface InfoDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  text: string;
}

// Dimuat malas dari InfoTooltip (mobile) supaya vaul tidak masuk bundel awal.
const InfoDrawer: React.FC<InfoDrawerProps> = ({ open, onOpenChange, title, text }) => (
  <Drawer open={open} onOpenChange={onOpenChange}>
    <DrawerContent>
      <DrawerHeader className="text-left">
        <DrawerTitle className="text-base">{title}</DrawerTitle>
        <DrawerDescription className="text-sm leading-relaxed text-foreground pt-2">
          {text}
        </DrawerDescription>
      </DrawerHeader>
      <div className="h-6" />
    </DrawerContent>
  </Drawer>
);

export default InfoDrawer;
