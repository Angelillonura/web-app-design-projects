'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { useRouter, useParams } from 'next/navigation'

import { Box, Card, CardContent, Typography } from '@mui/material'
import Button from '@mui/material/Button'
import { sileo } from 'sileo'

import type { Locale } from '@configs/i18n'
import { getLocalizedUrl } from '@/utils/i18n'
import Spinner from '@/components/spinner/Spinner'
import { getShipmentBoard } from '@/services/shipment/shipment.service'


import type { IShipmentBoard } from '@/interfaces/shipment/KanbanBoard'
import { DEFAULT_SHIPMENT_BOARD, BOARD_COLUMNS } from '@/interfaces/shipment/KanbanBoard'
import {KanbanColumn} from "@components/shipments";

// ============================================================
// Componente
// ============================================================

export const KanbanBoard = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [shipmentBoardData, setShipmentBoardData] = useState<IShipmentBoard>(DEFAULT_SHIPMENT_BOARD)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasLoadedOnce = useRef(false)

  // ============================================================
  // Fetch
  // ============================================================

  const fetchBoardData = useCallback(async () => {
    setLoading(true)

    try {
      const response = await getShipmentBoard()

      if ((response as { error?: boolean }).error) {
        setShipmentBoardData(DEFAULT_SHIPMENT_BOARD)

        if (!hasLoadedOnce.current) {
          setError('Error al recuperar las órdenes del tablero')
        } else {
          sileo.error({ title: 'Error', description: 'No se pudieron recuperar las órdenes del tablero' })
        }
      } else {
        setShipmentBoardData(response as IShipmentBoard)
        hasLoadedOnce.current = true
      }
    } catch {
      setShipmentBoardData(DEFAULT_SHIPMENT_BOARD)

      if (!hasLoadedOnce.current) {
        setError('Error al recuperar las órdenes del tablero')
      } else {
        sileo.error({ title: 'Error', description: 'No se pudieron recuperar las órdenes del tablero' })
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBoardData()
  }, [fetchBoardData])

  // ============================================================
  // Computed
  // ============================================================

  const totalOrders =
    shipmentBoardData.countAssigned +
    shipmentBoardData.countAccepted +
    shipmentBoardData.countInProgress +
    shipmentBoardData.countAttended +
    shipmentBoardData.countCanceled

  // ============================================================
  // Handlers
  // ============================================================

  const handleCreateOrder = useCallback(() => {
    router.push(getLocalizedUrl('/shipments/new', locale as Locale))
  }, [router, locale])


  if (error) {
    throw error;
  }

  // ============================================================
  // Render
  // ============================================================

  return (
    <>
      {loading && <Spinner />}

      {/* ===== HEADER ===== */}
      <Box sx={{ px: 3, pt: 2, pb: 3 }}>
        {/* Title row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant='h4' fontWeight={700}>
              Órdenes de trabajo
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              {totalOrders} {totalOrders === 1 ? 'orden' : 'órdenes'} en total
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant='tonal'
              color='secondary'
              startIcon={<i className='tabler-refresh' />}
              onClick={fetchBoardData}
            >
              Actualizar
            </Button>
            <Button
              variant='contained'
              startIcon={<i className='tabler-plus' />}
              onClick={handleCreateOrder}
            >
              Crear orden
            </Button>
          </Box>
        </Box>

        {/* Stats summary */}
        <Box sx={{ display: 'flex', gap: 2, mb: 1, overflowX: 'auto' }}>
          {BOARD_COLUMNS.map(col => {
            const count = shipmentBoardData[col.countKey]

            return (
              <Card
                key={col.key}
                variant='outlined'
                sx={{
                  flex: 1,
                  minWidth: 140,
                  borderTop: `3px solid ${col.color}`,
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: 3 }
                }}
              >
                <CardContent sx={{ py: 2, px: 2.5, '&:last-child': { pb: 2 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${col.color}18`
                      }}
                    >
                      <i className={col.icon} style={{ fontSize: 20, color: col.color }} />
                    </Box>
                    <Box>
                      <Typography variant='h5' fontWeight={700} lineHeight={1.2}>
                        {count}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {col.title}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            )
          })}
        </Box>
      </Box>

      {/* ===== BOARD ===== */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          px: 3,
          pb: 3,
          overflowX: 'auto',
          minHeight: 'calc(100vh - 300px)'
        }}
      >
        {BOARD_COLUMNS.map(col => (
          <KanbanColumn
            key={col.key}
            title={col.title}
            shipments={shipmentBoardData[col.key]}
            counter={shipmentBoardData[col.countKey]}
            color={col.color}
            icon={col.icon}
          />
        ))}
      </Box>
    </>
  )
}

export default KanbanBoard
