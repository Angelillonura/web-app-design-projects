/**
 * Estilos compartidos para DataGrid en toda la app.
 */
export const DATA_GRID_STYLES = {
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 2,

  // Header
  '& .MuiDataGrid-columnHeaders': {
    backgroundColor: 'action.hover',
    borderBottom: '2px solid',
    borderColor: 'divider',
    '& .MuiDataGrid-columnHeaderTitle': {
      fontWeight: 600,
      fontSize: '0.8125rem',
      color: 'text.primary'
    }
  },

  // Filas
  '& .MuiDataGrid-row': {
    '&:hover': {
      backgroundColor: 'action.hover'
    },
    '&.Mui-selected': {
      backgroundColor: 'primary.lighterOpacity',
      '&:hover': {
        backgroundColor: 'primary.lightOpacity'
      }
    }
  },

  // Celdas
  '& .MuiDataGrid-cell': {
    borderColor: 'divider',
    display: 'flex',
    alignItems: 'center'
  },

  // Footer / Paginación
  '& .MuiDataGrid-footerContainer': {
    borderTop: '2px solid',
    borderColor: 'divider',
    '& .MuiTablePagination-root': {
      width: '100%',
      '& .MuiTablePagination-toolbar': {
        padding: '8px 16px',
        gap: 2
      },
      '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
        fontSize: '0.8125rem',
        margin: 0
      },
      '& .MuiTablePagination-select': {
        fontSize: '0.8125rem'
      },
      '& .MuiTablePagination-actions': {
        marginLeft: 'auto',
        '& .MuiIconButton-root': {
          padding: '6px'
        }
      }
    }
  },

  // Sin resultados
  '& .MuiDataGrid-overlayWrapper': {
    minHeight: 200
  }
} as const

/**
 * Textos en español para el DataGrid.
 * Uso: <DataGrid localeText={DATA_GRID_LOCALE_TEXT} />
 */
export const DATA_GRID_LOCALE_TEXT = {
  noRowsLabel: 'No se encontraron registros',
  footerRowSelected: (count: number) => `${count} ${count === 1 ? 'fila seleccionada' : 'filas seleccionadas'}`,
  footerTotalRows: 'Total de filas:',
  MuiTablePagination: {
    labelRowsPerPage: 'Tamaño Pag.',
    labelDisplayedRows: ({ from, to, count }: { from: number; to: number; count: number }) =>
      `${from}–${to} de ${count !== -1 ? count : `más de ${to}`}`
  }
} as const
