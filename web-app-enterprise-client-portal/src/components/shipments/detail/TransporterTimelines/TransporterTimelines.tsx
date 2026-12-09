'use client'

import { Avatar, Box, CardHeader, Typography } from '@mui/material'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab'
import MuiTimeline from '@mui/lab/Timeline'
import { styled } from '@mui/material/styles'
import type { TimelineProps } from '@mui/lab/Timeline'

import type { IContainer, IMemberOperatorDTO, ITruckDTO } from '@/interfaces/shipment'

// ============================================================
// Interfaces
// ============================================================

interface TransporterTimelineProps {
  memberOperator: IMemberOperatorDTO
  truck: ITruckDTO
  container: IContainer[]
}

// ============================================================
// Styled — FUERA del componente (no se re-crea cada render)
// ============================================================

const Timeline = styled(MuiTimeline)<TimelineProps>({
  paddingLeft: 0,
  paddingRight: 0,
  '& .MuiTimelineItem-root': {
    width: '100%',
    '&:before': {
      display: 'none'
    }
  }
})

const DEFAULT_AVATAR = '/images/avatars/1.png'

// ============================================================
// Componente
// ============================================================

export const TransporterTimeline = ({ memberOperator, truck, container }: TransporterTimelineProps) => {
  return (
    <Card>
      <CardHeader
        avatar={<i className='tabler-package-export text-xl' />}
        title='Información del transporte'
        titleTypographyProps={{ variant: 'h5' }}
        sx={{ '& .MuiCardHeader-avatar': { mr: 3 } }}
      />
      <CardContent className='flex flex-col gap-6 pbe-5'>
        <Timeline>
          {/* Operador */}
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color='primary' variant='tonal'>
                <Avatar alt={memberOperator.firstName} src={memberOperator.imgUrl ?? DEFAULT_AVATAR} />
              </TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <div className='flex flex-wrap items-center justify-between gap-x-2 mbe-2.5'>
                <Typography className='font-medium' color='text.primary'>
                  Operador
                </Typography>
              </div>
              <Typography className='mbe-2'>
                {memberOperator.firstName} {memberOperator.lastName}
              </Typography>
              <Typography className='mbe-2'>{memberOperator.taxId}</Typography>
            </TimelineContent>
          </TimelineItem>

          {/* Camión */}
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot color='success' variant='tonal'>
                <Avatar alt={truck.brand} src={truck.imgUrl} />
              </TimelineDot>
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <div className='flex flex-wrap items-center justify-between gap-x-2 mbe-2.5'>
                <Typography className='font-medium' color='text.primary'>
                  Camión
                </Typography>
              </div>
              <Box>
                <Typography className='mbe-2'>
                  {truck.brand} {truck.model}
                </Typography>
                <Typography>Placas: {truck.plate}</Typography>
              </Box>
            </TimelineContent>
          </TimelineItem>

          {/* Contenedores */}
          {container.map((cont, index) => (
            <TimelineItem key={cont.idTruckContainer || index}>
              <TimelineSeparator>
                <TimelineDot color='info' variant='tonal'>
                  <Avatar alt={cont.brand} src={cont.imgUrl} />
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>
                <div className='flex flex-wrap items-center justify-between gap-x-2 mbe-2.5'>
                  <Typography className='font-medium' color='text.primary'>
                    Contenedor
                  </Typography>
                </div>
                <Typography className='mbe-2'>
                  {cont.brand} {cont.model}
                </Typography>
                <Typography>Placas: {cont.plates}</Typography>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardContent>
    </Card>
  )
}
