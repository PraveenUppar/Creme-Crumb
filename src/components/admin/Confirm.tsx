import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

type Props = { open: boolean; title: string; description: string; action: string; onConfirm: () => void; onClose: () => void }

export default function Confirm({ open, title, description, action, onConfirm, onClose }: Props) {
  const confirm = () => {
    onConfirm()
    onClose()
  }
  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent className="rounded-3xl p-6">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl">{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="m-0 border-0 bg-transparent p-0 pt-2">
          <Button variant="outline" className="h-11 rounded-full px-5" onClick={onClose}>Keep as is</Button>
          <Button className="h-11 rounded-full px-5" onClick={confirm}>{action}</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
