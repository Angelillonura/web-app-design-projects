'use client'

import { Box, Typography, Chip } from '@mui/material'


import type { KanbanColumnProps } from '@/interfaces/shipment/KanbanBoard'
import {KanbanCard} from "@components/shipments";

// ============================================================
// Componente
// ============================================================

export const KanbanColumn = ({ title, shipments, counter, color, icon }: KanbanColumnProps) => {
  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 260,
        maxWidth: 320,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Column header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
          px: 0.5
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: color,
              flexShrink: 0
            }}
          />
          <Typography variant='subtitle1' fontWeight={600}>
            {title}
          </Typography>
          <Chip
            label={counter}
            size='small'
            sx={{
              height: 22,
              minWidth: 28,
              fontWeight: 700,
              fontSize: '0.75rem',
              backgroundColor: `${color}18`,
              color
            }}
          />
        </Box>
      </Box>

      {/* Card list — scrollable */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          pr: 0.5,
          '&::-webkit-scrollbar': { width: 4 },
          '&::-webkit-scrollbar-thumb': { borderRadius: 2, backgroundColor: 'divider' }
        }}
      >
        {shipments?.map(task => (
          <KanbanCard key={task.shipmentId} shipment={task} accentColor={color} />
        ))}

        {/* Empty state */}
        {(!shipments || shipments.length === 0) && (
          <Box
            sx={{
              py: 5,
              px: 2,
              textAlign: 'center',
              border: '1px dashed',
              borderColor: 'divider',
              borderRadius: 2
            }}
          >
            <i className={icon} style={{ fontSize: 28, color, opacity: 0.4 }} />
            <Typography variant='body2' color='text.disabled' sx={{ mt: 1 }}>
              Sin órdenes
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  )
}

// export default KanbanColumn
