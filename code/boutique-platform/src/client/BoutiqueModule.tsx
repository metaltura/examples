// The module boutique of the application: its routes and its menu.
// Generated from the model: change the model, not this file.
import { Page, defineModule, defineRoute, menuItem } from '@kogitec/core/client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Client, Commande, Document, LigneDeCommande } from '../common/entities'
import { useDocsByLabel } from './values'
import { ClientScreen } from './ClientScreen'
import { CommandeScreen } from './CommandeScreen'
import { DocumentScreen } from './DocumentScreen'
import { LigneDeCommandeScreen } from './LigneDeCommandeScreen'

// The page of the route Documents: it holds its states.
const DocumentsPage = () => {
  const [selected, setSelected] = useState<Document>()
  return (
    <Page title='boutique:boutique.Documents.entityScreen.title' style={{ padding: 0 }}>
      <DocumentScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type DocumentPageScope = {
  document?: string
  selected?: Document
}

// The expressions of the model, as it writes them.
const documentSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.document))) satisfies (scope: DocumentPageScope, docs: Document[]) => unknown

// The page of the route Document: it holds its states.
const DocumentPage = ({ document }: { document: string }) => {
  const documentDocs = useDocsByLabel(Document)
  const selectedComputed = useMemo(() => documentSelectedValue({ document }, documentDocs), [document, documentDocs])
  const [selected, setSelected] = useState<Document | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='boutique:boutique.Document.entityScreen.title' style={{ padding: 0 }}>
      <DocumentScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

// The page of the route Clients: it holds its states.
const ClientsPage = () => {
  const [selected, setSelected] = useState<Client>()
  return (
    <Page title='boutique:boutique.Clients.entityScreen.title' style={{ padding: 0 }}>
      <ClientScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type ClientPageScope = {
  client?: string
  selected?: Client
}

// The expressions of the model, as it writes them.
const clientSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.client))) satisfies (scope: ClientPageScope, docs: Client[]) => unknown

// The page of the route Client: it holds its states.
const ClientPage = ({ client }: { client: string }) => {
  const clientDocs = useDocsByLabel(Client)
  const selectedComputed = useMemo(() => clientSelectedValue({ client }, clientDocs), [client, clientDocs])
  const [selected, setSelected] = useState<Client | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='boutique:boutique.Client.entityScreen.title' style={{ padding: 0 }}>
      <ClientScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

// The page of the route Commandes: it holds its states.
const CommandesPage = () => {
  const [selected, setSelected] = useState<Commande>()
  return (
    <Page title='boutique:boutique.Commandes.entityScreen.title' style={{ padding: 0 }}>
      <CommandeScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type CommandePageScope = {
  commande?: string
  selected?: Commande
}

// The expressions of the model, as it writes them.
const commandeSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.commande))) satisfies (scope: CommandePageScope, docs: Commande[]) => unknown

// The page of the route Commande: it holds its states.
const CommandePage = ({ commande }: { commande: string }) => {
  const commandeDocs = useDocsByLabel(Commande)
  const selectedComputed = useMemo(() => commandeSelectedValue({ commande }, commandeDocs), [commande, commandeDocs])
  const [selected, setSelected] = useState<Commande | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='boutique:boutique.Commande.entityScreen.title' style={{ padding: 0 }}>
      <CommandeScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

// The page of the route LigneDeCommandes: it holds its states.
const LigneDeCommandesPage = () => {
  const [selected, setSelected] = useState<LigneDeCommande>()
  return (
    <Page title='boutique:boutique.LigneDeCommandes.entityScreen.title' style={{ padding: 0 }}>
      <LigneDeCommandeScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

type LigneDeCommandePageScope = {
  ligneDeCommande?: string
  selected?: LigneDeCommande
}

// The expressions of the model, as it writes them.
const ligneDeCommandeSelectedValue = ((scope, docs) => docs.find((doc) => String(doc._id) === String(scope.ligneDeCommande))) satisfies (scope: LigneDeCommandePageScope, docs: LigneDeCommande[]) => unknown

// The page of the route LigneDeCommande: it holds its states.
const LigneDeCommandePage = ({ ligneDeCommande }: { ligneDeCommande: string }) => {
  const ligneDeCommandeDocs = useDocsByLabel(LigneDeCommande)
  const selectedComputed = useMemo(() => ligneDeCommandeSelectedValue({ ligneDeCommande }, ligneDeCommandeDocs), [ligneDeCommande, ligneDeCommandeDocs])
  const [selected, setSelected] = useState<LigneDeCommande | undefined>(selectedComputed)
  const selectedWritten = useRef(JSON.stringify(selectedComputed))
  useEffect(() => {
    const content = JSON.stringify(selectedComputed)
    if (content === selectedWritten.current) return
    selectedWritten.current = content
    setSelected(selectedComputed)
  }, [selectedComputed])
  return (
    <Page title='boutique:boutique.LigneDeCommande.entityScreen.title' style={{ padding: 0 }}>
      <LigneDeCommandeScreen
        selected={selected}
        onChange={async (value) => {
          setSelected(value)
        }} />
    </Page>
  )
}

export const DocumentsRoute = defineRoute({
  name: 'Documents',
  title: 'boutique:boutique.Documents.title',
  Component: DocumentsPage
})

export const DocumentRoute = defineRoute({
  name: 'Document',
  title: 'boutique:boutique.Document.title',
  params: { document: 'string' },
  Component: DocumentPage
})

export const ClientsRoute = defineRoute({
  name: 'Clients',
  title: 'boutique:boutique.Clients.title',
  Component: ClientsPage
})

export const ClientRoute = defineRoute({
  name: 'Client',
  title: 'boutique:boutique.Client.title',
  params: { client: 'string' },
  Component: ClientPage
})

export const CommandesRoute = defineRoute({
  name: 'Commandes',
  title: 'boutique:boutique.Commandes.title',
  Component: CommandesPage
})

export const CommandeRoute = defineRoute({
  name: 'Commande',
  title: 'boutique:boutique.Commande.title',
  params: { commande: 'string' },
  Component: CommandePage
})

export const LigneDeCommandesRoute = defineRoute({
  name: 'LigneDeCommandes',
  title: 'boutique:boutique.LigneDeCommandes.title',
  Component: LigneDeCommandesPage
})

export const LigneDeCommandeRoute = defineRoute({
  name: 'LigneDeCommande',
  title: 'boutique:boutique.LigneDeCommande.title',
  params: { ligneDeCommande: 'string' },
  Component: LigneDeCommandePage
})

export const BoutiqueModule = defineModule({
  name: 'boutique',
  title: 'boutique:boutique.title',
  routes: [DocumentsRoute, DocumentRoute, ClientsRoute, ClientRoute, CommandesRoute, CommandeRoute, LigneDeCommandesRoute, LigneDeCommandeRoute],
  menu: [
    menuItem(DocumentsRoute, { title: 'boutique:boutique.DocumentMenu.title' }),
    menuItem(ClientsRoute, { title: 'boutique:boutique.ClientMenu.title' }),
    menuItem(CommandesRoute, { title: 'boutique:boutique.CommandeMenu.title' }),
    menuItem(LigneDeCommandesRoute, { title: 'boutique:boutique.LigneDeCommandeMenu.title' })
  ]
})
