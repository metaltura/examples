// The module trajets of the application: its routes and its menu.
// Generated from the model: change the model, not this file.
import { Page, defineModule, defineRoute, menuItem } from '@kogitec/core/client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Trajet } from '../common/entities'
import { useDocsByLabel } from './values'
import { TrajetScreen } from './TrajetScreen'

// The page of the route Trajets: it holds its states.
const TrajetsPage = () => {
  const [selected, setSelected] = useState<Trajet>()
  return (
    <Page title='trajets:trajets.Trajets.entityScreen.title' style={{ padding: 0 }}>
      <TrajetScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type TrajetPageScope = {
  trajet?: string
  selected?: Trajet
}

// The expressions of the model, as it writes them.
const trajetSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.trajet))) satisfies (scope: TrajetPageScope, docs: Trajet[]) => unknown

// The page of the route Trajet: it holds its states.
const TrajetPage = ({ trajet }: { trajet: string }) => {
  const trajetDocs = useDocsByLabel(Trajet)
  const selectedComputed = useMemo(() => trajetSelectedValue({ trajet }, trajetDocs), [trajet, trajetDocs])
  const [selected, setSelected] = useState<Trajet | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='trajets:trajets.Trajet.entityScreen.title' style={{ padding: 0 }}>
      <TrajetScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

export const TrajetsRoute = defineRoute({
  name: 'Trajets',
  title: 'trajets:trajets.Trajets.title',
  Component: TrajetsPage
})

export const TrajetRoute = defineRoute({
  name: 'Trajet',
  title: 'trajets:trajets.Trajet.title',
  params: { trajet: 'string' },
  Component: TrajetPage
})

export const TrajetsModule = defineModule({
  name: 'trajets',
  title: 'trajets:trajets.title',
  routes: [TrajetsRoute, TrajetRoute],
  menu: [
    menuItem(TrajetsRoute, { title: 'trajets:trajets.TrajetMenu.title' })
  ]
})
