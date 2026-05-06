import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import Typography from '@mui/material/Typography'

function NutritionRow({ label, value, suffix = '' }) {
  if (value === undefined || value === null) {
    return null
  }

  return (
    <TableRow>
      <TableCell>
        <Typography variant="body2" fontWeight={600}>
          {label}
        </Typography>
      </TableCell>
      <TableCell align="right">
        <Typography variant="body2" color="text.secondary">
          {value}{suffix}
        </Typography>
      </TableCell>
    </TableRow>
  )
}

export default NutritionRow
