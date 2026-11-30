import { motion } from "framer-motion"
import { SectionContainer } from "@/components/common/SectionContainer"
import { SectionHeading } from "@/components/common/SectionHeading"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, ExternalLink, BookOpen, Clock, Activity, CheckCircle2, Users } from "lucide-react"
import { publicationGroups, ongoingResearch } from "@/data/research"
import { containerVariants, itemVariants } from "@/lib/animations"
import { cn } from "@/lib/utils"

export function Research() {
  return (
    <SectionContainer id="research" className="relative">
      <SectionHeading 
        badgeText="Research"
        title="Publications & Research"
        description="Exploring applied Artificial Intelligence, Computer Vision, and Machine Learning through research and real-world systems."
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col gap-16"
      >
        {publicationGroups.map((group, gIndex) => {
          const isPublished = group.heading === "Published"
          const Icon = groupIcons[group.heading] || FileText
          return (
            <TimelineGroup key={group.heading} icon={Icon} highlight={isPublished}>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                {group.heading}
                <span className="text-sm font-medium text-muted-foreground">({group.papers.length})</span>
              </h3>

              <div className={cn(
                "grid grid-cols-1 gap-6",
                gIndex > 0 && group.papers.length > 1 && "md:grid-cols-2"
              )}>
                {group.papers.map((paper) => (
                  <PaperCard key={paper.title} paper={paper} large={isPublished} />
                ))}
              </div>
            </TimelineGroup>
          )
        })}

        {/* Ongoing Research */}
        {ongoingResearch.length > 0 && (
          <TimelineGroup icon={Activity}>
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              Ongoing Research
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ongoingResearch.map((research, index) => (
                <Card key={index} className="bg-card/30 border-white/5 backdrop-blur-sm h-full flex flex-col hover:bg-card/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 group">
                  <CardContent className="p-6 md:p-8 flex flex-col h-full">
                    <div className="mb-6">
                      <Badge variant="outline" className="bg-white/5 border-white/10 text-muted-foreground flex w-fit items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {research.status}
                      </Badge>
                    </div>

                    <h5 className="text-xl font-bold tracking-tight text-foreground mb-3 group-hover:text-primary transition-colors">
                      {research.title}
                    </h5>
                    <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                      {research.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {research.tags.map((tag) => (
                        <span key={tag} className="text-xs font-medium text-primary/80 bg-primary/10 px-2 py-1 rounded-md border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TimelineGroup>
        )}
      </motion.div>
    </SectionContainer>
  )
}

const groupIcons = {
  "Published": BookOpen,
  "Accepted": CheckCircle2,
  "Under Review / Submitted": Clock,
  "Completed": FileText,
}

// One status group with a timeline node on the left (desktop) or a dot (mobile)
function TimelineGroup({ icon: Icon, highlight = false, children }) {
  return (
    <motion.div variants={itemVariants} className="relative flex gap-8 lg:gap-16">
      {/* Desktop Timeline Node */}
      <div className="hidden lg:flex flex-col items-center w-12 shrink-0 relative">
        <div className={cn(
          "w-10 h-10 rounded-full bg-background border flex items-center justify-center relative z-10",
          highlight ? "border-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "border-muted-foreground/30"
        )}>
          <Icon className={cn("w-4 h-4", highlight ? "text-primary" : "text-muted-foreground")} />
        </div>
        <div className={cn(
          "flex-1 w-px mt-2 bg-gradient-to-b to-transparent",
          highlight ? "from-primary/50 via-primary/20" : "from-muted-foreground/20"
        )} />
      </div>

      <div className="relative flex-1 min-w-0 pl-8 lg:pl-0">
        {/* Mobile Timeline */}
        <div className={cn(
          "lg:hidden absolute left-0 top-6 bottom-0 w-px bg-gradient-to-b to-transparent",
          highlight ? "from-primary/50" : "from-muted-foreground/20"
        )} />
        <div className={cn(
          "lg:hidden absolute left-[-4px] top-6 w-2 h-2 rounded-full",
          highlight ? "bg-primary shadow-[0_0_8px_rgba(59,130,246,0.8)]" : "bg-muted-foreground/50"
        )} />
        {children}
      </div>
    </motion.div>
  )
}

function PaperCard({ paper, large = false }) {
  const isPublished = paper.status === "Published"
  return (
    <Card className={cn(
      "border-white/5 backdrop-blur-sm overflow-hidden h-full transition-all duration-300 group hover:-translate-y-1 hover:shadow-primary/5",
      large ? "bg-card/50 hover:border-primary/20 hover:shadow-2xl" : "bg-card/30 hover:bg-card/60 hover:shadow-xl"
    )}>
      <CardContent className={cn("flex flex-col h-full", large ? "p-8 lg:p-10" : "p-6 md:p-8")}>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Badge
            variant="outline"
            className={cn(
              "flex w-fit items-center gap-1.5",
              isPublished
                ? "bg-primary/10 border-primary/20 text-primary"
                : "bg-white/5 border-white/10 text-muted-foreground"
            )}
          >
            {paper.status}
          </Badge>
          {paper.venue && (
            <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <BookOpen className="w-4 h-4 shrink-0" />
              {paper.venue}
            </span>
          )}
        </div>

        <h4 className={cn(
          "font-bold tracking-tight text-foreground mb-4 group-hover:text-primary transition-colors",
          large ? "text-2xl lg:text-3xl" : "text-lg md:text-xl"
        )}>
          {paper.title}
        </h4>

        {paper.authors && (
          <p className="text-sm text-muted-foreground/80 mb-3 flex items-start gap-2">
            <Users className="w-4 h-4 mt-0.5 shrink-0" />
            {paper.authors}
          </p>
        )}

        <p className={cn("text-muted-foreground leading-relaxed", large ? "text-lg" : "text-sm")}>
          {paper.role}
        </p>

        {(paper.result || paper.takeaway) && (
          <div className="mt-5 rounded-lg border border-primary/15 bg-primary/5 p-4 text-sm leading-relaxed flex flex-col gap-2">
            {paper.result && (
              <p className="text-foreground/90">
                <span className="font-semibold text-primary">Key result: </span>
                {paper.result}
              </p>
            )}
            {paper.takeaway && (
              <p className="text-foreground/90">
                <span className="font-semibold text-primary">Takeaway: </span>
                {paper.takeaway}
              </p>
            )}
          </div>
        )}

        {paper.link && (
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Button variant="default" className="rounded-full px-6 h-12 group/btn" asChild>
              <a href={paper.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 w-4 h-4 transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" /> 
                View Publication
              </a>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
