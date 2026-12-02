import { useState } from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';

import { Header } from '../Header';
import { Sidebar } from '../Sidebar';
import { News } from '../News';
import { Brands } from '../Brands';
import { FAQ } from '../FAQ';
import { Products } from '../Products';
import { Feedback } from '../Feedback';
import { Projects } from '../Projects';
import { CatalogImport } from '../CatalogImport/CatalogImport';
import { SIDEBAR_ITEMS } from '../../constants';

export const Home = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [itemOpen, setItemOpen] = useState(SIDEBAR_ITEMS[0].name);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const componentNames = {
    [SIDEBAR_ITEMS[0].name]: News,
    [SIDEBAR_ITEMS[1].name]: Brands,
    [SIDEBAR_ITEMS[2].name]: FAQ,
    [SIDEBAR_ITEMS[3].name]: Products,
    [SIDEBAR_ITEMS[4].name]: Feedback,
    [SIDEBAR_ITEMS[5].name]: Projects,
    [SIDEBAR_ITEMS[6].name]: CatalogImport,
  };

  const SomeComponent = componentNames[itemOpen];

  const title = SIDEBAR_ITEMS.find(({ name }) => name === itemOpen)?.text;

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Header
        handleDrawerToggle={handleDrawerToggle}
        title={title}
      />
      <Sidebar
        selectedItem={itemOpen}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        onChangeItemSidebar={(name: string) => {
          setItemOpen(name);
          setMobileOpen(false);
        }}
      />
      <SomeComponent />
    </Box>
  );
};
