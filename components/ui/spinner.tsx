<<<<<<< HEAD
import { Loader2Icon } from 'lucide-react'
=======
import { Loading01Icon } from 'hugeicons-react'
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3

import { cn } from '@/lib/utils'

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
<<<<<<< HEAD
    <Loader2Icon
=======
    <Loading01Icon
>>>>>>> e44a09ca628449c966d995d75a4249b271e4a8e3
      role="status"
      aria-label="Loading"
      className={cn('size-4 animate-spin', className)}
      {...props}
    />
  )
}

export { Spinner }
