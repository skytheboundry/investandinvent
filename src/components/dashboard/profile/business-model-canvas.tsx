import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { BusinessModelCanvas as BMCType } from "@/lib/types";
import { Button } from "@/components/ui/button";

type BMCProps = {
  bmc: BMCType;
};

const canvasSections: { id: keyof BMCType; label: string; gridClass: string }[] = [
  { id: 'keyPartners', label: 'Key Partners', gridClass: 'md:col-span-2' },
  { id: 'keyActivities', label: 'Key Activities', gridClass: '' },
  { id: 'keyResources', label: 'Key Resources', gridClass: '' },
  { id: 'valuePropositions', label: 'Value Propositions', gridClass: 'md:col-span-2' },
  { id: 'customerRelationships', label: 'Customer Relationships', gridClass: '' },
  { id: 'channels', label: 'Channels', gridClass: '' },
  { id: 'customerSegments', label: 'Customer Segments', gridClass: 'md:col-span-2' },
  { id: 'costStructure', label: 'Cost Structure', gridClass: 'md:col-span-3' },
  { id: 'revenueStreams', label: 'Revenue Streams', gridClass: 'md:col-span-3' },
];

export function BusinessModelCanvas({ bmc }: BMCProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Business Model Canvas</CardTitle>
        <CardDescription>Outline your business model to give investors a clear picture of your venture.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {canvasSections.map(section => (
            <div key={section.id} className={`space-y-2 ${section.gridClass}`}>
              <Label htmlFor={section.id} className="font-semibold">{section.label}</Label>
              <Textarea
                id={section.id}
                defaultValue={bmc[section.id]}
                rows={5}
                className="resize-y"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-6">
            <Button>Save Canvas</Button>
        </div>
      </CardContent>
    </Card>
  );
}
