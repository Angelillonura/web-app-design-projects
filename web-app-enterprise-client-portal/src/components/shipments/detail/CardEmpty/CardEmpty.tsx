import { Card, CardContent, CardHeader, Typography } from '@mui/material'

// ============================================================
// Interfaces
// ============================================================

interface CardEmptyProps {
  title: string
  icon: string
  description: string
}

// ============================================================
// Componente
// ============================================================

export const CardEmpty = ({ title, icon, description }: CardEmptyProps) => {
  return (
    <Card>
      <CardHeader
        avatar={<i className={icon} />}
        title={title}
        titleTypographyProps={{ variant: 'h5' }}
        sx={{ '& .MuiCardHeader-avatar': { mr: 3 } }}
      />
      <CardContent className='flex flex-col gap-6 pbe-5'>
        <Typography>{description}</Typography>
      </CardContent>
    </Card>
  )
}

// export default CardEmpty
