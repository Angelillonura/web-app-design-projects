'use client'

import Image from 'next/image'

import { Box, Card, CardContent, Typography } from '@mui/material'

import ImageOrigen from '@/assets/img/map/Marcador-Origen.png'
import ImageDestino from '@/assets/img/map/Marcador-Destino.png'

import type { AddressShipment } from '@/interfaces/shipment/Shipment'

// ============================================================
// Interfaces
// ============================================================

interface AddressCardProps {
  address: AddressShipment
  addressType: 'origin' | 'destination'
}

// ============================================================
// Componente
// ============================================================

export const AddressCard = ({ address, addressType }: AddressCardProps) => {
  const isOrigin = addressType === 'origin'

  return (
    <Card sx={{ display: 'flex', alignItems: 'center', p: 2, borderRadius: 2, boxShadow: 1 }}>
      <div>
        <Image
          src={isOrigin ? ImageOrigen.src : ImageDestino.src}
          alt={isOrigin ? 'Origen' : 'Destino'}
          width={50}
          height={50}
        />
      </div>
      <CardContent>
        <Typography variant='subtitle1' color='textSecondary' sx={{ fontWeight: 'bold' }}>
          {isOrigin ? 'Origen' : 'Destino'}
        </Typography>
        <Typography variant='h6' component='div' sx={{ fontWeight: 'bold' }}>
          {address.state}
        </Typography>
        <Typography variant='body2' color='textSecondary'>
          {address.address}
        </Typography>
        <Typography variant='body2' color='textSecondary'>
          Código Postal: <Box component='span' sx={{ fontWeight: 'bold' }}>{address.postalCode}</Box>
        </Typography>
      </CardContent>
    </Card>
  )
}

// export default AddressCard
