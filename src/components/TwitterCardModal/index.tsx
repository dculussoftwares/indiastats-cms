'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import { Eye, Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { trackClicked, getPageContext } from '@/analytics'
import type { AssemblyData } from './QuickViewContent'

// The card preview, download and share logic is only needed once the dialog is opened
const QuickViewContent = dynamic(() => import('./QuickViewContent'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  ),
})

interface TwitterCardModalProps {
  assemblyId: string
  assemblyName: string
  data: AssemblyData
  trigger?: React.ReactNode
}

export function TwitterCardModal({
  assemblyId,
  assemblyName,
  data,
  trigger,
}: TwitterCardModalProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (open) {
      const pageContext = getPageContext()
      trackClicked({
        name: 'quick_view',
        page_name: pageContext.page_name || 'Assembly Detail',
        assembly_id: assemblyId,
        assembly_name: assemblyName,
      })
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="gap-2">
            <Eye className="h-4 w-4" />
            Quick View
          </Button>
        )}
      </DialogTrigger>
      {/* DialogContent mounts its children only while open, so the body still loads on demand
          and stays rendered through the close animation */}
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Quick View: {assemblyName}</DialogTitle>
        </DialogHeader>
        <QuickViewContent assemblyId={assemblyId} assemblyName={assemblyName} data={data} />
      </DialogContent>
    </Dialog>
  )
}
