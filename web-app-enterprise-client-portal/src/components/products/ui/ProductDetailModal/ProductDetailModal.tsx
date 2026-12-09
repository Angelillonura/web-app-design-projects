'use client'

import { useCallback, useEffect, useState } from 'react'

import { useParams, useRouter } from 'next/navigation'

// MUI Imports
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// Service Imports
import { getProductById } from '@/services/orders/products.service'

// Type Imports
import type { IProduct, TModalProductDetail } from '@/interfaces/orders/Products'

// Utils
import Spinner from '@/components/spinner/Spinner'
import { getLocalizedUrl } from '@/utils/i18n'

// Info Card Component
const InfoCard = ({
  icon,
  label,
  value,
  xs = 12,
  sm = 6
}: {
  icon: string
  label: string
  value: string | number | null | undefined
  xs?: number
  sm?: number
}) => (
  <Grid size={{ xs, sm }}>
    <Card
      sx={{
        height: '100%',
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: 1
        }
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: 'primary.lighter',
              color: 'primary.main'
            }}
          >
            <i className={icon} style={{ fontSize: '1.375rem' }} />
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant='caption'
              sx={{
                color: 'text.secondary',
                textTransform: 'uppercase',
                fontWeight: 600,
                letterSpacing: 0.5
              }}
            >
              {label}
            </Typography>
            <Typography
              variant='body1'
              sx={{
                fontWeight: 500,
                mt: 0.5,
                wordBreak: 'break-word'
              }}
            >
              {value || 'N/A'}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  </Grid>
)

