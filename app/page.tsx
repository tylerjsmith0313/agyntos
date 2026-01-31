"use client"

import { useState } from "react"
import {
  ChevronDown,
  ChevronUp,
  LayoutDashboard,
  Search,
  Filter,
  MessageSquare,
  X,
} from "lucide-react"
import { MOCK_DEALS, MOCK_CONTACTS, MOCK_CONVERSATIONS } from "@/constants"

type ModalType =
  | "income"
  | "opportunities"
  | "contacts-added"
  | "active-conversations"
  | "withering"
  | "break-ups"
  | "dead-deals"
  | "database"
  | "control-center"
  | "admin-center"
  | "add-contact"
  | "contact-finder"
  | "radar-scan"
  | "bulk-upload"
  | "scanner"
  | null

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [isDashboardExpanded, setIsDashboardExpanded] = useState(true)
  const [activeSection, setActiveSection] = useState<
    | "ai-command"
    | "conversations"
    | "calendar"
    | "contacts"
    | "academy"
    | "creative"
    | "analytics"
  >("ai-command")
  const [aiSubMode, setAiSubMode] = useState<"command" | "link">("command")
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null)
  const [prefilledLeadData, setPrefilledLeadData] = useState<Record<string, unknown> | null>(null)

  // Simple auth screen placeholder
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="bg-card p-10 rounded-3xl border border-border shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LayoutDashboard className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">IncomeLens</h1>
          <p className="text-muted-foreground mb-6">
            Business diagnostics and conversion telemetry
          </p>
          <button
            onClick={() => setIsAuthenticated(true)}
            className="w-full py-3 px-6 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    )
  }

  const handleLeadVerification = (lead: Record<string, unknown>) => {
    setPrefilledLeadData(lead)
    setActiveModal("add-contact")
  }

  const renderSectionContent = () => {
    switch (activeSection) {
      case "ai-command":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">AI Command</h3>
                <p className="text-sm text-muted-foreground">
                  Direct conversation with Thorne Neural Core.
                </p>
              </div>
              <div className="flex bg-secondary p-1 rounded-2xl border border-border">
                <button
                  onClick={() => setAiSubMode("command")}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                    aiSubMode === "command"
                      ? "bg-card text-primary shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  AI Command
                </button>
                <button
                  onClick={() => setAiSubMode("link")}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                    aiSubMode === "link"
                      ? "bg-card text-primary shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Neural Link
                </button>
              </div>
            </div>
            <div className="min-h-[300px] bg-secondary/50 rounded-2xl border border-border p-6 flex items-center justify-center">
              <p className="text-muted-foreground">
                {aiSubMode === "command" ? "Command Interface" : "Neural Link Interface"} - Coming Soon
              </p>
            </div>
          </div>
        )

      case "conversations":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <MessageSquare size={20} />
                Conversation Engine
              </h3>
              <p className="text-sm text-muted-foreground">
                Multi-channel engagement hub with AI tactical assistance.
              </p>
            </div>
            <div className="space-y-3">
              {MOCK_CONVERSATIONS.map((conv) => (
                <div
                  key={conv.id}
                  className="p-4 bg-secondary/50 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-foreground">{conv.contactName}</span>
                    <span className="text-xs text-muted-foreground">{conv.channel}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "contacts":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">Verified Database</h3>
                <p className="text-sm text-muted-foreground">
                  Human-verified leads and engagement nodes.
                </p>
              </div>
              <div className="flex gap-2">
                <div className="relative hidden sm:block">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="text"
                    placeholder="Search contacts..."
                    className="pl-9 pr-4 py-2 bg-secondary border border-border rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
                <button className="p-2 border border-border rounded-xl hover:bg-secondary transition-colors">
                  <Filter size={14} />
                </button>
                <button
                  onClick={() => {
                    setPrefilledLeadData(null)
                    setActiveModal("add-contact")
                  }}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  + New Lead
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {MOCK_CONTACTS.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => setSelectedContactId(contact.id)}
                  className="p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                      {contact.firstName[0]}
                      {contact.lastName[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {contact.firstName} {contact.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{contact.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        contact.status === "Hot"
                          ? "bg-chart-1/10 text-chart-1"
                          : contact.status === "New"
                            ? "bg-chart-2/10 text-chart-2"
                            : contact.status === "Withering"
                              ? "bg-chart-5/10 text-chart-5"
                              : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {contact.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center mx-auto mb-4 text-muted-foreground border border-border">
              <LayoutDashboard size={40} />
            </div>
            <h3 className="text-xl font-bold text-foreground capitalize">
              {(activeSection as string).replace("-", " ")} Module
            </h3>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto mt-2">
              This component is being provisioned.
            </p>
          </div>
        )
    }
  }

  // Calculate dashboard stats
  const totalIncome = MOCK_DEALS.filter((d) => d.status === "closed-won").reduce(
    (sum, d) => sum + d.amount,
    0
  )
  const openOpportunities = MOCK_DEALS.filter((d) => d.status === "open").length
  const newContacts = MOCK_CONTACTS.filter((c) => c.status === "New").length
  const activeConversations = MOCK_CONVERSATIONS.filter(
    (c) => c.status === "awaiting_reply"
  ).length

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-xl text-primary-foreground">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-foreground">IncomeLens</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveModal("control-center")}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Control Center
            </button>
            <button
              onClick={() => {
                setPrefilledLeadData(null)
                setActiveModal("add-contact")
              }}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              + Add Contact
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 space-y-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Neural Feed Header */}
          <div className="flex items-center justify-between bg-card px-8 py-5 rounded-3xl border border-border shadow-sm">
            <div className="flex items-center gap-5">
              <div className="p-3 bg-primary rounded-2xl shadow-lg text-primary-foreground">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground uppercase">Neural Feed</h2>
                <p className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-wider">
                  Live business diagnostics and conversion telemetry.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsDashboardExpanded(!isDashboardExpanded)}
              className="p-3 hover:bg-secondary rounded-2xl text-muted-foreground transition-all border border-border hover:text-primary"
            >
              {isDashboardExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>

          {/* Dashboard Cards */}
          {isDashboardExpanded && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard
                title="Income"
                value={`$${totalIncome.toLocaleString()}`}
                subtitle="Closed deals"
                onClick={() => setActiveModal("income")}
              />
              <DashboardCard
                title="Opportunities"
                value={openOpportunities.toString()}
                subtitle="Open deals"
                onClick={() => setActiveModal("opportunities")}
              />
              <DashboardCard
                title="Contacts Added"
                value={newContacts.toString()}
                subtitle="New this period"
                onClick={() => setActiveModal("contacts-added")}
              />
              <DashboardCard
                title="Active Conversations"
                value={activeConversations.toString()}
                subtitle="Awaiting reply"
                onClick={() => setActiveModal("active-conversations")}
              />
            </div>
          )}

          {/* Section Navigation */}
          <div className="space-y-8">
            <div className="flex items-center gap-1.5 bg-secondary p-1.5 rounded-3xl w-fit border border-border overflow-x-auto max-w-full">
              {(
                [
                  "ai-command",
                  "conversations",
                  "calendar",
                  "contacts",
                  "academy",
                  "creative",
                  "analytics",
                ] as const
              ).map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    activeSection === section
                      ? "bg-card text-primary shadow-lg border border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                  }`}
                >
                  {section.replace("-", " ")}
                </button>
              ))}
            </div>

            {/* Section Content */}
            <div className="bg-card rounded-3xl border border-border p-10 shadow-sm min-h-[500px]">
              {renderSectionContent()}
            </div>
          </div>
        </div>
      </main>

      {/* Contact Slideout */}
      {selectedContactId && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setSelectedContactId(null)}
          />
          <div className="relative w-full max-w-md bg-card h-full shadow-xl p-6 overflow-y-auto">
            <button
              onClick={() => setSelectedContactId(null)}
              className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X size={20} />
            </button>
            <div className="mt-8">
              {(() => {
                const contact = MOCK_CONTACTS.find((c) => c.id === selectedContactId)
                if (!contact) return null
                return (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xl font-bold">
                      {contact.firstName[0]}
                      {contact.lastName[0]}
                    </div>
                    <h2 className="text-xl font-bold text-foreground">
                      {contact.firstName} {contact.lastName}
                    </h2>
                    <p className="text-muted-foreground">{contact.company}</p>
                    <p className="text-sm text-muted-foreground">{contact.email}</p>
                  </div>
                )
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Simple Modal for Control Center */}
      {activeModal === "control-center" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          />
          <div className="relative bg-card w-full max-w-2xl rounded-3xl shadow-xl p-8">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-foreground mb-4">Control Center</h2>
            <p className="text-muted-foreground">Control center module is being provisioned.</p>
          </div>
        </div>
      )}

      {/* Simple Modal for Add Contact */}
      {activeModal === "add-contact" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          />
          <div className="relative bg-card w-full max-w-md rounded-3xl shadow-xl p-8">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-xl transition-colors"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-foreground mb-4">Add Contact</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="First Name"
                defaultValue={(prefilledLeadData?.firstName as string) || ""}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="text"
                placeholder="Last Name"
                defaultValue={(prefilledLeadData?.lastName as string) || ""}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Email"
                defaultValue={(prefilledLeadData?.email as string) || ""}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="text"
                placeholder="Company"
                defaultValue={(prefilledLeadData?.company as string) || ""}
                className="w-full px-4 py-3 bg-secondary border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                Save Contact
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function DashboardCard({
  title,
  value,
  subtitle,
  onClick,
}: {
  title: string
  value: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="bg-card p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all text-left w-full"
    >
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
        {title}
      </p>
      <p className="text-3xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
    </button>
  )
}
