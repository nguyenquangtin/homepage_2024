import { Text } from '@chakra-ui/react'
import { PALETTE } from '../lib/site-design-tokens'

// "Last updated 13 Dec 2026" line; `date` is an ISO day (YYYY-MM-DD).
// Formatted with a fixed locale and UTC so server and client HTML match.
const LastUpdatedNote = ({ date }) => {
  const label = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })
  return (
    <Text fontFamily="mono" fontSize="xs" color={PALETTE.muted} mt={6}>
      Last updated <time dateTime={date}>{label}</time>
    </Text>
  )
}

export default LastUpdatedNote
