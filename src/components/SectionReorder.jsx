import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const SECTION_INFO = {
  about: { label: 'About Me', icon: '👤', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  skills: { label: 'Skills', icon: '⚡', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' },
  projects: { label: 'Projects', icon: '🚀', color: 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400' },
  education: { label: 'Education', icon: '🎓', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
  contact: { label: 'Contact', icon: '✉️', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' },
}

function SortableItem({ id }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const info = SECTION_INFO[id] || { label: id, icon: '📄', color: 'bg-gray-100 text-gray-600' }

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl border ${
        isDragging ? 'border-violet-400 shadow-lg shadow-violet-200 dark:shadow-violet-900/30' : 'border-gray-200 dark:border-gray-700'
      } transition-all`}
    >
      <button
        className="drag-handle p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        {...attributes}
        {...listeners}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
        </svg>
      </button>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${info.color}`}>
        {info.icon}
      </div>
      <span className="text-sm font-medium text-gray-800 dark:text-gray-200 flex-1">{info.label}</span>
      <span className="text-xs text-gray-400 dark:text-gray-500">Drag to reorder</span>
    </div>
  )
}

export default function SectionReorder() {
  const { portfolioData, reorderSections } = usePortfolio()
  const items = portfolioData.sectionOrder || ['about', 'skills', 'projects', 'education', 'contact']

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (active.id !== over?.id) {
      const oldIndex = items.indexOf(active.id)
      const newIndex = items.indexOf(over.id)
      reorderSections(arrayMove(items, oldIndex, newIndex))
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-500 dark:text-gray-400">Drag sections to reorder them in your portfolio</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {items.map(id => <SortableItem key={id} id={id} />)}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}
