"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Lock,
  CheckCircle2,
  ArrowRight,
  Wallet,
  Building2,
  Users,
  Zap,
  Sparkles,
  Loader2,
  Network,
  FileCode,
  Server,
  Eye,
  EyeOff,
  ArrowDown,
  ArrowRightLeft,
} from "lucide-react"
import Image from "next/image"

type Step =
  | "intro"
  | "network-setup"
  | "identity-verification"
  | "transaction-initiation"
  | "daml-contract"
  | "privacy-layer"
  | "global-sync"
  | "validation"
  | "settlement"
  | "complete"

export function CantonGame() {
  const [currentStep, setCurrentStep] = useState<Step>("intro")
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingSteps, setProcessingSteps] = useState<string[]>([])
  const [showPrivateData, setShowPrivateData] = useState(false)
  const [currentAction, setCurrentAction] = useState("")

  const steps = [
    { id: "intro", title: "Introduction", icon: Sparkles },
    { id: "network-setup", title: "Network Setup", icon: Network },
    { id: "identity-verification", title: "Identity", icon: Users },
    { id: "transaction-initiation", title: "Initiate", icon: Wallet },
    { id: "daml-contract", title: "Daml Contract", icon: FileCode },
    { id: "privacy-layer", title: "Privacy", icon: Shield },
    { id: "global-sync", title: "Synchronizer", icon: Server },
    { id: "validation", title: "Validation", icon: CheckCircle2 },
    { id: "settlement", title: "Settlement", icon: Zap },
    { id: "complete", title: "Complete", icon: CheckCircle2 },
  ]

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep)

  const processStep = (nextStep: Step, actionDescription: string, steps: string[]) => {
    setIsProcessing(true)
    setProcessingSteps([])
    setCurrentAction(actionDescription)

    steps.forEach((step, index) => {
      setTimeout(() => {
        setProcessingSteps((prev) => [...prev, step])
      }, index * 1000)
    })

    setTimeout(
      () => {
        setIsProcessing(false)
        setCurrentAction("")
        setCurrentStep(nextStep)
      },
      steps.length * 1000 + 500,
    )
  }

  const nextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id as Step)
    }
  }

  const resetSimulation = () => {
    setCurrentStep("intro")
    setIsProcessing(false)
    setProcessingSteps([])
    setShowPrivateData(false)
    setCurrentAction("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 flex items-center">
              <Image src="/canton-logo.svg" alt="Canton" width={120} height={40} className="h-10 w-auto" />
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <h1 className="text-xl font-bold text-balance">7Ridge</h1>
              <p className="text-xs text-muted-foreground">Transaction Simulation</p>
            </div>
          </div>
          <Badge variant="outline" className="gap-2">
            <Network className="w-3 h-3" />
            Canton Network
          </Badge>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-1 overflow-x-auto">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.id} className="flex items-center gap-1 min-w-fit">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                        index < currentStepIndex
                          ? "bg-accent text-accent-foreground"
                          : index === currentStepIndex
                            ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                            : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <p className="text-[10px] font-medium text-foreground text-center hidden lg:block max-w-[60px]">
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground hidden sm:block" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* INTRO */}
          {currentStep === "intro" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-balance">Canton Network Transaction Simulation</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Experience how a real transaction works on Canton Network. See privacy, interoperability, and
                  compliance in action.
                </p>
              </div>

              <Card className="p-8 space-y-6 bg-primary/5 border-primary/20">
                <h3 className="text-2xl font-bold text-center">Real-World Scenario</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="w-16 h-16 rounded-full bg-chart-4/20 flex items-center justify-center">
                      <Users className="w-8 h-8 text-chart-4" />
                    </div>
                    <h4 className="font-semibold">The Investor</h4>
                    <p className="text-sm text-muted-foreground text-pretty">
                      An accredited investor wants to purchase shares in the 7Ridge Private Markets Fund. They have a
                      verified 7Ridge credential proving their accredited status.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="w-16 h-16 rounded-full bg-chart-5/20 flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-chart-5" />
                    </div>
                    <h4 className="font-semibold">7Ridge Asset Manager</h4>
                    <p className="text-sm text-muted-foreground text-pretty">
                      7Ridge operates on Canton Network, offering tokenized access to private market investments. They
                      need to verify investor credentials and maintain transaction privacy.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Network className="w-5 h-5 text-primary" />
                  What You'll Learn
                </h4>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How Canton Network maintains privacy while enabling transactions</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How Daml smart contracts control data visibility</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How the Global Synchronizer coordinates subnets</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How validators process transactions securely</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How 7Ridge credentials enable compliant investing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>How atomic transactions work across subnets</span>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center pt-4">
                <Button
                  size="lg"
                  onClick={nextStep}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  <Sparkles className="w-4 h-4" />
                  Start Simulation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}

          {/* NETWORK SETUP */}
          {currentStep === "network-setup" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Network className="w-3 h-3" />
                  Step 1: Network Setup
                </Badge>
                <h2 className="text-4xl font-bold">Canton Network Architecture</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Canton Network consists of participant nodes (validators) connected through the Global Synchronizer
                </p>
              </div>

              <Card className="p-8 bg-card">
                <h4 className="font-semibold mb-6 text-center">Network Topology</h4>
                <div className="space-y-8">
                  <div className="flex items-center justify-center gap-6">
                    <div className="text-center space-y-2">
                      <div className="w-24 h-24 rounded-lg bg-chart-4/20 border-2 border-chart-4 flex flex-col items-center justify-center p-3 animate-pulse">
                        <Users className="w-8 h-8 text-chart-4 mb-1" />
                        <p className="text-xs font-semibold">Investor</p>
                        <p className="text-[10px] text-muted-foreground">Participant Node</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Subnet A
                      </Badge>
                    </div>

                    <div className="relative">
                      <ArrowRightLeft className="w-6 h-6 text-muted-foreground" />
                      <div className="absolute inset-0 animate-ping opacity-20">
                        <ArrowRightLeft className="w-6 h-6 text-primary" />
                      </div>
                    </div>

                    <div className="text-center space-y-2">
                      <div className="w-32 h-32 rounded-lg bg-primary/20 border-2 border-primary flex flex-col items-center justify-center p-3 animate-pulse">
                        <Server className="w-10 h-10 text-primary mb-1" />
                        <p className="text-sm font-bold">Global Synchronizer</p>
                        <p className="text-[10px] text-muted-foreground">Routes & Orders Messages</p>
                      </div>
                      <Badge className="text-xs">Decentralized BFT</Badge>
                    </div>

                    <div className="relative">
                      <ArrowRightLeft className="w-6 h-6 text-muted-foreground" />
                      <div className="absolute inset-0 animate-ping opacity-20">
                        <ArrowRightLeft className="w-6 h-6 text-primary" />
                      </div>
                    </div>

                    <div className="text-center space-y-2">
                      <div className="w-24 h-24 rounded-lg bg-chart-5/20 border-2 border-chart-5 flex flex-col items-center justify-center p-3 animate-pulse">
                        <Building2 className="w-8 h-8 text-chart-5 mb-1" />
                        <p className="text-xs font-semibold">7Ridge</p>
                        <p className="text-[10px] text-muted-foreground">Participant Node</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Subnet B
                      </Badge>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <Card className="p-4 bg-chart-4/10 border-chart-4/20">
                      <h5 className="font-semibold mb-2 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Investor Node
                      </h5>
                      <p className="text-xs text-muted-foreground">
                        Hosts investor's Daml contracts and data. Only sees transactions relevant to the investor.
                      </p>
                    </Card>
                    <Card className="p-4 bg-primary/10 border-primary/20">
                      <h5 className="font-semibold mb-2 flex items-center gap-2">
                        <Server className="w-4 h-4" />
                        Global Synchronizer
                      </h5>
                      <p className="text-xs text-muted-foreground">
                        Coordinates transactions across subnets. Routes encrypted messages without seeing content.
                      </p>
                    </Card>
                    <Card className="p-4 bg-chart-5/10 border-chart-5/20">
                      <h5 className="font-semibold mb-2 flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        7Ridge Node
                      </h5>
                      <p className="text-xs text-muted-foreground">
                        Hosts 7Ridge's Daml contracts and fund data. Only sees transactions with their investors.
                      </p>
                    </Card>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h4 className="font-semibold mb-3">Key Concepts</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <div>
                      <p className="font-semibold">Participant Nodes (Validators)</p>
                      <p className="text-muted-foreground">
                        Each party has their own node that hosts Daml smart contracts and stores only their relevant
                        data
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <div>
                      <p className="font-semibold">Global Synchronizer</p>
                      <p className="text-muted-foreground">
                        Decentralized service using 2/3 BFT consensus to order and route encrypted messages between
                        participants
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <div>
                      <p className="font-semibold">Subnets</p>
                      <p className="text-muted-foreground">
                        Independent network segments that can have different participants and rules, connected via the
                        Global Synchronizer
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={nextStep}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  Continue to Identity Verification
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}

          {/* IDENTITY VERIFICATION */}
          {currentStep === "identity-verification" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Users className="w-3 h-3" />
                  Step 2: Identity Verification
                </Badge>
                <h2 className="text-4xl font-bold">7Ridge Credential Verification</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  The investor presents their 7Ridge credential proving accredited investor status
                </p>
              </div>

              <Card className="p-6 bg-card">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-lg bg-chart-4/20 border-2 border-chart-4 flex flex-col items-center justify-center">
                      <Users className="w-12 h-12 text-chart-4 mb-2" />
                      <p className="text-sm font-semibold">Investor</p>
                    </div>
                    <div className="absolute -right-2 -top-2 w-12 h-12 rounded-full bg-accent border-2 border-background flex items-center justify-center animate-in zoom-in">
                      <CheckCircle2 className="w-6 h-6 text-accent-foreground" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Card className="p-4 bg-accent/10 border-accent/20">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-accent mt-0.5" />
                      <div className="flex-1">
                        <h5 className="font-semibold mb-2">7Ridge Verified Credential</h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Status:</span>
                            <Badge variant="outline" className="gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Accredited Investor
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Issuer:</span>
                            <span className="font-medium">7Ridge Asset Management</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Verification Method:</span>
                            <span className="font-medium">Zero-Knowledge Proof</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Privacy Level:</span>
                            <Badge variant="outline">Maximum</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-primary/5 border-primary/20">
                    <h5 className="font-semibold mb-3 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      How It Works
                    </h5>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>
                        • The investor's credential is cryptographically signed by 7Ridge, proving authenticity without
                        revealing personal details
                      </p>
                      <p>
                        • Zero-knowledge proofs allow the investor to prove they are accredited without exposing income,
                        net worth, or identity
                      </p>
                      <p>
                        • Only the fact of accreditation is shared with the 7Ridge participant node, maintaining maximum
                        privacy
                      </p>
                      <p>• The credential is stored on the investor's participant node, under their full control</p>
                    </div>
                  </Card>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("transaction-initiation", "Verifying 7Ridge Credential", [
                      "Connecting to investor's participant node...",
                      "Reading credential from secure storage...",
                      "Verifying cryptographic signature...",
                      "Checking accreditation status with zero-knowledge proof...",
                      "Validating credential expiration date...",
                      "Credential verified successfully ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verifying Credential...
                    </>
                  ) : (
                    <>
                      Verify Credential
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* TRANSACTION INITIATION */}
          {currentStep === "transaction-initiation" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Wallet className="w-3 h-3" />
                  Step 3: Transaction Initiation
                </Badge>
                <h2 className="text-4xl font-bold">Investor Initiates Purchase</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  The investor submits a request to purchase 7Ridge Private Markets Fund shares
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-chart-4/10 border-chart-4/20">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-chart-4" />
                    Investor Wants to Buy
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Asset:</span>
                      <span className="font-medium">7Ridge Private Markets Fund</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium">$100,000 USD</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Shares:</span>
                      <span className="font-medium">1,000 units</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Credential:</span>
                      <Badge variant="outline" className="gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-chart-5/10 border-chart-5/20">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-chart-5" />
                    7Ridge Provides
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Fund:</span>
                      <span className="font-medium">Private Markets Fund</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Share Price:</span>
                      <span className="font-medium">$100 per unit</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Minimum:</span>
                      <span className="font-medium">$50,000 USD</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-background">
                      <span className="text-muted-foreground">Access:</span>
                      <Badge variant="outline">Accredited Only</Badge>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <ArrowRightLeft className="w-4 h-4" />
                  Transaction Details
                </h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    • The investor submits the purchase request through their participant node's API, which hosts their
                    Daml contracts
                  </p>
                  <p>
                    • The request includes the verified 7Ridge credential, proving accredited investor status without
                    revealing personal information
                  </p>
                  <p>
                    • This transaction will be processed atomically - either both parties' states update, or neither
                    does
                  </p>
                  <p>
                    • Only the investor and 7Ridge nodes will see the transaction details; other network participants
                    see nothing
                  </p>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("daml-contract", "Submitting Purchase Request", [
                      "Preparing transaction data on investor node...",
                      "Attaching verified 7Ridge credential...",
                      "Creating purchase request: $100,000 for 1,000 shares...",
                      "Connecting to investor's participant node API...",
                      "Submitting request to Daml contract engine...",
                      "Purchase request submitted successfully ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Submit Purchase Request
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* DAML CONTRACT */}
          {currentStep === "daml-contract" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <FileCode className="w-3 h-3" />
                  Step 4: Daml Smart Contract
                </Badge>
                <h2 className="text-4xl font-bold">Smart Contract Execution</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Daml smart contract defines authorization rules and privacy controls for the transaction
                </p>
              </div>

              <Card className="p-6 bg-card">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-primary" />
                  Daml Contract Logic
                </h4>
                <div className="bg-secondary/50 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                  <pre className="text-foreground">
                    {`template FundPurchase
  with
    investor : Party
    fundManager : Party
    amount : Decimal
    shares : Int
    credential : AccreditedCredential
  where
    signatory investor, fundManager
    
    -- Privacy: Only investor and fundManager can see this contract
    observer []
    
    -- Authorization: Requires verified credential
    ensure
      credential.status == Accredited &&
      amount >= 50000.0 &&
      shares > 0
    
    choice Execute : ContractId Settlement
      controller fundManager
      do
        -- Transfer funds and issue shares atomically
        create Settlement with
          investor = investor
          fundManager = fundManager
          amount = amount
          shares = shares`}
                  </pre>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Privacy Controls
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>Signatory:</strong> Only investor and 7Ridge can sign and see this contract
                    </p>
                    <p>
                      • <strong>Observer:</strong> Empty list means no other parties can observe the transaction
                    </p>
                    <p>
                      • <strong>Data Visibility:</strong> Transaction amounts, shares, and credentials remain private
                    </p>
                  </div>
                </Card>

                <Card className="p-6 bg-accent/10 border-accent/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Authorization Rules
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>Credential Check:</strong> Verifies accredited investor status
                    </p>
                    <p>
                      • <strong>Minimum Amount:</strong> Ensures $50,000 minimum investment
                    </p>
                    <p>
                      • <strong>Atomic Execution:</strong> Funds and shares transfer together or not at all
                    </p>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-card">
                <h5 className="font-semibold mb-3">Key Daml Features</h5>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <div>
                      <p className="font-semibold">Fine-Grained Privacy</p>
                      <p className="text-muted-foreground">
                        Daml contracts specify exactly who can see and modify data, ensuring only authorized parties
                        have access
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <div>
                      <p className="font-semibold">Authorization Logic</p>
                      <p className="text-muted-foreground">
                        Smart contracts enforce business rules and compliance requirements automatically
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <div>
                      <p className="font-semibold">Atomic Transactions</p>
                      <p className="text-muted-foreground">
                        All state changes happen together or not at all, ensuring consistency across the network
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("privacy-layer", "Executing Daml Smart Contract", [
                      "Loading FundPurchase contract template...",
                      "Compiling Daml contract code...",
                      "Validating signatory requirements (investor + 7Ridge)...",
                      "Checking authorization rules: credential status...",
                      "Verifying minimum investment amount ($50,000)...",
                      "Setting privacy controls: observer list empty...",
                      "Contract compiled and ready for execution ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing Contract...
                    </>
                  ) : (
                    <>
                      Execute Contract
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* PRIVACY LAYER */}
          {currentStep === "privacy-layer" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Shield className="w-3 h-3" />
                  Step 5: Privacy Layer
                </Badge>
                <h2 className="text-4xl font-bold">Encryption & Privacy Protection</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Transaction data is encrypted before being sent through the Global Synchronizer
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-card">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <EyeOff className="w-5 h-5 text-primary" />
                      Encrypted Data
                    </h4>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowPrivateData(!showPrivateData)}
                      className="gap-2"
                    >
                      {showPrivateData ? (
                        <>
                          <EyeOff className="w-3 h-3" />
                          Hide
                        </>
                      ) : (
                        <>
                          <Eye className="w-3 h-3" />
                          Show
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                    {showPrivateData ? (
                      <div className="space-y-2 text-foreground">
                        <p>investor: "Alice Johnson"</p>
                        <p>amount: $100,000</p>
                        <p>shares: 1,000</p>
                        <p>credential: Accredited</p>
                        <p>wallet: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb</p>
                      </div>
                    ) : (
                      <div className="space-y-1 text-muted-foreground">
                        <p>████████████████████████████</p>
                        <p>████████████████████████████</p>
                        <p>████████████████████████████</p>
                        <p>████████████████████████████</p>
                        <p>████████████████████████████</p>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    {showPrivateData
                      ? "This is what the investor and 7Ridge see"
                      : "This is what the Global Synchronizer and other participants see"}
                  </p>
                </Card>

                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h4 className="font-semibold mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Encryption Process
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold">1</span>
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold">Generate Keys</p>
                        <p className="text-muted-foreground">
                          Cryptographic keys are generated for the investor and 7Ridge
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold">2</span>
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold">Encrypt Transaction</p>
                        <p className="text-muted-foreground">
                          All transaction data is encrypted using the participants' public keys
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold">3</span>
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold">Prepare Message</p>
                        <p className="text-muted-foreground">
                          Encrypted message is prepared for routing through the Global Synchronizer
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-accent/10 border-accent/20">
                <h5 className="font-semibold mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Privacy Guarantees
                </h5>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>Only transaction participants can decrypt and see the data</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>Global Synchronizer routes encrypted messages without seeing content</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>Other network participants have zero visibility into the transaction</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>End-to-end encryption ensures data privacy throughout the process</span>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("global-sync", "Encrypting Transaction Data", [
                      "Generating RSA-2048 encryption keys for investor...",
                      "Generating RSA-2048 encryption keys for 7Ridge...",
                      "Encrypting transaction amount: $100,000...",
                      "Encrypting share quantity: 1,000 units...",
                      "Encrypting credential data with AES-256...",
                      "Creating encrypted message envelope...",
                      "Transaction encrypted - ready to send ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Encrypting...
                    </>
                  ) : (
                    <>
                      Send to Global Synchronizer
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* GLOBAL SYNCHRONIZER */}
          {currentStep === "global-sync" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Server className="w-3 h-3" />
                  Step 6: Global Synchronizer
                </Badge>
                <h2 className="text-4xl font-bold">Cross-Subnet Coordination</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  The Global Synchronizer routes and orders the encrypted transaction between subnets
                </p>
              </div>

              <Card className="p-8 bg-card">
                <h4 className="font-semibold mb-6 text-center">Message Flow</h4>
                <div className="flex flex-col items-center gap-6">
                  {/* Investor Node */}
                  <div className="flex items-center gap-4 w-full max-w-md">
                    <div className="flex-1 text-right">
                      <p className="text-sm font-semibold">Investor Node</p>
                      <p className="text-xs text-muted-foreground">Subnet A</p>
                    </div>
                    <div className="w-16 h-16 rounded-lg bg-chart-4/20 border-2 border-chart-4 flex items-center justify-center">
                      <Users className="w-8 h-8 text-chart-4" />
                    </div>
                  </div>

                  <ArrowDown className="w-6 h-6 text-primary animate-bounce" />

                  {/* Global Synchronizer */}
                  <div className="w-full max-w-md">
                    <Card className="p-6 bg-primary/10 border-primary/20">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                          <Server className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Global Synchronizer</p>
                          <p className="text-xs text-muted-foreground">2/3 BFT Consensus</p>
                        </div>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2 p-2 rounded bg-background">
                          <CheckCircle2 className="w-3 h-3 text-accent" />
                          <span>Receives encrypted message</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded bg-background">
                          <CheckCircle2 className="w-3 h-3 text-accent" />
                          <span>Orders transaction in sequence</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded bg-background">
                          <CheckCircle2 className="w-3 h-3 text-accent" />
                          <span>Routes to 7Ridge participant node</span>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <ArrowDown className="w-6 h-6 text-primary animate-bounce" />

                  {/* 7Ridge Node */}
                  <div className="flex items-center gap-4 w-full max-w-md">
                    <div className="w-16 h-16 rounded-lg bg-chart-5/20 border-2 border-chart-5 flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-chart-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">7Ridge Node</p>
                      <p className="text-xs text-muted-foreground">Subnet B</p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <Server className="w-4 h-4" />
                    What Global Synchronizer Does
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>Routes Messages:</strong> Delivers encrypted messages between participant nodes across
                      different subnets
                    </p>
                    <p>
                      • <strong>Orders Transactions:</strong> Uses 2/3 BFT consensus to establish a consistent order for
                      all transactions
                    </p>
                    <p>
                      • <strong>Ensures Atomicity:</strong> Coordinates so all participants see the same transaction
                      sequence
                    </p>
                  </div>
                </Card>

                <Card className="p-6 bg-accent/10 border-accent/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    What It Cannot See
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>Transaction Content:</strong> All data is encrypted; synchronizer only sees encrypted
                      blobs
                    </p>
                    <p>
                      • <strong>Participant Details:</strong> Cannot identify who is transacting or what they're trading
                    </p>
                    <p>
                      • <strong>Business Logic:</strong> Has no access to Daml contract logic or authorization rules
                    </p>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-card">
                <h5 className="font-semibold mb-3">Byzantine Fault Tolerant Consensus</h5>
                <p className="text-sm text-muted-foreground mb-4">
                  The Global Synchronizer uses a 2/3 majority BFT consensus protocol operated by Super Validators. This
                  ensures the network remains secure and consistent even if some validators fail or act maliciously.
                </p>
                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-center">
                    <p className="font-semibold mb-1">Decentralized</p>
                    <p className="text-muted-foreground">Multiple Super Validators</p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-center">
                    <p className="font-semibold mb-1">Fault Tolerant</p>
                    <p className="text-muted-foreground">Survives up to 1/3 failures</p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-center">
                    <p className="font-semibold mb-1">Consistent</p>
                    <p className="text-muted-foreground">All nodes see same order</p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("validation", "Routing Through Global Synchronizer", [
                      "Sending encrypted message to Global Synchronizer...",
                      "Super Validators receiving transaction...",
                      "Achieving 2/3 BFT consensus on message order...",
                      "Assigning sequence number to transaction...",
                      "Routing encrypted message from Subnet A to Subnet B...",
                      "Delivering to 7Ridge participant node...",
                      "Message delivered successfully ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Synchronizing...
                    </>
                  ) : (
                    <>
                      Continue to Validation
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* VALIDATION */}
          {currentStep === "validation" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <CheckCircle2 className="w-3 h-3" />
                  Step 7: Proof-of-Stakeholder Validation
                </Badge>
                <h2 className="text-4xl font-bold">Transaction Validation</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Only the involved validators (investor and 7Ridge) validate the transaction
                </p>
              </div>

              <Card className="p-6 bg-card">
                <h4 className="font-semibold mb-4 text-center">Validation Process</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-chart-4/10 border-chart-4/20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-chart-4/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-chart-4" />
                      </div>
                      <div>
                        <p className="font-semibold">Investor Validator</p>
                        <p className="text-xs text-muted-foreground">Participant Node</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Decrypts transaction data</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Verifies Daml contract logic</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Checks authorization rules</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Validates sufficient funds</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-chart-5/10 border-chart-5/20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-chart-5/20 flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-chart-5" />
                      </div>
                      <div>
                        <p className="font-semibold">7Ridge Validator</p>
                        <p className="text-xs text-muted-foreground">Participant Node</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Decrypts transaction data</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Verifies credential authenticity</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Checks accreditation status</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded bg-background">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        <span>Validates share availability</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h5 className="font-semibold mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Proof-of-Stakeholder Validation
                </h5>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    Canton uses a unique "proof-of-stakeholder" validation mechanism. Unlike traditional blockchains
                    where all validators process all transactions:
                  </p>
                  <div className="space-y-2 pl-4">
                    <p>
                      • <strong>Only Relevant Validators:</strong> Only the participant nodes involved in a transaction
                      validate it
                    </p>
                    <p>
                      • <strong>Privacy by Design:</strong> Other validators never see or validate transactions they're
                      not part of
                    </p>
                    <p>
                      • <strong>Efficient Processing:</strong> Reduces computational overhead since not all nodes
                      process all transactions
                    </p>
                    <p>
                      • <strong>Selective Disclosure:</strong> Each validator only stores data relevant to their users
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-accent/10 border-accent/20">
                <h5 className="font-semibold mb-3">Validation Results</h5>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-background">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Daml contract logic: Valid</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-background">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>7Ridge credential: Verified</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-background">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Investor funds: Sufficient</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-background">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    <span>Share availability: Confirmed</span>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("settlement", "Validating Transaction", [
                      "Investor node decrypting transaction data...",
                      "7Ridge node decrypting transaction data...",
                      "Both nodes verifying Daml contract logic...",
                      "Investor node checking wallet balance...",
                      "7Ridge node verifying credential authenticity...",
                      "7Ridge node checking share availability...",
                      "Both validators approve transaction ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Validating...
                    </>
                  ) : (
                    <>
                      Proceed to Settlement
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* SETTLEMENT */}
          {currentStep === "settlement" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <Badge className="gap-2">
                  <Zap className="w-3 h-3" />
                  Step 8: Atomic Settlement
                </Badge>
                <h2 className="text-4xl font-bold">Transaction Settlement</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  Funds and shares are exchanged atomically - both happen together or not at all
                </p>
              </div>

              <Card className="p-8 bg-card">
                <h4 className="font-semibold mb-6 text-center">Atomic Settlement</h4>
                <div className="flex items-center justify-center gap-8">
                  <div className="text-center space-y-3">
                    <div className="w-24 h-24 rounded-lg bg-chart-4/20 border-2 border-chart-4 flex flex-col items-center justify-center p-3">
                      <Wallet className="w-10 h-10 text-chart-4 mb-1" />
                      <p className="text-xs font-semibold">Investor</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-destructive" />
                        <span className="text-destructive font-medium">-$100,000</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-accent rotate-180" />
                        <span className="text-accent font-medium">+1,000 shares</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <ArrowRightLeft className="w-8 h-8 text-primary" />
                    <Badge className="text-xs">Atomic</Badge>
                  </div>

                  <div className="text-center space-y-3">
                    <div className="w-24 h-24 rounded-lg bg-chart-5/20 border-2 border-chart-5 flex flex-col items-center justify-center p-3">
                      <Building2 className="w-10 h-10 text-chart-5 mb-1" />
                      <p className="text-xs font-semibold">7Ridge</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-accent rotate-180" />
                        <span className="text-accent font-medium">+$100,000</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-destructive" />
                        <span className="text-destructive font-medium">-1,000 shares</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Atomic Transaction
                  </h5>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      • <strong>All or Nothing:</strong> Both state changes (funds transfer and share issuance) happen
                      together
                    </p>
                    <p>
                      • <strong>No Partial Execution:</strong> If any part fails, the entire transaction is rolled back
                    </p>
                    <p>
                      • <strong>Consistency Guaranteed:</strong> Both participant nodes update their state
                      simultaneously
                    </p>
                    <p>
                      • <strong>No Intermediaries:</strong> Direct peer-to-peer settlement without third-party escrow
                    </p>
                  </div>
                </Card>

                <Card className="p-6 bg-accent/10 border-accent/20">
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    State Updates
                  </h5>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="font-semibold mb-1">Investor Node:</p>
                      <div className="space-y-1 text-muted-foreground pl-3">
                        <p>• Wallet balance: -$100,000</p>
                        <p>• Fund shares: +1,000 units</p>
                        <p>• Transaction recorded in local ledger</p>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">7Ridge Node:</p>
                      <div className="space-y-1 text-muted-foreground pl-3">
                        <p>• Fund balance: +$100,000</p>
                        <p>• Available shares: -1,000 units</p>
                        <p>• Investor added to fund registry</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6 bg-card">
                <h5 className="font-semibold mb-3">Cross-Subnet Settlement</h5>
                <p className="text-sm text-muted-foreground mb-4">
                  Even though the investor and 7Ridge are on different subnets (Subnet A and Subnet B), the Global
                  Synchronizer ensures both nodes see the same transaction order and update their states consistently.
                  This enables atomic transactions across independent blockchains.
                </p>
                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="font-semibold mb-1">Subnet A</p>
                    <p className="text-muted-foreground">Investor state updated</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="font-semibold mb-1">Synchronized</p>
                    <p className="text-muted-foreground">Via Global Synchronizer</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                    <p className="font-semibold mb-1">Subnet B</p>
                    <p className="text-muted-foreground">7Ridge state updated</p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() =>
                    processStep("complete", "Settling Transaction Atomically", [
                      "Initiating atomic settlement sequence...",
                      "Investor node: Deducting $100,000 from wallet...",
                      "7Ridge node: Crediting $100,000 to fund account...",
                      "7Ridge node: Issuing 1,000 fund shares...",
                      "Investor node: Receiving 1,000 fund shares...",
                      "Both nodes updating local ledgers...",
                      "Recording transaction in Canton Network...",
                      "Transaction settled successfully ✓",
                    ])
                  }
                  disabled={isProcessing}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Settling...
                    </>
                  ) : (
                    <>
                      Complete Transaction
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {isProcessing && (
                <Card className="p-6 bg-primary/5 border-primary/20 animate-in fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <h4 className="font-semibold text-lg">{currentAction}</h4>
                  </div>
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 animate-in slide-in-from-left"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* COMPLETE */}
          {currentStep === "complete" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto animate-in zoom-in">
                  <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>
                <h2 className="text-4xl font-bold">Transaction Complete!</h2>
                <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                  The investor successfully purchased 7Ridge Private Markets Fund shares with complete privacy and
                  compliance
                </p>
              </div>

              <Card className="p-8 bg-accent/10 border-accent/20">
                <h3 className="text-2xl font-bold text-center mb-6">Transaction Summary</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Users className="w-5 h-5 text-chart-4" />
                      Investor
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Paid:</span>
                        <span className="font-medium">$100,000 USD</span>
                      </div>
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Received:</span>
                        <span className="font-medium">1,000 fund shares</span>
                      </div>
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Privacy:</span>
                        <Badge variant="outline">Maximum</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-chart-5" />
                      7Ridge
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Received:</span>
                        <span className="font-medium">$100,000 USD</span>
                      </div>
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Issued:</span>
                        <span className="font-medium">1,000 fund shares</span>
                      </div>
                      <div className="flex justify-between p-3 rounded-lg bg-background">
                        <span className="text-muted-foreground">Compliance:</span>
                        <Badge variant="outline" className="gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/20">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  What Canton Network Achieved
                </h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Privacy Protected</p>
                      <p className="text-muted-foreground">
                        Only investor and 7Ridge saw transaction details; other network participants saw nothing
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Interoperability</p>
                      <p className="text-muted-foreground">
                        Transaction succeeded across different subnets (Subnet A and Subnet B)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Compliance Maintained</p>
                      <p className="text-muted-foreground">
                        7Ridge credential verified accreditation without exposing personal data
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Atomic Settlement</p>
                      <p className="text-muted-foreground">
                        Funds and shares exchanged simultaneously with no intermediaries
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card">
                <h4 className="font-semibold mb-4">Key Takeaways</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">1</span>
                    </div>
                    <div>
                      <p className="font-semibold">Daml Smart Contracts</p>
                      <p className="text-muted-foreground">
                        Define fine-grained privacy and authorization rules, ensuring only authorized parties see and
                        modify data
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">2</span>
                    </div>
                    <div>
                      <p className="font-semibold">Global Synchronizer</p>
                      <p className="text-muted-foreground">
                        Routes encrypted messages between subnets using BFT consensus, enabling interoperability without
                        seeing transaction content
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">3</span>
                    </div>
                    <div>
                      <p className="font-semibold">Proof-of-Stakeholder</p>
                      <p className="text-muted-foreground">
                        Only relevant validators process transactions, maintaining privacy and reducing computational
                        overhead
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold">4</span>
                    </div>
                    <div>
                      <p className="font-semibold">7Ridge Credentials</p>
                      <p className="text-muted-foreground">
                        Enable compliant investing through zero-knowledge proofs, verifying accreditation without
                        exposing personal information
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={resetSimulation}
                  className="gap-2 group hover:scale-105 active:scale-95 transition-transform"
                >
                  <Sparkles className="w-4 h-4" />
                  Run Simulation Again
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
