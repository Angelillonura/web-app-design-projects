'use client'

import { useCallback, useState } from 'react'

import { Card, CardContent, CardHeader, Typography, Button } from '@mui/material'

import tableStyles from '@core/styles/table.module.css'

import { ModalDetailMaterial } from '../ModalDetailMaterial'

import type { MaterialShipment } from '@/interfaces/shipment'

// ============================================================
// Interfaces
// ============================================================

interface MaterialTableProps {
  materials: MaterialShipment[]
}

// ============================================================
// Componente
// ============================================================

export const MaterialTable = ({ materials }: MaterialTableProps) => {
  const [openModal, setOpenModal] = useState(false)
  const [materialSelected, setMaterialSelected] = useState<MaterialShipment | null>(null)

  const selectMaterial = useCallback((material: MaterialShipment) => {
    setMaterialSelected(material)
    setOpenModal(true)
  }, [])

  return (
    <>
      <Card sx={{ width: '100%' }}>
        <CardHeader
          avatar={<i className='tabler-wood text-xl' />}
          title='Materiales'
          titleTypographyProps={{ variant: 'h5' }}
          sx={{ '& .MuiCardHeader-avatar': { mr: 3 } }}
        />
        <CardContent>
          <div className='overflow-x-auto'>
            <table className={tableStyles.table}>
              <thead className='uppercase'>
              <tr className='border-be'>
                <th className='leading-6 plb-4 pis-6 pli-2'>Nombre</th>
                <th className='leading-6 plb-4 pli-2'>Dimensiones</th>
                <th className='leading-6 plb-4 pli-2'>Piezas</th>
                <th className='leading-6 plb-4 pie-6 pli-2 text-right'>Acción</th>
              </tr>
              </thead>
              <tbody>
              {materials.map((row, index) => (
                <tr key={row.shipmentMaterialId || index} className='border-0'>
                  <td className='pis-6 pli-2 plb-3'>
                    <Typography color='text.primary'>{row.material}</Typography>
                  </td>
                  <td className='pli-2 plb-3'>
                    <Typography color='text.primary' variant='body2'>
                      {row.heigth} cm x {row.high} cm x {row.width} cm
                    </Typography>
                  </td>
                  <td className='pli-2 plb-3'>
                    <Typography color='text.primary' variant='body2'>
                      {row.piece} Piezas
                    </Typography>
                  </td>
                  <td className='pli-2 plb-3'>
                    <div style={{ textAlign: 'end' }}>
                      <Button
                        variant='contained'
                        sx={{ width: '100px', marginLeft: 'auto' }}
                        onClick={() => selectMaterial(row)}
                      >
                        Ver más
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {materialSelected && (
        <ModalDetailMaterial
          openModal={openModal}
          setOpenModal={setOpenModal}
          material={materialSelected}
        />
      )}
    </>
  )
}

// export default MaterialTable
