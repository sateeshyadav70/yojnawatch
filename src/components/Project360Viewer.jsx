import React, { useEffect, useRef, useState } from 'react'
import * as PANOLENS from 'panolens'

export default function Project360Viewer({ project }) {
  const viewerRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!project.project360Image) {
      setError(true)
      setLoading(false)
      return
    }

    const panorama = new PANOLENS.ImagePanorama(project.project360Image)

    panorama.addEventListener('load', () => {
      setLoading(false)
    })

    panorama.addEventListener('error', () => {
      setError(true)
      setLoading(false)
    })

    const viewer = new PANOLENS.Viewer({
      container: viewerRef.current,
      controlBar: true,
      controlButtons: ['fullscreen'],
      autoHideControlBar: false,
      autoHideInfospot: false,
      enableReticle: false,
    })

    viewer.add(panorama)

    return () => {
      if (viewer) {
        viewer.dispose()
      }
    }
  }, [project.project360Image])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-md" style={{ height: '60vh' }}>
        <p className="text-gray-500 dark:text-gray-400">No 360° image uploaded yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">360° Virtual View of Work Site</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">Use your finger/mouse to rotate and explore the location.</p>
      <div
        ref={viewerRef}
        style={{ height: '60vh', width: '100%' }}
        className="bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden"
      >
        {loading && (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 dark:text-gray-400">Loading 360° view…</p>
          </div>
        )}
      </div>
    </div>
  )
}
