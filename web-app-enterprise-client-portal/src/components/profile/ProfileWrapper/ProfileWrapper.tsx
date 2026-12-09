import React from 'react';

import { Card, CardContent, CardHeader } from "@mui/material";

import { TaxData } from '../TaxData';


export const ProfileWrapper = () => {
  return (
    <Card>
      <CardHeader title='Mi perfil' className='pbe-0' />

      <CardContent className='flex flex-col gap-5 max-md:gap-5 max-[1015px]:gap-[62px] max-[1051px]:gap-10 max-[1200px]:gap-5 max-[1310px]:gap-10'>
        <TaxData />
      </CardContent>
    </Card>
  );
}

