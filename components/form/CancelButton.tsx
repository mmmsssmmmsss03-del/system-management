import { Button } from '../ui/button'
import Link from 'next/link'
import { Links} from '@/utilis/links'

function CancelButton() {
  return (
    <Button
    size={'lg'}
    variant={'destructive'}
    className='px-4 py-5 rounded-md bg-gray-300 text-gray-800 capitalize'
    >
      <Link href={Links.INVENTORY.href}>
      cancel
      </Link>
    </Button>
  )
}

export default CancelButton