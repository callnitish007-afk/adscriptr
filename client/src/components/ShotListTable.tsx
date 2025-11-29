import { Card } from "@/components/ui/card";
import { Video } from "lucide-react";

interface Shot {
  shot: string;
  camera: string;
  action: string;
  purpose: string;
}

interface ShotListTableProps {
  shots: Shot[];
}

export default function ShotListTable({ shots }: ShotListTableProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Video className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold">Shot List</h3>
      </div>
      
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left font-medium text-muted-foreground py-3 px-4">Shot</th>
              <th className="text-left font-medium text-muted-foreground py-3 px-4">Camera</th>
              <th className="text-left font-medium text-muted-foreground py-3 px-4">Action</th>
              <th className="text-left font-medium text-muted-foreground py-3 px-4">Purpose</th>
            </tr>
          </thead>
          <tbody>
            {shots.map((shot, index) => (
              <tr key={index} className={index % 2 === 0 ? "bg-muted/30" : ""}>
                <td className="py-3 px-4 font-medium">{shot.shot}</td>
                <td className="py-3 px-4">{shot.camera}</td>
                <td className="py-3 px-4">{shot.action}</td>
                <td className="py-3 px-4 text-muted-foreground">{shot.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-4">
        {shots.map((shot, index) => (
          <div key={index} className="rounded-lg border bg-background p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">{shot.shot}</span>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{shot.camera}</span>
            </div>
            <p className="text-sm">{shot.action}</p>
            <p className="text-xs text-muted-foreground">{shot.purpose}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