export const ProductDetailModal = ({
  viewModal,
  setViewModal,
  customerProductId,
  setCustomerProductId,
}: TModalProductDetail & { onRefresh?: () => void }) => {
  // States
  const [product, setProduct] = useState<IProduct | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  //const [unitKeyFullDescription, setUnitKeyFullDescription] = useState<string>('')
  //const [productKeyFullDescription, setProductKeyFullDescription] = useState<string>('')

  // Hooks
  const router = useRouter()
  const params = useParams()
  const { lang: locale } = params

  // Fetch product data when modal opens
  const fetchProductData = useCallback(async () => {
    if (!customerProductId) return

    setLoading(true)

    try {
      const data = await getProductById(customerProductId)

      setProduct(data)

      // // Fetch SAT catalog descriptions
      // if (data.unitKey) {
      //   const unitDesc = await getCatalogKeyUnit(data.unitKey)

      //   setUnitKeyFullDescription(unitDesc)
      // }

      // if (data.productKey) {
      //   const productDesc = await getCatalogKeyProduct(data.productKey)

      //   setProductKeyFullDescription(productDesc)
      // }
    } catch (error) {
      console.error('Error fetching product:', error)
      setProduct(null)
    } finally {
      setLoading(false)
    }
  }, [customerProductId])

  useEffect(() => {
    if (viewModal && customerProductId) {
      fetchProductData()
    }
  }, [viewModal, customerProductId, fetchProductData])

  const handleClose = () => {
    setViewModal(false)
    setCustomerProductId(null)
    setProduct(null)
  }

  const handleEdit = () => {
    if (customerProductId) {
      const editUrl = getLocalizedUrl(`/products/${customerProductId}/edit`, locale as string)

      router.push(editUrl)
      handleClose()
    }
  }

  return (
    <Dialog
      open={viewModal}
      onClose={handleClose}
      maxWidth='md'
      fullWidth
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: '16px',
          backgroundImage: 'none'
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 2.5,
          pt: 3,
          px: 3,
          background: 'linear-gradient(135deg, rgba(var(--mui-palette-primary-mainChannel) / 0.08) 0%, rgba(var(--mui-palette-primary-mainChannel) / 0.02) 100%)',
          borderBottom: '1px solid var(--mui-palette-divider)'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              bgcolor: 'background.paper',
              width: 56,
              height: 56,
              border: '2px solid',
              borderColor: 'primary.main',
              boxShadow: '0 4px 12px rgba(var(--mui-palette-primary-mainChannel) / 0.15)'
            }}
          >
            <i className='tabler-package' style={{ fontSize: '2rem', color: 'var(--mui-palette-primary-main)' }} />
          </Avatar>
          <Box>
            <Typography variant='h5' component='span' fontWeight={700} color='text.primary'>
              Detalle del Producto
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mt: 0.5 }}>
              Información completa del producto
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={handleClose}
          size='small'
          sx={{
            '&:hover': {
              bgcolor: 'error.light',
              color: 'error.contrastText'
            }
          }}
        >
          <i className='tabler-x' />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 3, px: 3, pb: 2 }}>
        {loading ? (
          <Box display='flex' justifyContent='center' alignItems='center' minHeight='300px'>
            <Spinner />
          </Box>
        ) : product ? (
          <Grid container spacing={2.5}>
            {/* Información General */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='overline'
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: 1
                }}
              >
                Información General
              </Typography>
              <Divider sx={{ mt: 1, mb: 2, borderColor: 'primary.main', borderWidth: 2 }} />
            </Grid>

            <InfoCard
              icon='tabler-tag'
              label='Nombre del producto'
              value={product.name}
              sm={6}
            />

            <InfoCard
              icon='tabler-bookmark'
              label='Alias'
              value={product.alias}
              sm={6}
            />

            <InfoCard
              icon='tabler-file-text'
              label='Descripción'
              value={product.description}
              xs={12}
              sm={12}
            />

            {/* Claves SAT */}
            <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
              <Typography
                variant='overline'
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: 1
                }}
              >
                Claves SAT
              </Typography>
              <Divider sx={{ mt: 1, mb: 2, borderColor: 'primary.main', borderWidth: 2 }} />
            </Grid>

            <InfoCard
              icon='tabler-barcode'
              label='Clave de producto'
              value={product.productKey}
              sm={6}
            />

            <InfoCard
              icon='tabler-ruler'
              label='Clave de unidad'
              value={product.unitKey}
              sm={6}
            />

            {/* Dimensiones y Peso */}
            <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
              <Typography
                variant='overline'
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: 1
                }}
              >
                Dimensiones y Peso
              </Typography>
              <Divider sx={{ mt: 1, mb: 2, borderColor: 'primary.main', borderWidth: 2 }} />
            </Grid>

            <InfoCard
              icon='tabler-dimensions'
              label='Largo (m)'
              value={product.heigth}
              xs={12}
              sm={2.4}
            />

            <InfoCard
              icon='tabler-dimensions'
              label='Ancho (m)'
              value={product.width}
              xs={12}
              sm={2.4}
            />

            <InfoCard
              icon='tabler-dimensions'
              label='Alto (m)'
              value={product.high}
              xs={12}
              sm={2.4}
            />

            <InfoCard
              icon='tabler-weight'
              label='Peso (kg)'
              value={product.weight}
              xs={12}
              sm={2.4}
            />

            <InfoCard
              icon='tabler-box'
              label='Num de piezas'
              value={product.piece}
              xs={12}
              sm={2.4}
            />

            {/* Información Adicional */}
            {(product.dangerMaterialKey || product.packagingKey) && (
              <>
                <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                  <Typography
                    variant='overline'
                    sx={{
                      color: 'primary.main',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      letterSpacing: 1
                    }}
                  >
                    Información Adicional
                  </Typography>
                  <Divider sx={{ mt: 1, mb: 2, borderColor: 'primary.main', borderWidth: 2 }} />
                </Grid>

                {product.dangerMaterialKey && (
                  <InfoCard
                    icon='tabler-alert-triangle'
                    label='Material peligroso'
                    value={product.dangerMaterialKey}
                    sm={6}
                  />
                )}

                {product.packagingKey && (
                  <InfoCard
                    icon='tabler-package'
                    label='Clave de embalaje'
                    value={product.packagingKey}
                    sm={6}
                  />
                )}
              </>
            )}
          </Grid>
        ) : (
          <Box display='flex' justifyContent='center' alignItems='center' minHeight='300px'>
            <Box sx={{ textAlign: 'center' }}>
              <i className='tabler-package-off' style={{ fontSize: '4rem', color: 'var(--mui-palette-text-disabled)' }} />
              <Typography variant='h6' color='text.secondary' sx={{ mt: 2 }}>
                No se pudo cargar la información del producto
              </Typography>
            </Box>
          </Box>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 3, gap: 1 }}>
        <Button onClick={handleClose} variant='outlined' size='large'>
          Cerrar
        </Button>
        <Button
          onClick={handleEdit}
          variant='contained'
          startIcon={<i className='tabler-edit' />}
          size='large'
          sx={{
            px: 3
          }}
        >
          Editar Producto
        </Button>
      </DialogActions>
    </Dialog>
  )
}
