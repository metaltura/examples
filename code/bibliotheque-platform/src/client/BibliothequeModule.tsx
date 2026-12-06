// The module bibliotheque of the application: its routes and its menu.
// Generated from the model: change the model, not this file.
import { Page, defineModule, defineRoute, menuItem } from '@kogitec/core/client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Auteur, Lecteur, Livre } from '../common/entities'
import { useDocsByLabel } from './values'
import { AuteurScreen } from './AuteurScreen'
import { LecteurScreen } from './LecteurScreen'
import { LivreScreen } from './LivreScreen'

// The page of the route Auteurs: it holds its states.
const AuteursPage = () => {
  const [selected, setSelected] = useState<Auteur>()
  return (
    <Page title='bibliotheque:bibliotheque.Auteurs.entityScreen.title' style={{ padding: 0 }}>
      <AuteurScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type AuteurPageScope = {
  auteur?: string
  selected?: Auteur
}

// The expressions of the model, as it writes them.
const auteurSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.auteur))) satisfies (scope: AuteurPageScope, docs: Auteur[]) => unknown

// The page of the route Auteur: it holds its states.
const AuteurPage = ({ auteur }: { auteur: string }) => {
  const auteurDocs = useDocsByLabel(Auteur)
  const selectedComputed = useMemo(() => auteurSelectedValue({ auteur }, auteurDocs), [auteur, auteurDocs])
  const [selected, setSelected] = useState<Auteur | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='bibliotheque:bibliotheque.Auteur.entityScreen.title' style={{ padding: 0 }}>
      <AuteurScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

// The page of the route Livres: it holds its states.
const LivresPage = () => {
  const [selected, setSelected] = useState<Livre>()
  return (
    <Page title='bibliotheque:bibliotheque.Livres.entityScreen.title' style={{ padding: 0 }}>
      <LivreScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type LivrePageScope = {
  livre?: string
  selected?: Livre
}

// The expressions of the model, as it writes them.
const livreSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.livre))) satisfies (scope: LivrePageScope, docs: Livre[]) => unknown

// The page of the route Livre: it holds its states.
const LivrePage = ({ livre }: { livre: string }) => {
  const livreDocs = useDocsByLabel(Livre)
  const selectedComputed = useMemo(() => livreSelectedValue({ livre }, livreDocs), [livre, livreDocs])
  const [selected, setSelected] = useState<Livre | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='bibliotheque:bibliotheque.Livre.entityScreen.title' style={{ padding: 0 }}>
      <LivreScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

// The page of the route Lecteurs: it holds its states.
const LecteursPage = () => {
  const [selected, setSelected] = useState<Lecteur>()
  return (
    <Page title='bibliotheque:bibliotheque.Lecteurs.entityScreen.title' style={{ padding: 0 }}>
      <LecteurScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type LecteurPageScope = {
  lecteur?: string
  selected?: Lecteur
}

// The expressions of the model, as it writes them.
const lecteurSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.lecteur))) satisfies (scope: LecteurPageScope, docs: Lecteur[]) => unknown

// The page of the route Lecteur: it holds its states.
const LecteurPage = ({ lecteur }: { lecteur: string }) => {
  const lecteurDocs = useDocsByLabel(Lecteur)
  const selectedComputed = useMemo(() => lecteurSelectedValue({ lecteur }, lecteurDocs), [lecteur, lecteurDocs])
  const [selected, setSelected] = useState<Lecteur | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='bibliotheque:bibliotheque.Lecteur.entityScreen.title' style={{ padding: 0 }}>
      <LecteurScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

export const AuteursRoute = defineRoute({
  name: 'Auteurs',
  title: 'bibliotheque:bibliotheque.Auteurs.title',
  Component: AuteursPage
})

export const AuteurRoute = defineRoute({
  name: 'Auteur',
  title: 'bibliotheque:bibliotheque.Auteur.title',
  params: { auteur: 'string' },
  Component: AuteurPage
})

export const LivresRoute = defineRoute({
  name: 'Livres',
  title: 'bibliotheque:bibliotheque.Livres.title',
  Component: LivresPage
})

export const LivreRoute = defineRoute({
  name: 'Livre',
  title: 'bibliotheque:bibliotheque.Livre.title',
  params: { livre: 'string' },
  Component: LivrePage
})

export const LecteursRoute = defineRoute({
  name: 'Lecteurs',
  title: 'bibliotheque:bibliotheque.Lecteurs.title',
  Component: LecteursPage
})

export const LecteurRoute = defineRoute({
  name: 'Lecteur',
  title: 'bibliotheque:bibliotheque.Lecteur.title',
  params: { lecteur: 'string' },
  Component: LecteurPage
})

export const BibliothequeModule = defineModule({
  name: 'bibliotheque',
  title: 'bibliotheque:bibliotheque.title',
  routes: [AuteursRoute, AuteurRoute, LivresRoute, LivreRoute, LecteursRoute, LecteurRoute],
  menu: [
    menuItem(AuteursRoute, { title: 'bibliotheque:bibliotheque.AuteurMenu.title' }),
    menuItem(LivresRoute, { title: 'bibliotheque:bibliotheque.LivreMenu.title' }),
    menuItem(LecteursRoute, { title: 'bibliotheque:bibliotheque.LecteurMenu.title' })
  ]
})
