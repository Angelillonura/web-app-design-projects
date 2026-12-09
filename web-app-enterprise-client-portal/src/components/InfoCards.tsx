import React from 'react';

import Image from 'next/image';

// Componentes de MUI
import {
  Card,
  CardContent,
  IconButton,
  Tooltip,
  Typography,
  Box,
  Stack
} from '@mui/material';

import { alpha } from '@mui/material/styles';
import { sileo } from 'sileo';

interface InfoCardProps {
  title: string;
  subtitle: string;
  value: string | number;
  borderColor: string;
  src?: string;
  icon?: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({
                                             title,
                                             subtitle,
                                             value,
                                             borderColor,
                                             src,
                                             icon
                                           }) => {

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(String(value));
    sileo.info({ title: 'Info', description: `Valor copiado: ${value}` });
  };

  return (
    <Card
      sx={{
        height: '100%',
        borderBottom: `4px solid ${borderColor}`,
        boxShadow: 3,
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
    >
      <CardContent>
        <Stack spacing={2}>

          {/* Cabecera: Icono/Imagen + Título */}
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: 56,
                height: 56,
                borderRadius: 2,
                bgcolor: alpha(borderColor, 0.1),
                p: 1,
                color: borderColor
              }}
            >
              {/* Lógica: Si hay icono, úsalo. Si no, usa la imagen (src) */}
              {icon ? (
                icon
              ) : src ? (
                <Image
                  src={src}
                  alt={title}
                  width={40}
                  height={40}
                  style={{ objectFit: 'contain' }}
                />
              ) : null}
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {title}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {subtitle}
              </Typography>
            </Box>
          </Stack>

          {/* Cuerpo: Valor + Botón Copiar */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              pt: 1,
              borderTop: '1px dashed',
              borderColor: 'divider'
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              {value}
            </Typography>

            <Tooltip title="Copiar valor" arrow>
              <IconButton
                size="small"
                onClick={handleCopy}
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: borderColor }
                }}
              >
                <i className='tabler-copy' style={{ fontSize: '1.2rem' }} />
              </IconButton>
            </Tooltip>
          </Stack>

        </Stack>
      </CardContent>
    </Card>
  );
};

export default InfoCard;
